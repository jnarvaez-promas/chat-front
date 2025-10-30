<template>
  <div class="chat-container">
    <div class="chat-header">
      <h2>Chat con Bot</h2>
      <div class="user-info">
        <span>Usuario: {{ userId }}</span>
        <button @click="clearChat" class="clear-btn">Limpiar Chat</button>
      </div>
    </div>
    
    <div class="chat-messages" ref="messagesContainer">
      <div v-if="messages.length === 0" class="empty-state">
        <p>¡Hola! Soy tu bot asistente. ¿En qué puedo ayudarte?</p>
      </div>
      
      <div 
        v-for="message in messages" 
        :key="message.timestamp"
        :class="['message', message.sender]"
      >
        <div class="message-content">
          <p>{{ message.text }}</p>
          <span class="message-time">{{ formatTime(message.timestamp) }}</span>
        </div>
      </div>
      
      <div v-if="isLoading" class="message bot">
        <div class="message-content">
          <div class="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </div>
    
    <ChatInput 
      @send-message="handleSendMessage"
      :disabled="isLoading"
    />
  </div>
</template>

<script>
import { ref, onMounted, nextTick } from 'vue'
import ChatInput from './ChatInput.vue'
import botService from '../services/botService.js'
import sessionService from '../services/sessionService.js'

export default {
  name: 'ChatContainer',
  components: {
    ChatInput
  },
  setup() {
    const messages = ref([])
    const isLoading = ref(false)
    const userId = ref('')
    const messagesContainer = ref(null)

    // Inicializar la sesión y cargar mensajes
    onMounted(() => {
      userId.value = sessionService.getUserSession()
      messages.value = sessionService.getMessages()
      scrollToBottom()
    })

    // Scroll automático al final de los mensajes
    const scrollToBottom = async () => {
      await nextTick()
      if (messagesContainer.value) {
        messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
      }
    }

    // Manejar envío de mensaje
    const handleSendMessage = async (messageText) => {
      if (!messageText.trim()) return

      // Añadir mensaje del usuario
      const userMessage = {
        text: messageText,
        sender: 'user'
      }
      
      const savedUserMessage = sessionService.addMessage(userMessage)
      messages.value.push(savedUserMessage)
      
      await scrollToBottom()

      // Mostrar indicador de carga
      isLoading.value = true

      try {
        // Enviar mensaje al bot
        const botResponse = await botService.sendMessage(userId.value, messageText)
        
        // Añadir respuesta del bot
        const botMessage = {
          text: botResponse.message || botResponse.response || 'Lo siento, no pude procesar tu mensaje.',
          sender: 'bot'
        }
        
        const savedBotMessage = sessionService.addMessage(botMessage)
        messages.value.push(savedBotMessage)
        
      } catch (error) {
        console.error('Error al enviar mensaje:', error)
        
        // Añadir mensaje de error
        const errorMessage = {
          text: 'Lo siento, hubo un error al conectar con el bot. Por favor, intenta de nuevo.',
          sender: 'bot'
        }
        
        const savedErrorMessage = sessionService.addMessage(errorMessage)
        messages.value.push(savedErrorMessage)
      } finally {
        isLoading.value = false
        await scrollToBottom()
      }
    }

    // Limpiar chat
    const clearChat = () => {
      if (confirm('¿Estás seguro de que quieres limpiar el chat?')) {
        sessionService.clearSession()
        messages.value = []
        userId.value = sessionService.getUserSession()
      }
    }

    // Formatear tiempo
    const formatTime = (timestamp) => {
      const date = new Date(timestamp)
      return date.toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    }

    return {
      messages,
      isLoading,
      userId,
      messagesContainer,
      handleSendMessage,
      clearChat,
      formatTime
    }
  }
}
</script>

<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-width: 800px;
  margin: 0 auto;
  background: #f5f5f5;
}

.chat-header {
  background: #2c3e50;
  color: white;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chat-header h2 {
  margin: 0;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.9rem;
}

.clear-btn {
  background: #e74c3c;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.8rem;
}

.clear-btn:hover {
  background: #c0392b;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.empty-state {
  text-align: center;
  color: #7f8c8d;
  font-style: italic;
  margin-top: 2rem;
}

.message {
  display: flex;
  max-width: 70%;
}

.message.user {
  align-self: flex-end;
}

.message.bot {
  align-self: flex-start;
}

.message-content {
  background: white;
  padding: 0.75rem 1rem;
  border-radius: 1rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  position: relative;
}

.message.user .message-content {
  background: #3498db;
  color: white;
}

.message.bot .message-content {
  background: white;
  color: #2c3e50;
}

.message-content p {
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
}

.message-time {
  font-size: 0.7rem;
  opacity: 0.7;
}

/* Indicador de escritura */
.typing-indicator {
  display: flex;
  gap: 4px;
  padding: 0.5rem 0;
}

.typing-indicator span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #bdc3c7;
  animation: typing 1.4s infinite ease-in-out;
}

.typing-indicator span:nth-child(1) {
  animation-delay: 0.2s;
}

.typing-indicator span:nth-child(2) {
  animation-delay: 0.4s;
}

.typing-indicator span:nth-child(3) {
  animation-delay: 0.6s;
}

@keyframes typing {
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.5;
  }
  30% {
    transform: translateY(-10px);
    opacity: 1;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .chat-container {
    height: 100vh;
  }
  
  .message {
    max-width: 85%;
  }
  
  .user-info {
    flex-direction: column;
    gap: 0.5rem;
    font-size: 0.8rem;
  }
}
</style>