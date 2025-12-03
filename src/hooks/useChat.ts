import { useState, useEffect, useCallback } from 'react';
import { API_CONFIG } from '../config/api';

export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  isTyping: boolean;
  threadId: string;
}


export const useChat = () => {
  // Gerar um ID único para a thread da conversa
  const generateThreadId = () => `thread_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  const [state, setState] = useState<ChatState>({
    messages: [],
    isLoading: true,
    error: null,
    isTyping: false,
    threadId: generateThreadId(),
  });

  // Iniciar conversa com mensagem de boas-vindas
  const initializeConversation = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      // Enviar mensagem inicial para criar a conversa
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CHAT}`, {
        method: 'POST',
        headers: API_CONFIG.HEADERS,
        body: JSON.stringify({
          message: "Olá! Iniciando conversa.", // Mensagem inicial
          thread_id: state.threadId,
        }),
      });

      if (!response.ok) {
        throw new Error(`Erro na API: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();

      // Assumindo que a API retorna uma resposta da IA
      // Ajuste conforme a estrutura real da API
      const botMessage: Message = {
        id: data.id || Date.now().toString(),
        content: data.response || data.message || data.content || 'Olá! Sou sua IA comercial treinada nos dados da sua empresa. Como posso ajudar você hoje?',
        sender: 'bot',
        timestamp: data.timestamp ? new Date(data.timestamp) : new Date(),
      };

      setState(prev => ({
        ...prev,
        messages: [botMessage],
        isLoading: false,
      }));

    } catch (error) {
      console.error('Erro ao inicializar conversa:', error);
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Erro desconhecido',
        // Fallback para mensagem de boas-vindas em caso de erro
        messages: [{
          id: 'error-fallback',
          content: 'Olá! Sou sua IA comercial treinada nos dados da sua empresa. Como posso ajudar você hoje?',
          sender: 'bot',
          timestamp: new Date(),
        }],
      }));
    }
  }, [state.threadId]);

  // Enviar mensagem via POST
  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    // Adicionar mensagem do usuário imediatamente
    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isTyping: true,
    }));

    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CHAT}`, {
        method: 'POST',
        headers: API_CONFIG.HEADERS,
        body: JSON.stringify({
          message: content.trim(),
          thread_id: state.threadId,
        }),
      });

      if (!response.ok) {
        throw new Error(`Erro na API: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();

      // Assumindo que a API retorna a resposta da IA
      // Ajuste conforme a estrutura real da API
      const botMessage: Message = {
        id: data.id || (Date.now() + 1).toString(),
        content: data.response || data.message || data.content || `Resposta da IA para: "${content}"`,
        sender: 'bot',
        timestamp: data.timestamp ? new Date(data.timestamp) : new Date(),
      };

      setState(prev => ({
        ...prev,
        messages: [...prev.messages, botMessage],
        isTyping: false,
      }));

    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      setState(prev => ({
        ...prev,
        isTyping: false,
        error: error instanceof Error ? error.message : 'Erro ao enviar mensagem',
        // Adicionar mensagem de erro na conversa
        messages: [
          ...prev.messages,
          {
            id: (Date.now() + 2).toString(),
            content: 'Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente.',
            sender: 'bot',
            timestamp: new Date(),
          }
        ],
      }));
    }
  }, [state.threadId]);

  // Inicializar conversa quando o hook é montado
  useEffect(() => {
    initializeConversation();
  }, [initializeConversation]);

  return {
    messages: state.messages,
    isLoading: state.isLoading,
    error: state.error,
    isTyping: state.isTyping,
    threadId: state.threadId,
    sendMessage,
    retryConversation: initializeConversation,
  };
};
