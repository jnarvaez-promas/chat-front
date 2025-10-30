# Chat Bot Frontend - Vue 3

Una aplicación de chat frontend desarrollada con Vue 3 que se conecta con un bot API para mantener conversaciones interactivas.

## 🎉 ¡Aplicación Lista y Funcionando!

El servidor de desarrollo está ejecutándose en: **http://localhost:5173**

## Características

- 🚀 **Vue 3** con Composition API
- 💬 **Interfaz de chat** intuitiva y responsiva
- 💾 **Gestión de sesión** con localStorage para persistencia
- 🔄 **Historial de conversación** que se mantiene entre sesiones
- 📱 **Diseño responsivo** para móviles y escritorio
- ⚡ **Indicadores de carga** y estados de escritura
- 🎨 **Interfaz moderna** con CSS personalizado

## API del Bot

La aplicación se conecta a un bot API que debe estar ejecutándose en `http://localhost:3000/agent/chat`.

### Formato de la API

**Endpoint:** `POST http://localhost:3000/agent/chat`

**Request:**
```json
{
  "userId": "USER-1234567890-abc123",
  "message": "Hola, ¿cómo estás?"
}
```

**Response:**
```json
{
  "message": "¡Hola! Estoy muy bien, gracias por preguntar. ¿En qué puedo ayudarte hoy?"
}
```

## Instalación y Configuración

### Prerrequisitos

- Node.js 20.10+ (compatible con Vite 5.x)
- npm o yarn

### Configuración del archivo .env

1. Copia el archivo de ejemplo:
   ```bash
   cp .env.example .env
   ```

2. Edita el archivo `.env` con tu configuración:
   ```env
   # Configuración del Bot API
   VITE_BOT_API_BASE_URL=http://localhost:3000
   VITE_BOT_API_ENDPOINT=/agent/chat
   
   # Puerto del servidor de desarrollo (opcional)
   VITE_DEV_PORT=5173
   ```

### Variables de Entorno Disponibles

- `VITE_BOT_API_BASE_URL`: URL base de tu bot API (default: `http://localhost:3000`)
- `VITE_BOT_API_ENDPOINT`: Endpoint del chat del bot (default: `/agent/chat`)
- `VITE_DEV_PORT`: Puerto para el servidor de desarrollo (default: `5173`)

### Instalación

1. Clona o descarga el proyecto
2. Configura el archivo `.env` (ver arriba)
3. Instala las dependencias:
   ```bash
   npm install
   ```

4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

5. Abre tu navegador en `http://localhost:5173`

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Vista previa de la aplicación construida

## Estructura del Proyecto

```
/
├── .env                     # Variables de entorno (no incluir en git)
├── .env.example            # Ejemplo de configuración
├── src/
│   ├── components/
│   │   ├── ChatContainer.vue    # Componente principal del chat
│   │   └── ChatInput.vue        # Componente de entrada de mensajes
│   ├── services/
│   │   ├── botService.js        # Servicio para comunicación con el bot API
│   │   ├── sessionService.js    # Servicio para gestión de sesión y localStorage
│   │   └── configService.js     # Servicio para manejo de configuración y .env
│   ├── App.vue                  # Componente raíz
│   ├── main.js                  # Punto de entrada de la aplicación
│   └── style.css               # Estilos globales
└── package.json                # Dependencias y scripts
```

## Funcionalidades

### Gestión de Sesión

- **ID único de usuario**: Se genera automáticamente y se almacena en localStorage
- **Persistencia**: Las conversaciones se mantienen aunque se cierre la ventana
- **Limpieza de sesión**: Botón para limpiar el historial y generar nueva sesión

### Interfaz de Chat

- **Mensajes del usuario**: Aparecen alineados a la derecha en azul
- **Mensajes del bot**: Aparecen alineados a la izquierda en blanco
- **Indicador de escritura**: Animación mientras el bot procesa la respuesta
- **Timestamps**: Cada mensaje muestra la hora de envío
- **Scroll automático**: Se desplaza automáticamente a los mensajes más recientes

### Manejo de Errores

- **Conexión fallida**: Muestra mensaje de error si no puede conectar con el bot
- **Validación de entrada**: No permite enviar mensajes vacíos
- **Estados de carga**: Deshabilita la entrada mientras procesa

## Personalización

### Cambiar la Configuración del Bot

Modifica el archivo `.env` para cambiar la URL y endpoint del bot:

```env
# Para un servidor remoto
VITE_BOT_API_BASE_URL=https://mi-bot-api.com
VITE_BOT_API_ENDPOINT=/api/v1/chat

# Para desarrollo local con puerto diferente
VITE_BOT_API_BASE_URL=http://localhost:8080
VITE_BOT_API_ENDPOINT=/chat
```

### Configuración Avanzada

También puedes modificar `src/services/configService.js` para añadir nuevas configuraciones:

```javascript
// Añadir nuevas configuraciones
this.features = {
  enableTypingIndicator: import.meta.env.VITE_ENABLE_TYPING || true,
  maxMessageLength: import.meta.env.VITE_MAX_MESSAGE_LENGTH || 1000
};
```

### Personalizar Estilos

Los estilos principales están en:
- `src/style.css` - Variables CSS y estilos globales
- `src/components/ChatContainer.vue` - Estilos del chat
- `src/components/ChatInput.vue` - Estilos del input

### Modificar Formato de Respuesta del Bot

Si tu bot devuelve un formato diferente, edita `src/components/ChatContainer.vue` en la función `handleSendMessage`:

```javascript
const botMessage = {
  text: botResponse.message || botResponse.response || 'Respuesta por defecto',
  sender: 'bot'
}
```

## Consideraciones

### Versión de Node.js

Este proyecto requiere Node.js 20.19+ o 22.12+ debido a Vite 7. Si tienes una versión anterior, actualiza Node.js o usa una versión anterior de Vite.

### CORS

Asegúrate de que tu bot API tenga configurado CORS para permitir requests desde `http://localhost:5173` durante el desarrollo.

### Producción

Para desplegar en producción:

1. Construye la aplicación:
   ```bash
   npm run build
   ```

2. Los archivos estáticos se generarán en la carpeta `dist/`
3. Sirve estos archivos con cualquier servidor web estático

## Soporte

Si encuentras algún problema o tienes sugerencias de mejora, por favor crea un issue en el repositorio del proyecto.
# chat-front
