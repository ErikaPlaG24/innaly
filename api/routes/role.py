from fastapi import APIRouter, HTTPException, Request
from database.consultas.roles import (
    getAllRoles,
    getRoleById,
    insertRole,
    updateRole,
    deleteRole
)
from pydantic import BaseModel
from typing import Optional

router = APIRouter()

class RoleCreate(BaseModel):
    role_name: str

class RoleUpdate(BaseModel):
    role_name: Optional[str] = None

@router.get("/", response_model=dict)
async def get_all_roles(request: Request):
    pool = request.app.state.connection_pool
    roles = getAllRoles(pool)
    return {"roles": roles}

@router.get("/{role_id}", response_model=dict)
async def get_role_by_id(role_id: int, request: Request):
    pool = request.app.state.connection_pool
    role = getRoleById(pool, role_id)
    if not role:
        raise HTTPException(status_code=404, detail="Role not found")
    return {"role": role}

@router.post("/", response_model=dict)
async def create_role(role: RoleCreate, request: Request):
    pool = request.app.state.connection_pool
    role_id = insertRole(pool, role.role_name)
    return {"message": "Role created successfully", "role_id": role_id}

@router.put("/{role_id}", response_model=dict)
async def update_role(role_id: int, role: RoleUpdate, request: Request):
    pool = request.app.state.connection_pool
    
    # Verificar que el rol existe
    existing_role = getRoleById(pool, role_id)
    if not existing_role:
        raise HTTPException(status_code=404, detail="Role not found")
    
    success = updateRole(pool, role_id, role.role_name)
    if success:
        return {"message": "Role updated successfully"}
    else:
        raise HTTPException(status_code=400, detail="Failed to update role")

@router.delete("/{role_id}", response_model=dict)
async def delete_role(role_id: int, request: Request):
    pool = request.app.state.connection_pool
    
    # Verificar que el rol existe
    existing_role = getRoleById(pool, role_id)
    if not existing_role:
        raise HTTPException(status_code=404, detail="Role not found")
    
    success = deleteRole(pool, role_id)
    if success:
        return {"message": "Role deleted successfully"}
    else:
        raise HTTPException(status_code=400, detail="Failed to delete role. Role may be in use.")
