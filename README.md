# 📦 API de Inventario

API RESTful desarrollada con Node.js y Express para la gestión de inventario de equipos. Sistema completo con autenticación JWT, control de roles y gestión de equipos tecnológicos.

## 🚀 Características

- ✅ **Autenticación y Autorización**: Sistema de login con JWT y control de roles (Administrador/Docente)
- 👥 **Gestión de Usuarios**: CRUD completo de usuarios con roles diferenciados
- 📋 **Gestión de Inventario**: Control total de equipos con información detallada
- 🏷️ **Catálogos**: Gestión de marcas, tipos de equipo y estados
- 🔒 **Seguridad**: Encriptación de contraseñas con bcrypt y validación de datos
- 🗄️ **Base de Datos**: MongoDB con Mongoose para modelado de datos

## 📋 Requisitos Previos

- **Node.js** v14 o superior
- **MongoDB** v4.4 o superior
- **npm** o **yarn**

## 🛠️ Instalación

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd inventario-api
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/inventario
JWT_SECRET=tu_clave_secreta_super_segura
```

4. **Iniciar el servidor**

**Modo desarrollo** (con nodemon):
```bash
npm run dev
```

**Modo producción**:
```bash
npm start
```

El servidor estará corriendo en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
inventario-api/
├── config/
│   └── database.js          # Configuración de MongoDB
├── helpers/
│   └── generarJWT.js        # Helper para generar tokens JWT
├── middlewares/
│   ├── validar-jwt.js       # Middleware de validación de token
│   └── validar-rol.js       # Middleware de validación de roles
├── models/
│   ├── User.js              # Modelo de Usuario
│   ├── Inventory.js         # Modelo de Inventario
│   ├── Brand.js             # Modelo de Marca
│   ├── EquipmentType.js     # Modelo de Tipo de Equipo
│   └── EquipmentState.js    # Modelo de Estado de Equipo
├── routes/
│   ├── auth.js              # Rutas de autenticación
│   ├── user.js              # Rutas de usuarios
│   ├── inventory.js         # Rutas de inventario
│   ├── brand.js             # Rutas de marcas
│   ├── equipmentType.js     # Rutas de tipos de equipo
│   └── equipmentState.js    # Rutas de estados de equipo
├── .env                     # Variables de entorno (no incluir en git)
├── .gitignore              # Archivos ignorados por git
├── package.json            # Dependencias del proyecto
└── server.js               # Punto de entrada de la aplicación
```

## 🔌 API Endpoints

### 🔐 Autenticación

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| POST | `/api/v1/auth/login` | Iniciar sesión | No |

