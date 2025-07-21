import bcrypt

def hash_password(password: str) -> bytes:
    """
    Crea un hash seguro de una contraseña.
    
    Args:
        password: Contraseña en texto plano
        
    Returns:
        Contraseña hasheada
    """
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

def verify_password(password: str, hashed_password: str) -> bool:
    """
    Verifica si una contraseña coincide con su hash.
    
    Args:
        password: Contraseña en texto plano
        hashed_password: Hash almacenado como string
        
    Returns:
        True si la contraseña es correcta
    """
    return bcrypt.checkpw(password.encode('utf-8'), hashed_password.encode('utf-8'))