from fastapi import APIRouter, Request, UploadFile, File, Body
from controllers.filestorage import *
import os
import glob

router = APIRouter()

@router.get("/profile-photo/{user_id}")
async def get_profile_photo_route(request: Request, user_id: str):
    pool = request.app.state.connection_pool
    return get_profile_photo(pool, user_id, "user")

@router.post("/profile-photo/{user_id}")
async def update_profile_photo_route(request: Request, user_id: str, file: UploadFile = File(...)):
    pool = request.app.state.connection_pool

    # Eliminar todas las fotos de perfil anteriores (en BD y disco)
    from database.consultas.files import getFilesForSpecificEntity, deleteFile
    file_records = getFilesForSpecificEntity(pool, "user", user_id)
    for f in file_records:
        if f["file_type"] == "profile_image":
            deleteFile(pool, f["file_id"])
            # Eliminar archivo físico con cualquier extensión
            file_pattern = os.path.join(os.path.dirname(__file__), "..", "file_storage", f["file_id"] + ".*")
            for path in glob.glob(file_pattern):
                try:
                    os.remove(path)
                except Exception:
                    pass

    # Insertar nueva foto de perfil
    file_id = update_profile_photo(pool, user_id, None, "user")
    # Obtener extensión
    _, ext = os.path.splitext(file.filename)
    filename = file_id + ext
    storage_path = os.path.join(os.path.dirname(__file__), "..", "file_storage", filename)
    with open(storage_path, "wb") as f:
        f.write(await file.read())
    from database.consultas.files import updateFile
    updateFile(pool, file_id, file_url=file_id)
    return {"file_id": file_id}

@router.delete("/profile-photo/{user_id}")
async def delete_profile_photo_route(request: Request, user_id: str):
    pool = request.app.state.connection_pool
    return {"deleted": delete_profile_photo(pool, user_id, "user")}

# Rutas para guests
@router.get("/guest-profile-photo/{guest_id}")
async def get_guest_profile_photo_route(request: Request, guest_id: str):
    pool = request.app.state.connection_pool
    return get_profile_photo(pool, guest_id, "guest")

@router.post("/guest-profile-photo/{guest_id}")
async def update_guest_profile_photo_route(request: Request, guest_id: str, file: UploadFile = File(...)):
    pool = request.app.state.connection_pool

    # Eliminar todas las fotos de perfil anteriores (en BD y disco)
    from database.consultas.files import getFilesForSpecificEntity, deleteFile
    file_records = getFilesForSpecificEntity(pool, "guest", guest_id)
    for f in file_records:
        if f["file_type"] == "profile_image":
            deleteFile(pool, f["file_id"])
            # Eliminar archivo físico con cualquier extensión
            file_pattern = os.path.join(os.path.dirname(__file__), "..", "file_storage", f["file_id"] + ".*")
            for path in glob.glob(file_pattern):
                try:
                    os.remove(path)
                except Exception:
                    pass

    # Insertar nueva foto de perfil
    file_id = update_profile_photo(pool, guest_id, None, "guest")
    # Obtener extensión
    _, ext = os.path.splitext(file.filename)
    filename = file_id + ext
    storage_path = os.path.join(os.path.dirname(__file__), "..", "file_storage", filename)
    with open(storage_path, "wb") as f:
        f.write(await file.read())
    from database.consultas.files import updateFile
    updateFile(pool, file_id, file_url=file_id)
    return {"file_id": file_id}

@router.delete("/guest-profile-photo/{guest_id}")
async def delete_guest_profile_photo_route(request: Request, guest_id: str):
    pool = request.app.state.connection_pool
    return {"deleted": delete_profile_photo(pool, guest_id, "guest")}

@router.get("/room-photos/{room_id}")
async def get_room_photos_route(request: Request, room_id: str):
    pool = request.app.state.connection_pool
    return get_room_photos(pool, room_id)

@router.post("/room-photos/{room_id}")
async def add_room_photo_route(request: Request, room_id: str, file: UploadFile = File(...)):
    pool = request.app.state.connection_pool
    file_id = add_room_photo(pool, room_id, None)
    _, ext = os.path.splitext(file.filename)
    filename = file_id + ext
    storage_path = os.path.join(os.path.dirname(__file__), "..", "file_storage", filename)
    with open(storage_path, "wb") as f:
        f.write(await file.read())
    from database.consultas.files import updateFile
    updateFile(pool, file_id, file_url=file_id)
    return {"file_id": file_id}

@router.post("/room-photos-multi/{room_id}")
async def add_room_photos_multi_route(request: Request, room_id: str, files: list[UploadFile] = File(...)):
    pool = request.app.state.connection_pool
    file_ids = []
    from database.consultas.files import updateFile
    for file in files:
        file_id = add_room_photo(pool, room_id, None)
        _, ext = os.path.splitext(file.filename)
        filename = file_id + ext
        storage_path = os.path.join(os.path.dirname(__file__), "..", "file_storage", filename)
        with open(storage_path, "wb") as f:
            f.write(await file.read())
        updateFile(pool, file_id, file_url=file_id)
        file_ids.append(file_id)
    return {"file_ids": file_ids}

@router.delete("/room-photos/{room_id}/{file_id}")
async def delete_room_photo_route(request: Request, room_id: str, file_id: str):
    pool = request.app.state.connection_pool
    return {"deleted": delete_room_photo(pool, room_id, file_id)}

@router.delete("/room-photos/{room_id}")
async def delete_all_room_photos_route(request: Request, room_id: str):
    pool = request.app.state.connection_pool
    return {"deleted": delete_all_room_photos(pool, room_id)}

@router.get("/{uuid}")
async def serve_file_route(uuid: str):
    return serve_file(uuid)
