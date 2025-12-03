/**
 * API Configuration
 *
 * Para configurar as variáveis de ambiente, crie um arquivo .env na raiz do projeto:
 *
 * VITE_API_BASE_URL=http://localhost:3000
 * VITE_CHAT_API_ENDPOINT=/api/v1/travel/chat
 * VITE_API_KEY=your_api_key_here (se necessário)
 */

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://uniquely-feasible-goose.ngrok-free.app',
  ENDPOINTS: {
    CHAT: import.meta.env.VITE_CHAT_API_ENDPOINT || '/api/v1/travel/chat',
    HEALTH: '/health',
  },
  HEADERS: {
    'Content-Type': 'application/json',
    // Adicionar headers de autenticação se necessário
    // 'Authorization': `Bearer ${import.meta.env.VITE_API_KEY}`,
  },
} as const;
