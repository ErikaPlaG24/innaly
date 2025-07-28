from http_responses.errors import *
from database.consultas.users import *
from database.consultas.guests import *
import os

################################################################################################## LOGIN
"""
Controlador para el inicio de sesión dual: usuarios staff y guests.
Busca en ambas tablas (users y guests) las credenciales ingresadas.
"""
def login(credentials: dict, connection_pool):
    if not credentials.get("email") or not credentials.get("password"):
        return login_missing_fields(credentials)
    
    email_or_username = credentials["email"]
    password = credentials["password"]
    
    # Buscar en tabla users (staff)
    # Intentar por email primero
    user_data = getUserByEmail(connection_pool, email_or_username)
    if not user_data:
        # Si no encuentra por email, intentar por username
        user_data = getUserByUsername(connection_pool, email_or_username)
    
    # Si encuentra el usuario y la contraseña coincide
    if user_data and user_data.get("password") == password:
        # Verificar que el usuario esté activo
        if not user_data.get("is_active", True):
            return generic_error_response(
                message="Usuario inactivo",
                status_code=status.HTTP_401_UNAUTHORIZED,
                body={"email": "Usuario inactivo"}
            )
        
        return {
            "message": "Inicio de sesión exitoso",
            "user": user_data,
            "userType": "staff"
        }
    
    # Buscar en tabla guests
    guest_data = getGuestByEmail(connection_pool, email_or_username)
    if guest_data and guest_data.get("password") == password:
        return {
            "message": "Inicio de sesión exitoso",
            "guest": guest_data,
            "userType": "guest"
        }
    
    # Si no encuentra en ninguna tabla o contraseña incorrecta
    return generic_error_response(
        message="Credenciales incorrectas",
        status_code=status.HTTP_401_UNAUTHORIZED,
        body={"email": "Email/usuario o contraseña incorrectos"}
    )