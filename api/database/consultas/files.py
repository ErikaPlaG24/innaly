def getAllFiles(pool):
    """
    Retrieve all files from the database.
    
    :param pool: Database connection pool.
    :return: List of all files.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM files ORDER BY uploaded_at DESC")
    files = cursor.fetchall()
    cursor.close()
    db.close()
    return files

def getFilesByType(pool, file_type):
    """
    Retrieve files by their type (profile_image, room_image, document).
    
    :param pool: Database connection pool.
    :param file_type: Type of file to filter by.
    :return: List of matching files.
    """
    if file_type not in ['profile_image', 'room_image', 'document']:
        raise ValueError("Invalid file type. Must be one of: profile_image, room_image, document.")
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM files WHERE file_type = %s ORDER BY uploaded_at DESC", (file_type,))
    files = cursor.fetchall()
    cursor.close()
    db.close()
    return files

def getFilesByEntity(pool, entity_type):
    """
    Retrieve files by entity type (user, guest, room).
    
    :param pool: Database connection pool.
    :param entity_type: Type of entity to filter by.
    :return: List of matching files.
    """
    if entity_type not in ['user', 'guest', 'room']:
        raise ValueError("Invalid entity type. Must be one of: user, guest, room.")

    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM files WHERE entity_type = %s ORDER BY uploaded_at DESC", (entity_type,))
    files = cursor.fetchall()
    cursor.close()
    db.close()
    return files

def getFilesForSpecificEntity(pool, entity_type, entity_id):
    """
    Retrieve files for a specific entity (e.g., all files for user with ID X).
    
    :param pool: Database connection pool.
    :param entity_type: Type of entity (user, guest, room).
    :param entity_id: ID of the specific entity.
    :return: List of matching files.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute(
        "SELECT * FROM files WHERE entity_type = %s AND entity_id = %s ORDER BY uploaded_at DESC",
        (entity_type, entity_id)
    )
    files = cursor.fetchall()
    cursor.close()
    db.close()
    return files

def getPrimaryFileForEntity(pool, entity_type, entity_id):
    """
    Retrieve the primary file for a specific entity.
    
    :param pool: Database connection pool.
    :param entity_type: Type of entity (user, guest, room).
    :param entity_id: ID of the specific entity.
    :return: The primary file record or None if not found.
    """
    db = pool.get_connection()
    cursor = db.cursor(dictionary=True)
    cursor.execute(
        "SELECT * FROM files WHERE entity_type = %s AND entity_id = %s AND is_primary = TRUE LIMIT 1",
        (entity_type, entity_id)
    )
    file = cursor.fetchone()
    cursor.close()
    db.close()
    return file

def insertFile(pool, file_url, file_type, entity_type, entity_id, is_primary=False):
    """
    Insert a new file record.
    
    :param pool: Database connection pool.
    :param file_url: URL/path to the file.
    :param file_type: Type of file (profile_image, room_image, document).
    :param entity_type: Type of entity the file belongs to (user, guest, room).
    :param entity_id: ID of the entity the file belongs to.
    :param is_primary: Whether this is the primary file for the entity.
    :return: ID of the newly inserted file.
    """
    db = pool.get_connection()
    cursor = db.cursor()
    # Generar el UUID en Python para poder retornarlo directamente
    import uuid
    file_id = str(uuid.uuid4())
    cursor.execute(
        "INSERT INTO files (file_id, file_url, file_type, entity_type, entity_id, is_primary) VALUES (%s, %s, %s, %s, %s, %s)",
        (file_id, file_url, file_type, entity_type, entity_id, is_primary)
    )
    db.commit()
    cursor.close()
    db.close()
    return file_id

def updateFile(pool, file_id, file_url=None, is_primary=None):
    """
    Update file information.
    
    :param pool: Database connection pool.
    :param file_id: ID of the file to update.
    :param file_url: New URL/path for the file (optional).
    :param is_primary: New primary status for the file (optional).
    """
    db = pool.get_connection()
    cursor = db.cursor()
    fields = []
    values = []
    
    if file_url is not None:
        fields.append("file_url = %s")
        values.append(file_url)
    
    if is_primary is not None:
        fields.append("is_primary = %s")
        values.append(is_primary)
        
        # If setting as primary, ensure no other files for this entity are primary
        if is_primary:
            # First get the entity info for this file
            cursor.execute("SELECT entity_type, entity_id FROM files WHERE file_id = %s", (file_id,))
            entity_info = cursor.fetchone()
            if entity_info:
                # Reset primary status for all other files of this entity
                cursor.execute(
                    "UPDATE files SET is_primary = FALSE WHERE entity_type = %s AND entity_id = %s AND file_id != %s",
                    (entity_info[0], entity_info[1], file_id)
                )
    
    if fields:
        query = f"UPDATE files SET {', '.join(fields)} WHERE file_id = %s"
        values.append(file_id)
        cursor.execute(query, tuple(values))
        db.commit()
    
    cursor.close()
    db.close()

def deleteFile(pool, file_id):
    """
    Delete a file record.
    
    :param pool: Database connection pool.
    :param file_id: ID of the file to delete.
    """
    db = pool.get_connection()
    cursor = db.cursor()
    cursor.execute("DELETE FROM files WHERE file_id = %s", (file_id,))
    db.commit()
    cursor.close()
    db.close()