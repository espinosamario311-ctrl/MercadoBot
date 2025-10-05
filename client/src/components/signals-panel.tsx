import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus, Activity } from "lucide-react";
import type { TradingSignal } from "@shared/schema";

interface SignalsPanelProps {
  signals: TradingSignal[];
}

export function SignalsPanel({ signals }: SignalsPanelProps) {
  const getSignalIcon = (type: string) => {
    switch (type) {
      case "BUY": return <TrendingUp className="h-4 w-4" />;
      case "SELL": return <TrendingDown className="h-4 w-4" />;
      default: return <Minus className="h-4 w-4" />;
    }
  };

  const getSignalColor = (type: string) => {
    switch (type) {
      case "BUY": return "bg-success/10 text-success border-success/20";
      case "SELL": return "bg-error/10 text-error border-error/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getStrengthLabel = (strength: number) => {
    if (strength >= 80) return { label: "Fuerte", color: "text-success" };
    if (strength >= 60) return { label: "Moderada", color: "text-warning" };
    if (strength >= 40) return { label: "Débil", color: "text-muted-foreground" };
    return { label: "Muy Débil", color: "text-error" };
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <Activity className="h-5 w-5" />
          Señales de Trading
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {signals.length === 0 ? (
          <div className="py-8 text-center text-sm text-muted-foreground">
            No hay señales disponibles
          </div>
        ) : (
          signals.map((signal) => {
            const strengthInfo = getStrengthLabel(signal.strength);
            
            return (
              <div
                key={signal.id}
                className="rounded-md border p-4 hover-elevate"
                data-testid={`signal-${signal.symbol}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-semibold">
                        {signal.symbol}
                      </span>
                      <Badge variant="outline" className={getSignalColor(signal.type)}>
                        {getSignalIcon(signal.type)}
                        <span className="ml-1">{signal.type}</span>
                      </Badge>
                    </div>
                    
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      <span className="text-muted-foreground">Fuerza:</span>
                      <span className={strengthInfo.color}>
                        {strengthInfo.label} ({signal.strength}%)
                      </span>
                    </div>

                    <div className="mt-3 space-y-1">
                      {signal.indicators.map((indicator, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">{indicator.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono">{indicator.value}</span>
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${
                                indicator.signal === "BUY" 
                                  ? "border-success/20 text-success" 
                                  : indicator.signal === "SELL"
                                  ? "border-error/20 text-error"
                                  : "border-muted text-muted-foreground"
                              }`}
                            >
                              {indicator.signal}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-3 text-xs text-muted-foreground">
                  {new Date(signal.timestamp).toLocaleString('es-AR')}
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
