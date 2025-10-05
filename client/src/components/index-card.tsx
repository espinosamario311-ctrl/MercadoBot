import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PriceChange } from "./market-status";
import type { MarketIndex } from "@shared/schema";

interface IndexCardProps {
  index: MarketIndex;
}

export function IndexCard({ index }: IndexCardProps) {
  const isPositive = index.change > 0;
  
  return (
    <Card className="hover-elevate" data-testid={`card-index-${index.name.toLowerCase().replace(/\s/g, '-')}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium tracking-wide uppercase text-muted-foreground">
          {index.name}
        </CardTitle>
        <PriceChange value={index.changePercent} />
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-2xl font-bold" data-testid={`text-${index.name.toLowerCase()}-value`}>
            {index.value.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span className={`font-mono text-sm ${isPositive ? 'text-success' : 'text-error'}`}>
            {isPositive && "+"}{index.change.toFixed(2)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
