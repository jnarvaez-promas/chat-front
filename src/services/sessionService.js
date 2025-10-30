// Servicio para manejar la sesión de chat con localStorage
class SessionService {
  constructor() {
    this.sessionKey = 'chat-session';
    this.messagesKey = 'chat-messages';
  }

  /**
   * Genera un ID único para el usuario
   * @returns {string} ID único del usuario
   */
  generateUserId() {
    return `USER-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Obtiene o crea una sesión de usuario
   * @returns {string} ID del usuario
   */
  getUserSession() {
    let userId = localStorage.getItem(this.sessionKey);
    
    if (!userId) {
      userId = this.generateUserId();
      localStorage.setItem(this.sessionKey, userId);
    }
    
    return userId;
  }

  /**
   * Guarda los mensajes en localStorage
   * @param {Array} messages - Array de mensajes
   */
  saveMessages(messages) {
    localStorage.setItem(this.messagesKey, JSON.stringify(messages));
  }

  /**
   * Obtiene los mensajes guardados del localStorage
   * @returns {Array} Array de mensajes
   */
  getMessages() {
    const messages = localStorage.getItem(this.messagesKey);
    return messages ? JSON.parse(messages) : [];
  }

  /**
   * Limpia la sesión y los mensajes
   */
  clearSession() {
    localStorage.removeItem(this.sessionKey);
    localStorage.removeItem(this.messagesKey);
  }

  /**
   * Añade un mensaje a la lista y lo guarda
   * @param {Object} message - Mensaje a añadir
   */
  addMessage(message) {
    const messages = this.getMessages();
    const messageWithTimestamp = {
      ...message,
      timestamp: new Date().toISOString(),
    };
    messages.push(messageWithTimestamp);
    this.saveMessages(messages);
    return messageWithTimestamp;
  }
}

export default new SessionService();