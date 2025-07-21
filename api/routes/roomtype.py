from fastapi import APIRouter, Request, HTTPException, Body
from database.consultas.room_types import *
from http_responses.errors import generic_error_response

router = APIRouter()

@router.get("/", response_model=dict)
async def get_all_room_types(request: Request):
    pool = request.app.state.connection_pool
    room_types = getAllRoomTypes(pool)
    return {"room_types": room_types}

@router.get("/{room_type_id}", response_model=dict)
async def get_room_type_by_id(room_type_id: int, request: Request):
    pool = request.app.state.connection_pool
    room_type = getRoomTypeById(pool, room_type_id)
    if not room_type:
        raise HTTPException(status_code=404, detail="Room type not found")
    return {"room_type": room_type}

@router.get("/search/", response_model=dict)
async def search_room_types_by_criteria(
    request: Request,
    capacity: int = None,
    max_price: float = None
):
    pool = request.app.state.connection_pool
    room_types = searchRoomTypesByCriteria(pool, capacity, max_price)
    return {"room_types": room_types}

@router.post("/", response_model=dict)
async def create_room_type(room_type: dict, request: Request):
    pool = request.app.state.connection_pool
    required_fields = ["name", "description", "base_price", "capacity"]
    missing = [f for f in required_fields if not room_type.get(f)]
    if missing:
        return generic_error_response(message="Missing required fields", status_code=400, body={f: f"{f} is required" for f in missing})
    room_type_id = insertRoomType(
        pool,
        room_type["name"],
        room_type["description"],
        room_type["base_price"],
        room_type["capacity"],
        room_type.get("amenities"),
    )
    return {"room_type_id": room_type_id}

@router.put("/{room_type_id}", response_model=dict)
async def update_room_type(
    room_type_id: int,
    room_type: dict = Body(...),
    request: Request = None
):
    pool = request.app.state.connection_pool
    updateRoomType(
        pool,
        room_type_id,
        room_type.get("name"),
        room_type.get("description"),
        room_type.get("base_price"),
        room_type.get("capacity"),
        room_type.get("amenities"),
    )
    return {"message": "Room type updated"}

@router.delete("/{room_type_id}", response_model=dict)
async def delete_room_type(room_type_id: int, request: Request):
    pool = request.app.state.connection_pool
    success = deleteRoomType(pool, room_type_id)
    if not success:
        raise HTTPException(status_code=400, detail="Room type cannot be deleted (may have associated rooms)")
    return {"message": "Room type deleted"}
