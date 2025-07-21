from fastapi import APIRouter, Request, HTTPException, Body, Query
from database.consultas.rooms import *
from http_responses.errors import generic_error_response
from controllers.filestorage import get_room_photos  # <-- Añadir import

router = APIRouter()

VALID_ROOM_STATUS = {"available", "occupied", "maintenance", "cleaning"}

@router.get("/", response_model=dict)
async def get_all_rooms(request: Request):
    pool = request.app.state.connection_pool
    rooms = getAllRooms(pool)
    # Añadir campo photos a cada habitación
    for room in rooms:
        photos = get_room_photos(pool, room["room_id"])
        # Extraer solo file_url de cada foto
        room["photos"] = [photo["file_url"] for photo in photos] if photos else []
    return {"rooms": rooms}

@router.get("/{identifier}", response_model=dict)
async def get_room_by_id_or_number(identifier: str, request: Request):
    pool = request.app.state.connection_pool
    # Try to convert identifier to int for room_id, else treat as room_number
    try:
        identifier_int = int(identifier)
        room = getRoomByIdOrNumber(pool, identifier_int)
    except ValueError:
        room = getRoomByIdOrNumber(pool, identifier)
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    # Añadir campo photos
    photos = get_room_photos(pool, room["room_id"])
    room["photos"] = [photo["file_url"] for photo in photos] if photos else []
    return {"room": room}

@router.get("/floor/{floor}", response_model=dict)
async def search_rooms_by_floor(floor: int, request: Request):
    pool = request.app.state.connection_pool
    rooms = searchRoomsByFloor(pool, floor)
    for room in rooms:
        photos = get_room_photos(pool, room["room_id"])
        room["photos"] = [photo["file_url"] for photo in photos] if photos else []
    return {"rooms": rooms}

@router.get("/type/{room_type_id}", response_model=dict)
async def search_rooms_by_type(room_type_id: int, request: Request):
    pool = request.app.state.connection_pool
    rooms = searchRoomsByType(pool, room_type_id)
    for room in rooms:
        photos = get_room_photos(pool, room["room_id"])
        room["photos"] = [photo["file_url"] for photo in photos] if photos else []
    return {"rooms": rooms}

@router.get("/status/{status}", response_model=dict)
async def search_rooms_by_status(status: str, request: Request):
    if status not in VALID_ROOM_STATUS:
        raise HTTPException(status_code=400, detail=f"Invalid status: {status}")
    pool = request.app.state.connection_pool
    rooms = searchRoomsByStatus(pool, status)
    for room in rooms:
        photos = get_room_photos(pool, room["room_id"])
        room["photos"] = [photo["file_url"] for photo in photos] if photos else []
    return {"rooms": rooms}

@router.post("/", response_model=dict)
async def create_room(room: dict, request: Request):
    pool = request.app.state.connection_pool
    required_fields = ["room_type_id", "room_number", "floor"]
    missing = [f for f in required_fields if not room.get(f)]
    if missing:
        return generic_error_response(message="Missing required fields", status_code=400, body={f: f"{f} is required" for f in missing})
    status = room.get("status", "available")
    if status not in VALID_ROOM_STATUS:
        return generic_error_response(message="Invalid status", status_code=400, body={"status": f"Allowed: {', '.join(VALID_ROOM_STATUS)}"})
    try:
        room_id = insertRoom(
            pool,
            room["room_type_id"],
            room["room_number"],
            room["floor"],
            status,
        )
    except ValueError as e:
        return generic_error_response(message=str(e), status_code=400, body={"room_number": "Room number is already taken"})
    return {"room_id": room_id}

@router.put("/{room_id}", response_model=dict)
async def update_room(
    room_id: str,
    room: dict = Body(...),
    request: Request = None
):
    pool = request.app.state.connection_pool
    status = room.get("status")
    if status is not None and status not in VALID_ROOM_STATUS:
        return generic_error_response(message="Invalid status", status_code=400, body={"status": f"Allowed: {', '.join(VALID_ROOM_STATUS)}"})
    try:
        updateRoom(
            pool,
            room_id,
            room.get("room_type_id"),
            room.get("room_number"),
            room.get("floor"),
            status,
        )
    except ValueError as e:
        return generic_error_response(message=str(e), status_code=400, body={"room_number": "Room number is already taken"})
    return {"message": "Room updated"}

@router.delete("/{room_id}", response_model=dict)
async def delete_room(room_id: str, request: Request):
    pool = request.app.state.connection_pool
    success = deleteRoom(pool, room_id)
    if not success:
        raise HTTPException(status_code=400, detail="Room cannot be deleted (may have bookings)")
    return {"message": "Room deleted"}

@router.get("/by-id", response_model=dict)
async def get_room_by_id(room_id: str = Query(...), request: Request = None):
    pool = request.app.state.connection_pool
    room = getRoomByIdOrNumber(pool, room_id)
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    # Añadir campo photos
    photos = get_room_photos(pool, room["room_id"])
    room["photos"] = [photo["file_url"] for photo in photos] if photos else []
    return {"room": room}

@router.get("/by-number", response_model=dict)
async def get_room_by_number(room_number: str = Query(...), request: Request = None):
    pool = request.app.state.connection_pool
    room = getRoomByIdOrNumber(pool, room_number)
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    # Añadir campo photos
    photos = get_room_photos(pool, room["room_id"])
    room["photos"] = [photo["file_url"] for photo in photos] if photos else []
    return {"room": room}
