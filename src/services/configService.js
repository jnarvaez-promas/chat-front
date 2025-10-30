// Servicio de configuración para manejar variables de entorno
class ConfigService {
  constructor() {
    // Configuración del Bot API
    this.botApi = {
      baseUrl: import.meta.env.VITE_BOT_API_BASE_URL || 'http://localhost:3000',
      endpoint: import.meta.env.VITE_BOT_API_ENDPOINT || '/agent/chat',
      get fullUrl() {
        return `${this.baseUrl}${this.endpoint}`;
      }
    };

    // Configuración del desarrollo
    this.dev = {
      port: import.meta.env.VITE_DEV_PORT || 5173
    };

    // Validar configuración crítica
    this.validateConfig();
  }

  /**
   * Valida que las configuraciones críticas estén presentes
   */
  validateConfig() {
    if (!this.botApi.baseUrl) {
      console.warn('⚠️ VITE_BOT_API_BASE_URL no está configurado. Usando valor por defecto.');
    }
    
    if (!this.botApi.endpoint) {
      console.warn('⚠️ VITE_BOT_API_ENDPOINT no está configurado. Usando valor por defecto.');
    }

    console.log('🔧 Configuración cargada:', {
      botApiUrl: this.botApi.fullUrl,
      devPort: this.dev.port
    });
  }

  /**
   * Obtiene la URL completa del bot API
   * @returns {string} URL completa del bot API
   */
  getBotApiUrl() {
    return this.botApi.fullUrl;
  }

  /**
   * Obtiene la configuración del bot API
   * @returns {Object} Configuración del bot API
   */
  getBotApiConfig() {
    return { ...this.botApi };
  }

  /**
   * Verifica si estamos en modo desarrollo
   * @returns {boolean} True si estamos en desarrollo
   */
  isDevelopment() {
    return import.meta.env.DEV;
  }

  /**
   * Verifica si estamos en modo producción
   * @returns {boolean} True si estamos en producción
   */
  isProduction() {
    return import.meta.env.PROD;
  }
}

export default new ConfigService();