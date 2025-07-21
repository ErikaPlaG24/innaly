from fastapi import APIRouter, Request, HTTPException, Body
from database.consultas.bookings import *
from database.consultas.guests import getGuestById
from database.consultas.rooms import *
from http_responses.errors import generic_error_response

router = APIRouter()

@router.get("/", response_model=dict)
async def get_all_bookings(request: Request):
    pool = request.app.state.connection_pool
    bookings = getAllBookings(pool)
    return {"bookings": bookings}

@router.get("/{booking_id}", response_model=dict)
async def get_booking_by_id(booking_id: str, request: Request):
    pool = request.app.state.connection_pool
    booking = getBookingById(pool, booking_id)
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    return {"booking": booking}

@router.get("/guest/{guest_id}", response_model=dict)
async def search_bookings_by_guest(guest_id: str, request: Request):
    pool = request.app.state.connection_pool
    bookings = searchBookingsByGuest(pool, guest_id)
    return {"bookings": bookings}

@router.get("/room/{room_id}", response_model=dict)
async def search_bookings_by_room(room_id: str, request: Request):
    pool = request.app.state.connection_pool
    bookings = searchBookingsByRoom(pool, room_id)
    return {"bookings": bookings}

@router.get("/status/{status}", response_model=dict)
async def search_bookings_by_status(status: str, request: Request):
    pool = request.app.state.connection_pool
    bookings = searchBookingsByStatus(pool, status)
    return {"bookings": bookings}

@router.get("/dates/", response_model=dict)
async def search_bookings_by_dates(request: Request, start_date: str, end_date: str = None):
    pool = request.app.state.connection_pool
    bookings = searchBookingsByDates(pool, start_date, end_date)
    return {"bookings": bookings}

@router.post("/", response_model=dict)
async def create_booking(booking: dict, request: Request):
    pool = request.app.state.connection_pool
    required_fields = ["guest_id", "room_id", "source", "status", "check_in", "check_out"]
    missing = [f for f in required_fields if not booking.get(f)]
    if missing:
        return generic_error_response(message="Missing required fields", status_code=400, body={f: f"{f} is required" for f in missing})

    # Validate guest and room existence
    guest = getGuestById(pool, booking["guest_id"])
    if not guest:
        return generic_error_response(message="Guest not found", status_code=404, body={"guest_id": "Guest does not exist"})
    room = getRoomByIdOrNumber(pool, booking["room_id"])
    if not room:
        return generic_error_response(message="Room not found", status_code=404, body={"room_id": "Room does not exist"})

    try:
        booking_id = insertBooking(
            pool,
            booking["guest_id"],
            booking["room_id"],
            booking["source"],
            booking["status"],
            booking["check_in"],
            booking["check_out"],
            booking.get("adults", 1),
            booking.get("children", 0),
            booking.get("special_requests"),
        )
        return {"booking_id": booking_id}
    except Exception as e:
        return generic_error_response(message="Error creating booking", body=str(e), status_code=500)

@router.put("/{booking_id}", response_model=dict)
async def update_booking(
    booking_id: str,
    booking: dict = Body(...),
    request: Request = None
):
    pool = request.app.state.connection_pool
    # Only allow updating dates and status for simplicity
    if "check_in" in booking and "check_out" in booking:
        updateBookingDates(pool, booking_id, booking["check_in"], booking["check_out"])
    if "status" in booking:
        updateBookingStatus(pool, booking_id, booking["status"])
    return {"message": "Booking updated"}

@router.patch("/{booking_id}/cancel", response_model=dict)
async def cancel_booking(booking_id: str, request: Request):
    pool = request.app.state.connection_pool
    cancelBooking(pool, booking_id)
    return {"message": "Booking cancelled"}

@router.delete("/{booking_id}", response_model=dict)
async def delete_booking(booking_id: str, request: Request):
    pool = request.app.state.connection_pool
    success = deleteBooking(pool, booking_id)
    if not success:
        raise HTTPException(status_code=400, detail="Booking cannot be deleted")
    return {"message": "Booking deleted"}
