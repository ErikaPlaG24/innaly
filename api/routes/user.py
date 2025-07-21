from fastapi import APIRouter, Header, Body, Request, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

router = APIRouter()
security = HTTPBearer()

"""
@router.get("/all", response_model=dict)
async def get_users_route(
    request: Request,
    credentials: HTTPAuthorizationCredentials = Depends(security),
):
    token = credentials.credentials
    connection_pool = request.app.state.connection_pool
    return get_all_users_controller(token, connection_pool)
"""