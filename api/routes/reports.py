from fastapi import APIRouter, Request, HTTPException, Query
from database.consultas.reports import *
from http_responses.errors import generic_error_response
from datetime import datetime, date

router = APIRouter()

@router.get("/occupancy", response_model=dict)
async def get_occupancy_report(
    request: Request,
    start_date: str = Query(..., description="Start date in YYYY-MM-DD format"),
    end_date: str = Query(..., description="End date in YYYY-MM-DD format")
):
    """
    Get occupancy report for a date range.
    """
    try:
        # Validar formato de fechas
        datetime.strptime(start_date, '%Y-%m-%d')
        datetime.strptime(end_date, '%Y-%m-%d')
        
        pool = request.app.state.connection_pool
        report_data = getOccupancyReport(pool, start_date, end_date)
        
        return {
            "report_type": "occupancy",
            "start_date": start_date,
            "end_date": end_date,
            "data": report_data
        }
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid date format. Use YYYY-MM-DD")
    except Exception as e:
        return generic_error_response(str(e))

@router.get("/revenue", response_model=dict)
async def get_revenue_report(
    request: Request,
    start_date: str = Query(..., description="Start date in YYYY-MM-DD format"),
    end_date: str = Query(..., description="End date in YYYY-MM-DD format")
):
    """
    Get revenue report for a date range.
    """
    try:
        # Validar formato de fechas
        datetime.strptime(start_date, '%Y-%m-%d')
        datetime.strptime(end_date, '%Y-%m-%d')
        
        pool = request.app.state.connection_pool
        report_data = getRevenueReport(pool, start_date, end_date)
        
        return {
            "report_type": "revenue",
            "start_date": start_date,
            "end_date": end_date,
            "data": report_data
        }
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid date format. Use YYYY-MM-DD")
    except Exception as e:
        return generic_error_response(str(e))

@router.get("/bookings", response_model=dict)
async def get_bookings_report(
    request: Request,
    start_date: str = Query(..., description="Start date in YYYY-MM-DD format"),
    end_date: str = Query(..., description="End date in YYYY-MM-DD format")
):
    """
    Get bookings report for a date range.
    """
    try:
        # Validar formato de fechas
        datetime.strptime(start_date, '%Y-%m-%d')
        datetime.strptime(end_date, '%Y-%m-%d')
        
        pool = request.app.state.connection_pool
        report_data = getBookingsReport(pool, start_date, end_date)
        
        return {
            "report_type": "bookings",
            "start_date": start_date,
            "end_date": end_date,
            "data": report_data
        }
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid date format. Use YYYY-MM-DD")
    except Exception as e:
        return generic_error_response(str(e))

@router.get("/rooms", response_model=dict)
async def get_rooms_report(request: Request):
    """
    Get rooms report (current status by type).
    """
    try:
        pool = request.app.state.connection_pool
        report_data = getRoomsReport(pool)
        
        return {
            "report_type": "rooms",
            "data": report_data
        }
    except Exception as e:
        return generic_error_response(str(e))
