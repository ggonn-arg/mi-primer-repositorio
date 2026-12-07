
# Sistema de Gestión de Cafetería

## Descripción

Sistema de gestión de cafetería desarrollado como proyecto
académico de la Tecnicatura en Desarrollo de Software.

El sistema cuenta con un backend, una aplicación web y
una aplicación móvil que comparten una misma base de datos.

## Estructura del proyecto

- backend: servidor, API REST y acceso a MongoDB.
- frontend: aplicación web.
- mobile: aplicación móvil.

## Tecnologías utilizadas

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- Bcrypt
- API REST

### Frontend web

- React
- Vite
- React Router DOM
- React Toastify
- SweetAlert2
- CSS

### Aplicación móvil

- React Native
- Expo
- Expo Constants
- JavaScript

## Funcionalidades

### Administrador

- Inicio y cierre de sesión.
- Gestión de usuarios.
- Gestión de productos.
- Control de disponibilidad y precios.

### Empleado

- Consulta de productos.
- Creación y consulta de pedidos.
- Actualización de estados.
- Cancelación de pedidos.
- Consulta de mesas.
- Registro de cobros.

### Cliente

- Consulta de la carta.
- Carrito de productos.
- Creación de pedidos.

## Arquitectura

El frontend web y la aplicación móvil se comunican
con el backend mediante peticiones HTTP a una API REST.

El backend procesa las solicitudes, verifica la
autenticación y los permisos de los usuarios y
administra la información almacenada en MongoDB.

## Requisitos

- Node.js y npm.
- MongoDB Server instalado y ejecutándose.
- Git.
- Expo Go compatible con la versión de Expo del proyecto.
- Computadora y celular conectados a la misma red local.

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/ggonn-arg/mi-primer-repositorio.git
cd mi-primer-repositorio
```

### 2. Backend

Desde la raíz del repositorio:

```bash
cd backend
npm ci
npm run seed
npm run dev
```

El comando seed crea usuarios y productos de demostración
sin eliminar ni duplicar los registros existentes.

La configuración de MongoDB se encuentra en:

backend/config.js

Base de datos utilizada:

mongodb://localhost:27017/primeraBDD

El backend estará disponible en:

http://localhost:3000

### 3. Frontend web

Abrir una nueva terminal desde la raíz del repositorio:

```bash
cd frontend
npm ci
npm run dev
```

Acceder desde el navegador:

http://localhost:5173

### 4. Aplicación móvil

Abrir una nueva terminal desde la raíz del repositorio:

```bash
cd mobile
npm ci
npx expo start
```

Abrir Expo Go en el celular y escanear el código QR.

La aplicación utiliza Expo Constants para detectar
automáticamente la dirección IP del servidor de Expo
cuando se ejecuta en modo LAN.

Si la conexión automática falla, revisar la dirección
del backend en mobile/src/services/api.js.

La computadora y el celular deben estar conectados
a la misma red local.

## Usuarios de demostración

Al ejecutar npm run seed en una base de datos vacía,
se crean las siguientes cuentas:

| Usuario | Contraseña | Rol |
|---------|------------|-----|
| admin | 12345 | Administrador |
| mozo1 | 12345 | Empleado |
| cliente1 | 12345 | Cliente |

Los usuarios existentes conservan sus contraseñas.

Estas credenciales son exclusivamente para pruebas
académicas en un entorno local.

## Productos de demostración

- Café Doble.
- Café con leche.
- Tostado.
- Medialuna.

## Seguridad

El sistema utiliza tokens de autorización y
middlewares para controlar el acceso a los recursos
según el rol de cada usuario.

Las contraseñas se almacenan mediante hashing con bcrypt.

Las dependencias, archivos temporales y archivos de
entorno privados están excluidos mediante .gitignore.

## Autor

Gonzalo Morales

Tecnicatura en Desarrollo de Software

2026
