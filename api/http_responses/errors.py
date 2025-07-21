from fastapi.responses import JSONResponse
from fastapi import status

def generic_error_response(message: str, status_code: int = status.HTTP_500_INTERNAL_SERVER_ERROR, body: dict = None):
    
    json = {
        "error": message,
    }
    if body is not None:
        json["body"] = body
    
    return JSONResponse(
        status_code=status_code,
        content=json
    )

def login_missing_fields(user: dict):
    return generic_error_response(
        status_code=status.HTTP_400_BAD_REQUEST,
        message="Se requieren los campos de usuario y contraseña",
        body = {
            "username": "Falta el campo de usuario" if not bool(user.get("username")) else "Ok",
            "password": "Falta el campo de contraseña" if not bool(user.get("password")) else "Ok",
        }
    )