**Ejemplo de Login:**
```json
POST /api/v1/auth/login
{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Respuesta:**
```json
{
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Admin User",
    "role": "Administrador",
    "email": "admin@example.com"
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 👥 Usuarios

| Método | Endpoint | Descripción | Rol Requerido |
|--------|----------|-------------|---------------|
| GET | `/api/v1/users` | Listar todos los usuarios | Administrador |
| GET | `/api/v1/users/:id` | Obtener usuario por ID | Administrador |
| POST | `/api/v1/users` | Crear nuevo usuario | Administrador |
| PUT | `/api/v1/users/:id` | Actualizar usuario | Administrador |
| DELETE | `/api/v1/users/:id` | Eliminar usuario | Administrador |

### 📦 Inventario

| Método | Endpoint | Descripción | Rol Requerido |
|--------|----------|-------------|---------------|
| GET | `/api/v1/inventory` | Listar todos los equipos | Autenticado |
| GET | `/api/v1/inventory/:id` | Obtener equipo por ID | Autenticado |
| POST | `/api/v1/inventory` | Crear nuevo equipo | Administrador |
| PUT | `/api/v1/inventory/:id` | Actualizar equipo | Administrador |
| DELETE | `/api/v1/inventory/:id` | Eliminar equipo | Administrador |

### 🏷️ Marcas

| Método | Endpoint | Descripción | Rol Requerido |
|--------|----------|-------------|---------------|
| GET | `/api/v1/brands` | Listar todas las marcas | Autenticado |
| GET | `/api/v1/brands/:id` | Obtener marca por ID | Autenticado |
| POST | `/api/v1/brands` | Crear nueva marca | Administrador |
| PUT | `/api/v1/brands/:id` | Actualizar marca | Administrador |
| DELETE | `/api/v1/brands/:id` | Eliminar marca | Administrador |

### 🔧 Tipos de Equipo

| Método | Endpoint | Descripción | Rol Requerido |
|--------|----------|-------------|---------------|
| GET | `/api/v1/equipment-types` | Listar todos los tipos | Autenticado |
| GET | `/api/v1/equipment-types/:id` | Obtener tipo por ID | Autenticado |
| POST | `/api/v1/equipment-types` | Crear nuevo tipo | Administrador |
| PUT | `/api/v1/equipment-types/:id` | Actualizar tipo | Administrador |
| DELETE | `/api/v1/equipment-types/:id` | Eliminar tipo | Administrador |

### 📊 Estados de Equipo

| Método | Endpoint | Descripción | Rol Requerido |
|--------|----------|-------------|---------------|
| GET | `/api/v1/equipment-states` | Listar todos los estados | Autenticado |
| GET | `/api/v1/equipment-states/:id` | Obtener estado por ID | Autenticado |
| POST | `/api/v1/equipment-states` | Crear nuevo estado | Administrador |
| PUT | `/api/v1/equipment-states/:id` | Actualizar estado | Administrador |
| DELETE | `/api/v1/equipment-states/:id` | Eliminar estado | Administrador |

## 🔑 Autenticación

La API utiliza **JWT (JSON Web Tokens)** para la autenticación. Para acceder a los endpoints protegidos:

1. Obtén un token mediante el endpoint `/api/v1/auth/login`
2. Incluye el token en el header de tus peticiones:

```
Authorization: Bearer <tu_token_jwt>
```

**Ejemplo con cURL:**
```bash
curl -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
     http://localhost:3000/api/v1/inventory
```

## 👤 Roles de Usuario

- **Administrador**: Acceso completo a todas las operaciones (CRUD)
- **Docente**: Acceso de solo lectura (GET) a inventario y catálogos

## 📊 Modelos de Datos

### Usuario
```javascript
{
  name: String,
  email: String (único),
  password: String (encriptado),
  state: String (Active/Inactive),
  role: String (Administrador/Docente),
  createdAt: Date,
  updatedAt: Date
}
```

### Inventario
```javascript
{
  serial: String (único),
  model: String (único),
  description: String,
  color: String,
  purchaseDate: Date,
  price: Number,
  photo: String (URL),
  user: ObjectId (ref: User),
  brand: ObjectId (ref: Brand),
  equipmentState: ObjectId (ref: EquipmentState),
  equipmentType: ObjectId (ref: EquipmentType),
  createdAt: Date,
  updatedAt: Date
}
```

## 🛡️ Seguridad

- **Encriptación de contraseñas**: Uso de bcryptjs con salt rounds
- **Validación de datos**: Express-validator para validar entradas
- **Tokens JWT**: Autenticación stateless y segura
- **Control de acceso**: Middleware de validación de roles

## 🧪 Testing

```bash
npm test
```

## 📦 Dependencias Principales

- **express** (^5.2.1): Framework web
- **mongoose** (^9.0.0): ODM para MongoDB
- **jsonwebtoken** (^9.0.2): Generación y validación de JWT
- **bcryptjs** (^3.0.3): Encriptación de contraseñas
- **express-validator** (^7.3.1): Validación de datos
- **dotenv** (^17.2.3): Gestión de variables de entorno

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

ISC

## 👨‍💻 Autor

Emanuel-117

---

**Nota**: Recuerda nunca compartir tu archivo `.env` ni subirlo a repositorios públicos. Mantén tus credenciales seguras.
