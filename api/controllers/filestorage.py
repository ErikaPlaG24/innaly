import os
import mimetypes
import glob
from fastapi import HTTPException, status
from database.consultas.files import *
from starlette.responses import FileResponse
from http_responses.errors import generic_error_response

FILE_STORAGE_DIR = os.path.join(os.path.dirname(__file__), "..", "file_storage")

def get_profile_photo(pool, entity_id, entity_type="user"):
    """
    Obtener foto de perfil para user o guest (para rutas de filestorage)
    entity_type puede ser "user" o "guest"
    """
    file = getPrimaryFileForEntity(pool, entity_type, entity_id)
    if not file:
        return generic_error_response(
            message="Profile photo not found",
            status_code=status.HTTP_404_NOT_FOUND
        )
    return file

def get_profile_photo_data(pool, entity_id, entity_type="user"):
    """
    Obtener datos de foto de perfil para user o guest (para uso interno)
    entity_type puede ser "user" o "guest"
    Devuelve None si no encuentra foto
    """
    file = getPrimaryFileForEntity(pool, entity_type, entity_id)
    return file

def update_profile_photo(pool, entity_id, file_url, entity_type="user"):
    """
    Actualizar foto de perfil para user o guest
    entity_type puede ser "user" o "guest"
    """
    # file_url puede ser None, se actualizará después
    file_id = insertFile(pool, file_url if file_url else "", "profile_image", entity_type, entity_id, is_primary=True)
    return file_id

def delete_profile_photo(pool, entity_id, entity_type="user"):
    """
    Eliminar foto de perfil para user o guest
    entity_type puede ser "user" o "guest"
    """
    file = getPrimaryFileForEntity(pool, entity_type, entity_id)
    if not file:
        return generic_error_response(
            message="Profile photo not found",
            status_code=status.HTTP_404_NOT_FOUND
        )
    deleteFile(pool, file["file_id"])
    # Eliminar archivo físico con cualquier extensión
    file_pattern = os.path.join(FILE_STORAGE_DIR, file["file_id"] + ".*")
    for path in glob.glob(file_pattern):
        try:
            os.remove(path)
        except Exception:
            pass
    return True

def get_room_photos(pool, room_id):
    return getFilesForSpecificEntity(pool, "room", room_id)

def add_room_photo(pool, room_id, file_url):
    # file_url puede ser None, se actualizará después
    file_id = insertFile(pool, file_url if file_url else "", "room_image", "room", room_id)
    return file_id

def delete_room_photo(pool, room_id, file_id):
    file = getFilesForSpecificEntity(pool, "room", room_id)
    found = any(f["file_id"] == file_id for f in file)
    if not found:
        return generic_error_response(
            message="Room photo not found",
            status_code=status.HTTP_404_NOT_FOUND
        )
    deleteFile(pool, file_id)
    # Eliminar archivo físico con cualquier extensión
    file_pattern = os.path.join(FILE_STORAGE_DIR, file_id + ".*")
    for path in glob.glob(file_pattern):
        try:
            os.remove(path)
        except Exception:
            pass
    return True

def delete_all_room_photos(pool, room_id):
    files = getFilesForSpecificEntity(pool, "room", room_id)
    for f in files:
        deleteFile(pool, f["file_id"])
        # Eliminar archivo físico con cualquier extensión
        file_pattern = os.path.join(FILE_STORAGE_DIR, f["file_id"] + ".*")
        for path in glob.glob(file_pattern):
            try:
                os.remove(path)
            except Exception:
                pass
    return True

def serve_file(uuid):
    # Buscar archivo con cualquier extensión
    file_pattern = os.path.join(FILE_STORAGE_DIR, uuid + ".*")
    files = glob.glob(file_pattern)
    if not files:
        return generic_error_response(
            message="File not found",
            status_code=status.HTTP_404_NOT_FOUND
        )
    file_path = files[0]
    mime_type, _ = mimetypes.guess_type(file_path)
    return FileResponse(file_path, media_type=mime_type or "application/octet-stream")
