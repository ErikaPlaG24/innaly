from helpers.token import *
from helpers.token import *
from http_responses.errors import *
from helpers.hash import *
from database.consultas.users import *
import os

REFRESH_TOKEN_RENEW_HOURS = int(os.getenv("REFRESH_TOKEN_RENEW_HOURS", 36))


################################################################################################## LOGIN
"""
Controlador para el inicio de sesión de usuarios.
"""
def login(user: dict, connection_pool):
    if not user.get("username") or not user.get("password"):
        return login_missing_fields(user)
    
    # Verificar si el usuario existe en la base de datos
    user_data = getUserByUsername(connection_pool, user["username"])
    if not user_data:
        return generic_error_response(
            message="Usuario o contraseña incorrectos",
            status_code=status.HTTP_401_UNAUTHORIZED,
            body={"username": "Usuario no encontrado"}
        )

    user_db = getUserByUsername(connection_pool, user["username"])

    password = user_db.get("password")
    if not password:
        return generic_error_response(
            message="Usuario o contraseña incorrectos",
            status_code=status.HTTP_401_UNAUTHORIZED,
        )
    
    print(f"Contraseña del usuario: {password}")
    print(f"Contraseña proporcionada: {user['password']}")
    if password != user["password"]:
        return generic_error_response(
            message="Usuario o contraseña incorrectos",
            status_code=status.HTTP_401_UNAUTHORIZED,
        )

    return {
        "message": "Inicio de sesión exitoso"
    }