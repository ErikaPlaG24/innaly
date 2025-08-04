from fastapi import APIRouter, Request, HTTPException, Body
from fastapi.security import HTTPBearer
from database.consultas.users import *
from http_responses.errors import generic_error_response
from controllers.filestorage import get_profile_photo_data  # <-- Añadir import

router = APIRouter()
security = HTTPBearer()

@router.get("/", response_model=dict)
async def get_all_users(request: Request):
    pool = request.app.state.connection_pool
    users = getAllUsers(pool)
    # Añadir campo profile_photo a cada usuario
    for user in users:
        photo = get_profile_photo_data(pool, user["user_id"])
        user["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
    return {"users": users}

@router.get("/{user_id}", response_model=dict)
async def get_user_by_id(user_id: str, request: Request):
    pool = request.app.state.connection_pool
    user = getUserById(pool, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    # Añadir campo profile_photo
    try:
        photo = get_profile_photo_data(pool, user_id)
        user["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
    except:
        user["profile_photo"] = None
    return {"user": user}

@router.get("/username/{username}", response_model=dict)
async def get_user_by_username(username: str, request: Request):
    pool = request.app.state.connection_pool
    user = getUserByUsername(pool, username)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    # Añadir campo profile_photo
    photo = get_profile_photo_data(pool, user["user_id"])
    user["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
    return {"user": user}

@router.get("/email/{email}", response_model=dict)
async def get_user_by_email(email: str, request: Request):
    pool = request.app.state.connection_pool
    users = searchUsersByEmail(pool, email)
    # Añadir campo profile_photo a cada usuario
    for user in users:
        photo = get_profile_photo_data(pool, user["user_id"])
        user["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
    return {"users": users}

@router.get("/name/{name}", response_model=dict)
async def search_users_by_name(name: str, request: Request):
    pool = request.app.state.connection_pool
    users = searchUsersByName(pool, name)
    # Añadir campo profile_photo a cada usuario
    for user in users:
        photo = get_profile_photo_data(pool, user["user_id"])
        user["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
    return {"users": users}

@router.get("/role/{role_id}", response_model=dict)
async def get_users_by_role(role_id: str, request: Request):
    pool = request.app.state.connection_pool
    users = getUsersByRole(pool, role_id)
    # Añadir campo profile_photo a cada usuario
    for user in users:
        photo = get_profile_photo_data(pool, user["user_id"])
        user["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
    return {"users": users}

@router.get("/active/{is_active}", response_model=dict)
async def get_users_by_active_status(is_active: bool, request: Request):
    pool = request.app.state.connection_pool
    users = getUsersByActiveStatus(pool, is_active)
    # Añadir campo profile_photo a cada usuario
    for user in users:
        photo = get_profile_photo_data(pool, user["user_id"])
        user["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
    return {"users": users}

@router.post("/", response_model=dict)
async def create_user(user: dict, request: Request):
    pool = request.app.state.connection_pool
    
    if not user.get("email") or not user.get("password") or not user.get("username"):
        return generic_error_response(message="Missing required fields", status_code=400, body={
            "email": "Email is required",
            "password": "Password is required",
            "username": "Username is required"
        })
    
    # Check if user already exists
    existing_user = getUserByUsername(pool, user["username"])
    if existing_user:
        return generic_error_response(message="User already exists", status_code=400, body={
            "username": "Username is already taken"
        })
    existing_user = getUserByEmail(pool, user["email"])
    if existing_user:
        return generic_error_response(message="User already exists", status_code=400, body={
            "email": "Email is already registered"
        })

    user_id = insertUser(
        pool,
        user["first_name"],
        user["last_name"],
        user["email"],
        user["phone"],
        user["password"],
        user["role_id"],
        user["username"],
        user["is_active"],
    )
    # Obtener el usuario creado para devolverlo
    created_user = getUserById(pool, user_id)
    # Añadir campo profile_photo
    photo = get_profile_photo_data(pool, user_id)
    created_user["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
    return created_user

@router.delete("/{user_id}", response_model=dict)
async def delete_user(user_id: str, request: Request):
    pool = request.app.state.connection_pool
    
    # Verificar si el usuario existe y obtener su rol
    user = getUserById(pool, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Prevenir eliminación de administradores (role_id = 0)
    if user.get("role_id") == 0:
        raise HTTPException(
            status_code=403, 
            detail="Cannot delete administrator users for system security"
        )
    
    deleteUser(pool, user_id)
    return {"message": "User deleted"}

@router.get("/password/{user_id}", response_model=dict)
async def get_password_by_user_id(user_id: str, request: Request):
    pool = request.app.state.connection_pool
    password = getPasswordByUserId(pool, user_id)
    if password is None:
        raise HTTPException(status_code=404, detail="User not found")
    return {"password": password}

@router.put("/{user_id}", response_model=dict)
async def update_user(
    user_id: str,
    user: dict = Body(...),
    request: Request = None
):
    pool = request.app.state.connection_pool
    
    # Verificar si el usuario existe y obtener su rol actual
    current_user = getUserById(pool, user_id)
    if not current_user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Verificar si se está intentando cambiar el rol de un administrador
    new_role_id = user.get("role_id")
    if current_user.get("role_id") == 0 and new_role_id is not None and new_role_id != 0:
        raise HTTPException(
            status_code=403, 
            detail="Cannot change administrator role for system security"
        )
    
    # Preparar la contraseña - no actualizar si está vacía
    password = user.get("password")
    if password and password.strip() == "":
        password = None
    
    # Actualizar campos básicos del usuario
    updateUser(
        pool,
        user_id,
        user.get("first_name"),
        user.get("last_name"),
        user.get("email"),
        user.get("username"),
        user.get("phone"),
        password,
        user.get("role_id"),
    )
    
    # Actualizar el estado activo si se proporciona
    if "is_active" in user:
        # Prevenir desactivar administradores
        if current_user.get("role_id") == 0 and user.get("is_active") == False:
            raise HTTPException(
                status_code=403, 
                detail="Cannot deactivate administrator users for system security"
            )
        setUserActiveStatus(pool, user_id, user.get("is_active"))
    
    return {"message": "User updated"}

@router.patch("/{user_id}/active", response_model=dict)
async def set_user_active_status(user_id: str, is_active: bool = Body(...), request: Request = None):
    pool = request.app.state.connection_pool
    
    # Verificar si el usuario existe y obtener su rol
    user = getUserById(pool, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Prevenir desactivar administradores
    if user.get("role_id") == 0 and is_active == False:
        raise HTTPException(
            status_code=403, 
            detail="Cannot deactivate administrator users for system security"
        )
    
    setUserActiveStatus(pool, user_id, is_active)
    return {"message": "User active status updated"}