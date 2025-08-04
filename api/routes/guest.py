from fastapi import APIRouter, Request, HTTPException, Body
from database.consultas.guests import *
from http_responses.errors import generic_error_response
from controllers.filestorage import get_profile_photo_data

router = APIRouter()

@router.get("/", response_model=dict)
async def get_all_guests(request: Request):
    pool = request.app.state.connection_pool
    guests = getAllGuests(pool)
    # Añadir campo profile_photo a cada guest
    for guest in guests:
        photo = get_profile_photo_data(pool, guest["guest_id"], "guest")
        guest["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
    return {"guests": guests}

@router.get("/{guest_id}", response_model=dict)
async def get_guest_by_id(guest_id: str, request: Request):
    pool = request.app.state.connection_pool
    guest = getGuestById(pool, guest_id)
    if not guest:
        raise HTTPException(status_code=404, detail="Guest not found")
    # Añadir campo profile_photo
    photo = get_profile_photo_data(pool, guest_id, "guest")
    guest["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
    return {"guest": guest}

@router.get("/email/{email}", response_model=dict)
async def get_guest_by_email(email: str, request: Request):
    pool = request.app.state.connection_pool
    guest = getGuestByEmail(pool, email)
    if not guest:
        raise HTTPException(status_code=404, detail="Guest not found")
    # Añadir campo profile_photo
    photo = get_profile_photo_data(pool, guest["guest_id"], "guest")
    guest["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
    return {"guest": guest}

@router.get("/name/{name}", response_model=dict)
async def search_guests_by_name(name: str, request: Request):
    pool = request.app.state.connection_pool
    guests = searchGuestsByName(pool, name)
    # Añadir campo profile_photo a cada guest
    for guest in guests:
        photo = get_profile_photo_data(pool, guest["guest_id"], "guest")
        guest["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
    return {"guests": guests}

@router.get("/contact/{contact}", response_model=dict)
async def search_guests_by_contact(contact: str, request: Request):
    pool = request.app.state.connection_pool
    guests = searchGuestsByContact(pool, contact)
    # Añadir campo profile_photo a cada guest
    for guest in guests:
        photo = get_profile_photo_data(pool, guest["guest_id"], "guest")
        guest["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
    return {"guests": guests}

@router.post("/", response_model=dict)
async def create_guest(guest: dict, request: Request):
    pool = request.app.state.connection_pool
    required_fields = ["first_name", "last_name", "email", "phone", "password"]
    missing = [f for f in required_fields if not guest.get(f)]
    if missing:
        return generic_error_response(message="Missing required fields", status_code=400, body={f: f"{f} is required" for f in missing})

    # Check if email already exists
    existing = getGuestByEmail(pool, guest.get("email"))
    if existing:
        return generic_error_response(message="Guest already exists", status_code=400, body={"email": "Email is already registered"})

    try:
        guest_id = insertGuest(
            pool,
            guest["first_name"],
            guest["last_name"],
            guest["email"],
            guest["phone"],
            guest["password"],
            guest.get("birthdate"),
            guest.get("address"),
        )
        
        # Obtener el guest creado para devolverlo
        created_guest = getGuestById(pool, guest_id)
        # Añadir campo profile_photo
        photo = get_profile_photo_data(pool, guest_id, "guest")
        created_guest["profile_photo"] = photo.get("file_url") if photo and isinstance(photo, dict) and photo.get("file_url") else None
        return created_guest
    except Exception as e:
        return generic_error_response(message="Error creating guest", body=str(e), status_code=500)

@router.put("/{guest_id}", response_model=dict)
async def update_guest(
    guest_id: str,
    guest: dict = Body(...),
    request: Request = None
):
    pool = request.app.state.connection_pool
    # Optionally, validate email uniqueness if updating email
    if guest.get("email"):
        existing = getGuestById(pool, guest.get("email"))
        if existing and existing["guest_id"] != guest_id:
            return generic_error_response(message="Email already registered", status_code=400, body={"email": "Email is already registered"})
    updateGuest(
        pool,
        guest_id,
        guest.get("first_name"),
        guest.get("last_name"),
        guest.get("email"),
        guest.get("phone"),
        guest.get("birthdate"),
        guest.get("address"),
    )
    return {"message": "Guest updated"}

@router.delete("/{guest_id}", response_model=dict)
async def delete_guest(guest_id: str, request: Request):
    pool = request.app.state.connection_pool
    success = deleteGuest(pool, guest_id)
    if not success:
        raise HTTPException(status_code=400, detail="Guest cannot be deleted")
    return {"message": "Guest deleted"}
