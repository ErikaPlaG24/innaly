from fastapi import APIRouter, Body, Request
from fastapi.security import HTTPBearer
from controllers.auth import *

router = APIRouter()
security = HTTPBearer()

@router.post("/login", response_model=dict)
async def login_route(
    request: Request,
    user: dict = Body(...),
):
    connection_pool = request.app.state.connection_pool
    return login(user, connection_pool)