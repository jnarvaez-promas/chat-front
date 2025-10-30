<template>
  <div class="chat-input-container">
    <form @submit.prevent="sendMessage" class="chat-form">
      <div class="input-group">
        <input
          ref="messageInput"
          v-model="message"
          type="text"
          placeholder="Escribe tu mensaje aquí..."
          :disabled="disabled"
          @keyup.enter="sendMessage"
          class="message-input"
        />
        <button 
          type="submit" 
          :disabled="disabled || !message.trim()"
          class="send-button"
        >
          <svg 
            v-if="!disabled" 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            stroke-width="2"
          >
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22,2 15,22 11,13 2,9"></polygon>
          </svg>
          <div v-else class="loading-spinner"></div>
        </button>
      </div>
    </form>
  </div>
</template>

<script>
import { ref, nextTick, watch, onMounted } from 'vue'

export default {
  name: 'ChatInput',
  props: {
    disabled: {
      type: Boolean,
      default: false
    }
  },
  emits: ['send-message'],
  setup(props, { emit }) {
    const message = ref('')
    const messageInput = ref(null)

    // Función para enfocar el input
    const focusInput = async () => {
      await nextTick()
      // Pequeño retraso para asegurar que el DOM esté completamente actualizado
      setTimeout(() => {
        messageInput.value?.focus()
      }, 50)
    }

    const sendMessage = async () => {
      if (!message.value.trim() || props.disabled) return

      const messageText = message.value.trim()
      message.value = ''
      
      emit('send-message', messageText)
      
      // Enfocar el input después de enviar
      await focusInput()
    }

    // Observar cambios en la prop disabled
    watch(() => props.disabled, (newValue, oldValue) => {
      // Cuando se habilita el input (pasa de disabled a enabled)
      // automáticamente enfoca el campo para mejorar la UX
      if (oldValue === true && newValue === false) {
        focusInput()
      }
    })

    // Enfocar el input al montar el componente
    onMounted(() => {
      focusInput()
    })

    return {
      message,
      messageInput,
      sendMessage
    }
  }
}
</script>

<style scoped>
.chat-input-container {
  background: white;
  border-top: 1px solid #e1e8ed;
  padding: 1rem;
}

.chat-form {
  max-width: 100%;
}

.input-group {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.message-input {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 2px solid #e1e8ed;
  border-radius: 25px;
  font-size: 1rem;
  outline: none;
  transition: all 0.2s ease;
}

.message-input:focus {
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.message-input:disabled {
  background-color: #f8f9fa;
  color: #6c757d;
  cursor: not-allowed;
  border-color: #dee2e6;
  box-shadow: none;
}

.send-button {
  background: #3498db;
  color: white;
  border: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.send-button:hover:not(:disabled) {
  background: #2980b9;
  transform: scale(1.05);
}

.send-button:disabled {
  background: #bdc3c7;
  cursor: not-allowed;
  transform: none;
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid #ffffff;
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Responsive */
@media (max-width: 768px) {
  .chat-input-container {
    padding: 0.75rem;
  }
  
  .message-input {
    padding: 0.6rem 0.8rem;
    font-size: 0.9rem;
  }
  
  .send-button {
    width: 45px;
    height: 45px;
  }
}
</style>