This is a Vue 3 chat application that communicates with a bot API using HTTP requests. The application features:

- Vue 3 with Composition API
- Chat interface for bot conversations
- Session management using localStorage
- Persistent conversation history
- Responsive design

The bot API endpoint is at http://localhost:3000/agent/chat and expects:
- POST requests with JSON payload
- userId and message fields
- Returns bot responses

Key components:
- Chat interface with message history
- User input for sending messages
- Session storage for conversation persistence
- API service for bot communication