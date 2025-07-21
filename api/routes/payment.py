from fastapi import APIRouter, Request, HTTPException, Body
from database.consultas.payments import *
from database.consultas.bookings import *
from http_responses.errors import generic_error_response

router = APIRouter()

@router.get("/", response_model=dict)
async def get_all_payments(request: Request):
    pool = request.app.state.connection_pool
    payments = getAllPayments(pool)
    return {"payments": payments}

@router.get("/booking/{booking_id}", response_model=dict)
async def get_payments_by_booking(booking_id: str, request: Request):
    pool = request.app.state.connection_pool
    payments = getPaymentsByBooking(pool, booking_id)
    return {"payments": payments}

@router.get("/method/{method}", response_model=dict)
async def search_payments_by_method(method: str, request: Request):
    pool = request.app.state.connection_pool
    payments = searchPaymentsByMethod(pool, method)
    return {"payments": payments}

@router.get("/status/{status}", response_model=dict)
async def search_payments_by_status(status: str, request: Request):
    pool = request.app.state.connection_pool
    payments = searchPaymentsByStatus(pool, status)
    return {"payments": payments}

@router.get("/amount/", response_model=dict)
async def search_payments_by_amount_range(
    request: Request,
    min_amount: float = None,
    max_amount: float = None
):
    pool = request.app.state.connection_pool
    payments = searchPaymentsByAmountRange(pool, min_amount, max_amount)
    return {"payments": payments}

@router.post("/", response_model=dict)
async def create_payment(payment: dict, request: Request):
    pool = request.app.state.connection_pool
    required_fields = ["booking_id", "method", "status", "amount"]
    missing = [f for f in required_fields if not payment.get(f)]
    if missing:
        return generic_error_response(message="Missing required fields", status_code=400, body={f: f"{f} is required" for f in missing})

    allowed_methods = ['credit_card','debit_card','paypal','transfer','cash']
    if payment["method"] not in allowed_methods:
        return generic_error_response(message="Invalid payment method", status_code=400, body={"method": "Method must be one of: " + ", ".join(allowed_methods)})
    
    # Check if booking_id exists
    booking_id = payment["booking_id"]
    booking = getBookingById(pool, booking_id)
    if not booking:
        return generic_error_response(message="Booking not found", status_code=404, body={"booking_id": "Booking with this ID does not exist"})
    
    try:
        payment_id = insertPayment(
            pool,
            payment["booking_id"],
            payment["method"],
            payment["status"],
            payment["amount"],
            payment.get("details"),
            payment.get("transaction_id"),
        )
        return {"payment_id": payment_id}
    except Exception as e:
        return generic_error_response(message="Error creating payment", body=str(e), status_code=500)

@router.put("/update/{payment_id}", response_model=dict)
async def update_payment(payment_id: str, payment: dict, request: Request):
    pool = request.app.state.connection_pool
    required_fields = ["booking_id", "method", "status", "amount"]
    missing = [f for f in required_fields if not payment.get(f)]
    if missing:
        return generic_error_response(message="Missing required fields", status_code=400, body={f: f"{f} is required" for f in missing})

    allowed_methods = ['credit_card','debit_card','paypal','transfer','cash']
    if payment["method"] not in allowed_methods:
        return generic_error_response(message="Invalid payment method", status_code=400, body={"method": "Method must be one of: " + ", ".join(allowed_methods)})

    booking_id = payment["booking_id"]
    booking = getBookingById(pool, booking_id)
    if not booking:
        return generic_error_response(message="Booking not found", status_code=404, body={"booking_id": "Booking with this ID does not exist"})

    try:
        # You need to implement updatePayment in your consultas/payments.py
        updatePayment(
            pool,
            payment_id,
            payment["booking_id"],
            payment["method"],
            payment["status"],
            payment["amount"],
            payment.get("details"),
            payment.get("transaction_id"),
        )
        return {"message": "Payment updated"}
    except Exception as e:
        return generic_error_response(message="Error updating payment", body=str(e), status_code=500)

@router.delete("/{payment_id}", response_model=dict)
async def delete_payment(payment_id: str, request: Request):
    pool = request.app.state.connection_pool
    success = deletePayment(pool, payment_id)
    if not success:
        raise HTTPException(status_code=400, detail="Payment cannot be deleted")
    return {"message": "Payment deleted"}
