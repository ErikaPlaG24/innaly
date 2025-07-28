# 🔑 Usuarios de Prueba - Sistema Innaly

## 👨‍💼 Usuarios Staff (Admin/Reception)

### Admin
- **Email**: alice@innaly.com
- **Username**: alice
- **Password**: pass1
- **Rol**: Admin
- **Redirige a**: /admin/dashboard

### Reception
- **Email**: bob@innaly.com  
- **Username**: bob
- **Password**: pass2
- **Rol**: Receptionist
- **Redirige a**: /admin/dashboard

### Manager
- **Email**: carol@innaly.com
- **Username**: carol  
- **Password**: pass3
- **Rol**: Manager
- **Redirige a**: /admin/dashboard

## 🏨 Huéspedes (Guests)

### Guest 1
- **Email**: david@guest.com
- **Password**: guestpass
- **Redirige a**: / (home)

### Guest 2  
- **Email**: eva@guest.com
- **Password**: guestpass
- **Redirige a**: / (home)

### Guest de Prueba
- **Email**: test@guest.com
- **Password**: testpass
- **Redirige a**: / (home)

## 📝 Instrucciones

1. **Para Staff**: Usa email o username + password
2. **Para Guests**: Usa solo email + password
3. **Ejecuta el script**: `update_guests_password.sql` antes de probar guests
4. **El sistema detecta automáticamente** el tipo de usuario y redirige correctamente

## 🔧 Comandos SQL para actualizar DB

```sql
-- Ejecutar en MySQL para agregar passwords a guests
SOURCE c:/Users/alexs/Documents/innaly/api/database/update_guests_password.sql;
```
