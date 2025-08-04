import os
from dotenv import load_dotenv

load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), '..', '..', '.env'))


def connect_to_database():
    import mysql.connector
    from mysql.connector import Error, pooling

    DB_NAME = os.getenv("DB_NAME")
    DB_HOST_NAME = os.getenv("DB_HOST_NAME")
    DB_HOST_PORT = int(os.getenv("DB_HOST_PORT"))
    DB_USER_NAME = os.getenv("DB_USER_NAME")
    DB_PASSWORD = os.getenv("DB_PASSWORD")

    try:
        # Conexión sin base de datos para crearla si no existe
        connection = mysql.connector.connect(
            host=DB_HOST_NAME,
            port=DB_HOST_PORT,
            user=DB_USER_NAME,
            password=DB_PASSWORD
        )
        cursor = connection.cursor()
        cursor.execute(f"CREATE DATABASE IF NOT EXISTS {DB_NAME};")
        cursor.close()
        connection.close()

        # Configuración del pool de conexiones
        db_config = {
            'host': DB_HOST_NAME,
            'database': DB_NAME,
            'user': DB_USER_NAME,
            'password': DB_PASSWORD,
            'port': DB_HOST_PORT,
            'pool_name': 'mypool',
            'pool_size': 20,
            'pool_reset_session': True
        }

        # Crear el pool de conexiones (se hace una sola vez)
        connection_pool = pooling.MySQLConnectionPool(**db_config)

        # Verificar si hay tablas, si no ejecutar el SQL de creación
        db = connection_pool.get_connection()
        cursor = db.cursor()
        cursor.execute("SHOW TABLES;")
        tables = cursor.fetchall()
        if not tables:
            sql_path = os.path.join(os.path.dirname(__file__), 'create_db.sql')
            with open(sql_path, 'r', encoding='utf-8') as f:
                sql = f.read()
            for statement in sql.split(';'):
                if statement.strip():
                    cursor.execute(statement)
            
            # Insertar datos de prueba
            sql_insert_path = os.path.join(os.path.dirname(__file__), 'test_data.sql')
            with open(sql_insert_path, 'r', encoding='utf-8') as f:
                sql_insert = f.read()

            for statement in sql_insert.split(';'):
                if statement.strip():
                    cursor.execute(statement)

            db.commit()
        cursor.close()
        db.close()

        print(f"Connection pool created for MySQL database '{DB_NAME}'")
        return connection_pool

    except Error as e:
        print(f"Error while connecting to MySQL: {e}")
        raise