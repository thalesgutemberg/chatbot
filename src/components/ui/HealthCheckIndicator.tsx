import { Server, Wifi, WifiOff } from 'lucide-react';
import { useHealthCheck } from '../../hooks/useHealthCheck';

interface HealthCheckIndicatorProps {
  showText?: boolean;
  size?: number;
  className?: string;
}

export default function HealthCheckIndicator({
  showText = false,
  size = 16,
  className = ''
}: HealthCheckIndicatorProps) {
  const { isOnline, isChecking } = useHealthCheck();

  const iconProps = {
    size,
    className: `${className} ${isChecking ? 'animate-pulse' : ''}`,
  };

  return (
    <div className="flex items-center space-x-2">
      {isOnline ? (
        <>
          <Wifi
            {...iconProps}
            className={`${iconProps.className} text-green-500`}
          />
          {showText && (
            <span className="text-sm text-green-600 font-medium">
              API Online
            </span>
          )}
        </>
      ) : (
        <>
          <WifiOff
            {...iconProps}
            className={`${iconProps.className} text-red-500`}
          />
          {showText && (
            <span className="text-sm text-red-600 font-medium">
              API Offline
            </span>
          )}
        </>
      )}
    </div>
  );
}

// Versão compacta para uso em headers/barras
export function HealthDot({ className = '' }: { className?: string }) {
  const { isOnline, isChecking } = useHealthCheck();

  return (
    <div
      className={`
        w-3 h-3 rounded-full ${className}
        ${isOnline ? 'bg-green-500' : 'bg-red-500'}
        ${isChecking ? 'animate-pulse' : ''}
        ${isOnline ? 'shadow-green-500/50' : 'shadow-red-500/50'}
        shadow-lg
      `}
      title={`API ${isOnline ? 'Online' : 'Offline'}`}
    />
  );
}
