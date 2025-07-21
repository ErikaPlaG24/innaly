#   Módulo de Autenticación JWT
#   
#   Proporciona funcionalidades para:
#   - Hash y verificación de contraseñas
#   - Generación de tokens JWT (access y refresh)
#   - Decodificación y validación de tokens
#   
#   Dependencias:
#   - passlib: Para hashing de contraseñas (bcrypt)
#   - python-jose: Para operaciones con JWT
#   - python-dotenv: Para manejo de variables de entorno

from datetime import datetime,timezone, timedelta
from jose import jwt
from passlib.context import CryptContext
import os
from dotenv import load_dotenv
from fastapi import HTTPException

# =============================================================================
# CONFIGURACIÓN INICIAL
# =============================================================================

# Cargar variables de entorno desde archivo .env
load_dotenv(
    dotenv_path=os.path.join(
        os.path.dirname(__file__), 
        '..', 
        '.env'
    )
)

# Contexto para hashing de contraseñas
pwd_context = CryptContext(
    schemes=["bcrypt"], 
    deprecated="auto"
)

# Constantes de configuración
JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")
JWT_REFRESH_SECRET_KEY = os.getenv("JWT_REFRESH_SECRET_KEY")
ACCESS_TOKEN_EXPIRE_MINUTES = int(
    os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 15)
)
REFRESH_TOKEN_EXPIRE_DAYS = int(
    os.getenv("REFRESH_TOKEN_EXPIRE_DAYS", 30)
)

# Validar que las claves JWT estén presentes y sean cadenas
if not JWT_SECRET_KEY or not isinstance(JWT_SECRET_KEY, str):
    raise RuntimeError("JWT_SECRET_KEY is missing or invalid in environment variables")
if not JWT_REFRESH_SECRET_KEY or not isinstance(JWT_REFRESH_SECRET_KEY, str):
    raise RuntimeError("JWT_REFRESH_SECRET_KEY is missing or invalid in environment variables")

# =============================================================================
# FUNCIONES DE HASH DE CONTRASEÑAS
# =============================================================================

def verify_password(
    plain_password: str, 
    hashed_password: str
) -> bool:
    """
    Verifica si una contraseña en texto plano coincide con su versión hasheada.
    
    Args:
        plain_password (str): Contraseña en texto plano
        hashed_password (str): Contraseña hasheada
        
    Returns:
        bool: True si coinciden, False en caso contrario
    """
    return pwd_context.verify(
        plain_password, 
        hashed_password
    )

# =============================================================================
# FUNCIONES DE GENERACIÓN DE TOKENS
# =============================================================================

def create_access_token(
    data: dict, 
    expires_delta: timedelta = None
) -> str:
    """
    Genera un token JWT de acceso.
    
    Args:
        data (dict): Datos a incluir en el token
        expires_delta (timedelta, optional): Tiempo de expiración personalizado
        
    Returns:
        str: Token JWT firmado
    """
    to_encode = data.copy()
    now = datetime.utcnow()
    expire = now + (
        expires_delta or 
        timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    to_encode.update({
        "exp": expire, 
        "iat": now
    })
    
    return jwt.encode(
        to_encode, 
        JWT_SECRET_KEY, 
        algorithm="HS512"
    )

def create_refresh_token(
    data: dict, 
    expires_delta: timedelta = None
) -> str:
    """
    Genera un token JWT de refresh.
    
    Args:
        data (dict): Datos a incluir en el token
        expires_delta (timedelta, optional): Tiempo de expiración personalizado
        
    Returns:
        str: Token JWT firmado
    """
    to_encode = data.copy()
    now = datetime.utcnow()
    expire = now + (
        expires_delta or 
        timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS)
    )
    
    to_encode.update({
        "exp": expire, 
        "iat": now
    })
    
    return jwt.encode(
        to_encode, 
        JWT_REFRESH_SECRET_KEY, 
        algorithm="HS512"
    )

# =============================================================================
# FUNCIONES DE VALIDACIÓN DE TOKENS
# =============================================================================

def decode_token(
    token: str,
    type: str = "access" # access o refresh
) -> dict:
    """
    Decodifica y valida un token JWT.
    
    Args:
        token (str): Token JWT a validar
        secret_key (str): Clave secreta para verificar la firma
        
    Returns:
        dict: Payload del token si es válido
        
    Raises:
        HTTPException: Si el token está expirado o es inválido
    """
    if type == "access":
        secret_key = JWT_SECRET_KEY
    elif type == "refresh":
        secret_key = JWT_REFRESH_SECRET_KEY
    else:
        raise ValueError("Tipo de token inválido. Debe ser 'access' o 'refresh'.")
    
    try:
        payload = jwt.decode(
            token,
            secret_key,
            algorithms=["HS512"]
        )
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=401, 
            detail="El token ha expirado"
        )
    except jwt.JWTError:
        raise HTTPException(
            status_code=401, 
            detail="Token inválido"
        )





# =============================================================================
# GENERAR TOKES DE ACCESO Y REFRESCO
# =============================================================================


def generate_token(
    user_id,
    app_name,
    usertype,
    session_id,
    
):
    user = {
        "user_id": user_id,
        "app_name": app_name,
        "usertype": usertype,
        "session_id": session_id,
    }

    # Generar tokens
    access_token = create_access_token(user)
    refresh_token = create_refresh_token(user)

    # Calcular expiraciones
    now = datetime.now(timezone.utc)
    access_exp = now + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    refresh_exp = now + timedelta(days=REFRESH_TOKEN_EXPIRE_DAYS)
    
    return {
        "access_token": access_token,
        "access_token_expires_at": access_exp.isoformat(),
        "refresh_token": refresh_token,
        "refresh_token_expires_at": refresh_exp.isoformat(),
    }, now, access_exp