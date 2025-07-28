def getAllUsers(pool):
    """
    Retrieve all users from the database (active and inactive).
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users ORDER BY created_at DESC")
    users = cursor.fetchall()
    cursor.close()
    db.close()
    return users

def getUserById(pool, user_id):
    """
    Retrieve a user by their ID.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE user_id = %s", (user_id,))
    user = cursor.fetchone()
    cursor.close()
    db.close()
    return user

def getUserByUsername(pool, username):
    """
    Retrieve a user by their username.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE username = %s", (username,))
    user = cursor.fetchone()
    cursor.close()
    db.close()
    return user

def searchUsersByName(pool, name):
    """
    Search active users by first name or last name.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute(
        "SELECT * FROM users WHERE (first_name LIKE %s OR last_name LIKE %s) AND is_active = TRUE",
        (f"%{name}%", f"%{name}%")
    )
    users = cursor.fetchall()
    cursor.close()
    db.close()
    return users

def getUserByEmail(pool, email):
    """
    Retrieve a user by their email.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
    user = cursor.fetchone()
    cursor.close()
    db.close()
    return user

def getPasswordByUserId(pool, user_id):
    """
    Get the password of a user by their ID.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT password FROM users WHERE user_id = %s", (user_id,))
    password = cursor.fetchone()
    cursor.close()
    db.close()
    return password['password'] if password else None

def searchUsersByEmail(pool, email):
    """
    Search active users by email.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE email = %s AND is_active = TRUE", (email,))
    users = cursor.fetchall()
    cursor.close()
    db.close()
    return users

def getUsersByRole(pool, role_id):
    """
    Get active users by role_id.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE role_id = %s AND is_active = TRUE", (role_id,))
    users = cursor.fetchall()
    cursor.close()
    db.close()
    return users

def getUsersByActiveStatus(pool, is_active):
    """
    Get users by active/inactive status.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE is_active = %s", (is_active,))
    users = cursor.fetchall()
    cursor.close()
    db.close()
    return users

def insertUser(pool, first_name, last_name, email, phone, password, role_id, username, is_active=True):
    """
    Insert a new user.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    import uuid
    user_id = str(uuid.uuid4())
    cursor.execute(
        "INSERT INTO users (user_id, first_name, last_name, email, phone, password, role_id, username, is_active) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)",
        (user_id, first_name, last_name, email, phone, password, role_id, username, is_active)
    )
    db.commit()
    cursor.close()
    db.close()
    return user_id

def updateUser(pool, user_id, first_name=None, last_name=None, email=None, username=None, phone=None, password=None, role_id=None):
    """
    Update user information.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    fields = []
    values = []
    if first_name is not None:
        fields.append("first_name = %s")
        values.append(first_name)
    if last_name is not None:
        fields.append("last_name = %s")
        values.append(last_name)
    if email is not None:
        fields.append("email = %s")
        values.append(email)
    if username is not None:
        fields.append("username = %s")
        values.append(username)
    if phone is not None:
        fields.append("phone = %s")
        values.append(phone)
    if password is not None:
        fields.append("password = %s")
        values.append(password)
    if role_id is not None:
        fields.append("role_id = %s")
        values.append(role_id)
    if fields:
        query = f"UPDATE users SET {', '.join(fields)} WHERE user_id = %s"
        values.append(user_id)
        cursor.execute(query, tuple(values))
        db.commit()
    cursor.close()
    db.close()

def setUserActiveStatus(pool, user_id, is_active):
    """
    Change user's active/inactive status.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("UPDATE users SET is_active = %s WHERE user_id = %s", (is_active, user_id))
    db.commit()
    cursor.close()
    db.close()

def deleteUser(pool, user_id):
    """
    Delete a user (rare, usually just deactivate).
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("DELETE FROM users WHERE user_id = %s", (user_id,))
    db.commit()
    cursor.close()
    db.close()