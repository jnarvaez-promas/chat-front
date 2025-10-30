// API Service para comunicación con el bot
import configService from './configService.js';

class BotService {
  constructor() {
    // Obtener la URL desde el servicio de configuración
    this.apiUrl = configService.getBotApiUrl();
  }

  /**
   * Envía un mensaje al bot y obtiene la respuesta
   * @param {string} userId - ID del usuario
   * @param {string} message - Mensaje a enviar
   * @returns {Promise<Object>} Respuesta del bot
   */
  async sendMessage(userId, message) {
    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error al enviar mensaje al bot:', error);
      throw error;
    }
  }
}

export default new BotService();