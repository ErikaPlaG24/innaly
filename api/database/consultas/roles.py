import mysql.connector
from http_responses.errors import *

def getAllRoles(pool):
    """
    Get all roles from the database.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM roles ORDER BY role_id")
    roles = cursor.fetchall()
    cursor.close()
    db.close()
    return roles

def getRoleById(pool, role_id):
    """
    Get role by role_id.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM roles WHERE role_id = %s", (role_id,))
    role = cursor.fetchone()
    cursor.close()
    db.close()
    return role

def insertRole(pool, role_name):
    """
    Insert a new role into the database.
    """
    db = pool.get_connection()
    cursor = db.cursor()
    try:
        # Get the next available role_id
        cursor.execute("SELECT MAX(role_id) as max_id FROM roles")
        result = cursor.fetchone()
        next_id = (result[0] + 1) if result[0] is not None else 0
        
        cursor.execute(
            "INSERT INTO roles (role_id, role_name) VALUES (%s, %s)",
            (next_id, role_name)
        )
        db.commit()
        cursor.close()
        db.close()
        return next_id
    except mysql.connector.Error as e:
        db.rollback()
        cursor.close()
        db.close()
        print(f"Error inserting role: {e}")
        return None

def updateRole(pool, role_id, role_name=None):
    """
    Update role information.
    """
    db = pool.get_connection()
    cursor = db.cursor()
    try:
        if role_name:
            cursor.execute(
                "UPDATE roles SET role_name = %s WHERE role_id = %s",
                (role_name, role_id)
            )
        
        db.commit()
        cursor.close()
        db.close()
        return True
    except mysql.connector.Error as e:
        db.rollback()
        cursor.close()
        db.close()
        print(f"Error updating role: {e}")
        return False

def deleteRole(pool, role_id):
    """
    Delete role from database. 
    Note: This will fail if role is referenced by users.
    """
    db = pool.get_connection()
    cursor = db.cursor()
    try:
        # Check if role is in use
        cursor.execute("SELECT COUNT(*) FROM users WHERE role_id = %s", (role_id,))
        count = cursor.fetchone()[0]
        
        if count > 0:
            cursor.close()
            db.close()
            return False  # Role is in use
        
        cursor.execute("DELETE FROM roles WHERE role_id = %s", (role_id,))
        db.commit()
        cursor.close()
        db.close()
        return True
    except mysql.connector.Error as e:
        db.rollback()
        cursor.close()
        db.close()
        print(f"Error deleting role: {e}")
        return False
