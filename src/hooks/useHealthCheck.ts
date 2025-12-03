import { useState, useEffect, useCallback } from 'react';
import { API_CONFIG } from '../config/api';

interface HealthStatus {
  isOnline: boolean;
  lastChecked: Date | null;
  isChecking: boolean;
}

export const useHealthCheck = (intervalMs: number = 30000) => {
  const [health, setHealth] = useState<HealthStatus>({
    isOnline: false,
    lastChecked: null,
    isChecking: true,
  });

  const checkHealth = useCallback(async () => {
    try {
      setHealth(prev => ({ ...prev, isChecking: true }));

      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.HEALTH}`, {
        method: 'GET',
        headers: API_CONFIG.HEADERS,
        // Timeout de 5 segundos
        signal: AbortSignal.timeout(5000),
      });

      const isOnline = response.ok;
      const lastChecked = new Date();

      setHealth(prev => ({
        ...prev,
        isOnline,
        lastChecked,
        isChecking: false,
      }));

    } catch (error) {
      console.warn('Health check failed:', error);
      setHealth(prev => ({
        ...prev,
        isOnline: false,
        lastChecked: new Date(),
        isChecking: false,
      }));
    }
  }, []);

  // Verificação inicial e periódica
  useEffect(() => {
    // Verificação inicial
    checkHealth();

    // Configurar verificação periódica
    const interval = setInterval(checkHealth, intervalMs);

    // Limpar intervalo quando componente for desmontado
    return () => clearInterval(interval);
  }, [checkHealth, intervalMs]);

  return {
    ...health,
    checkHealth, // Permite verificação manual se necessário
  };
};
