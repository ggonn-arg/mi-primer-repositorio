
# Sistema de Gestión de Cafetería

## Descripción

Sistema de gestión de cafetería desarrollado como proyecto
académico de la Tecnicatura en Desarrollo de Software.

El sistema cuenta con un backend, una aplicación web y
una aplicación móvil que comparten una misma base de datos.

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

## Instalación y ejecución

### Requisitos

- Node.js y npm.
- MongoDB.
- Git.
- Expo Go para probar la aplicación móvil.

### Clonar el repositorio

```bash
git clone https://github.com/ggonn-arg/mi-primer-repositorio.git
cd mi-primer-repositorio
```

### Backend

Instalar las dependencias:

```bash
npm install
```

Crear un archivo config.js en la raíz del proyecto:

```javascript
export default {
    port: 3000,
    dbConnection: "mongodb://127.0.0.1:27017/cafeteria"
};
```

La dirección de MongoDB es un ejemplo de configuración local.

Iniciar MongoDB y ejecutar:

```bash
npm run dev
```

El backend estará disponible en:

http://localhost:3000

La base de datos debe contar con usuarios registrados
para poder iniciar sesión.

### Frontend web

Abrir una nueva terminal y ejecutar:

```bash
cd frontend
npm install
npm run dev
```

Acceder desde el navegador:

http://localhost:5173

### Aplicación móvil

Abrir una nueva terminal y ejecutar:

```bash
cd mobile
npm install
```

Modificar la dirección IP del backend en:

mobile/src/services/api.js

Utilizar la dirección IPv4 local de la computadora
donde se ejecuta el backend.

Iniciar Expo:

```bash
npx expo start
```

Escanear el código QR utilizando Expo Go.

El celular y la computadora deben estar conectados
a la misma red local.

## Seguridad

El sistema utiliza tokens de autorización y
middlewares para controlar el acceso a los recursos
según el rol de cada usuario.

Las contraseñas se almacenan mediante hashing con bcrypt.

Los archivos de configuración privada y las
dependencias están excluidos mediante .gitignore.

## Autor

Gonzalo Morales

Tecnicatura en Desarrollo de Software

2026
