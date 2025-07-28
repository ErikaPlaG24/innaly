import os
import sys
root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__)))
sys.path.append(root_dir)
#########################################################################################################################
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from database.connection import connect_to_database


load_dotenv()

api_port = os.getenv("API_PORT")
print(f"Starting Innaly API on port {api_port}...")

app = FastAPI()

# Permitir CORS para localhost
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost", "http://localhost:3000", "http://127.0.0.1", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Connect to the database and get the pool
db_pool = connect_to_database()

@app.get("/")
def read_root():
    return {"message": f"Hello! I'm Innaly API"}

# Guardar el pool en el estado de la app para acceso global
app.state.connection_pool = db_pool

########################################## Routes ###########################################
from routes.auth import router as auth_router
from routes.user import router as user_router
from routes.room import router as room_router
from routes.roomtype import router as roomtype_router
from routes.payment import router as payment_router
from routes.guest import router as guest_router
from routes.bookings import router as booking_router
from routes.filestorage import router as filestorage_router
from routes.role import router as role_router
from routes.reports import router as reports_router

app.include_router(auth_router, prefix="/api/auth", tags=["auth"])
app.include_router(user_router, prefix="/api/user", tags=["user"])
app.include_router(room_router, prefix="/api/room", tags=["room"])
app.include_router(roomtype_router, prefix="/api/roomtype", tags=["roomtype"])
app.include_router(payment_router, prefix="/api/payment", tags=["payment"])
app.include_router(guest_router, prefix="/api/guest", tags=["guest"])
app.include_router(booking_router, prefix="/api/bookings", tags=["booking"])
app.include_router(filestorage_router, prefix="/api/filestorage", tags=["filestorage"])
app.include_router(role_router, prefix="/api/role", tags=["role"])
app.include_router(reports_router, prefix="/api/reports", tags=["reports"])
