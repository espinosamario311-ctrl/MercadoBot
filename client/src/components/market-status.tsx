import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface MarketStatusProps {
  isOpen?: boolean;
  lastUpdate?: string;
}

export function MarketStatus({ isOpen = true, lastUpdate }: MarketStatusProps) {
  return (
    <div className="flex items-center gap-4">
      <Badge 
        variant={isOpen ? "default" : "secondary"} 
        className="gap-1"
        data-testid="badge-market-status"
      >
        <div className={`h-2 w-2 rounded-full ${isOpen ? 'bg-success animate-pulse' : 'bg-muted-foreground'}`} />
        {isOpen ? "Mercado Abierto" : "Mercado Cerrado"}
      </Badge>
      {lastUpdate && (
        <span className="text-xs text-muted-foreground" data-testid="text-last-update">
          Actualizado: {lastUpdate}
        </span>
      )}
    </div>
  );
}

interface PriceChangeProps {
  value: number;
  className?: string;
  showIcon?: boolean;
}

export function PriceChange({ value, className = "", showIcon = true }: PriceChangeProps) {
  const isPositive = value > 0;
  const isNeutral = value === 0;
  const colorClass = isNeutral ? "text-muted-foreground" : isPositive ? "text-success" : "text-error";
  
  const Icon = isNeutral ? Minus : isPositive ? TrendingUp : TrendingDown;
  
  return (
    <span className={`flex items-center gap-1 ${colorClass} ${className}`}>
      {showIcon && <Icon className="h-3 w-3" />}
      {isPositive && "+"}{value.toFixed(2)}%
    </span>
  );
}

interface PriceDisplayProps {
  price: number;
  change: number;
  changePercent: number;
  className?: string;
}

export function PriceDisplay({ price, change, changePercent, className = "" }: PriceDisplayProps) {
  const isPositive = change > 0;
  const isNeutral = change === 0;
  
  return (
    <div className={`flex flex-col ${className}`}>
      <span className="font-mono text-lg font-semibold" data-testid="text-price">
        ${price.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </span>
      <span className={`font-mono text-sm ${isNeutral ? 'text-muted-foreground' : isPositive ? 'text-success' : 'text-error'}`}>
        {isPositive && "+"}{change.toFixed(2)} ({isPositive && "+"}{changePercent.toFixed(2)}%)
      </span>
    </div>
  );
}
