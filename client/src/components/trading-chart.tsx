import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { HistoricalPrice } from "@shared/schema";

interface TradingChartProps {
  data: HistoricalPrice[];
  symbol: string;
  currentPrice: number;
}

const timeframes = [
  { label: "1D", value: "1d" },
  { label: "1S", value: "1w" },
  { label: "1M", value: "1m" },
  { label: "3M", value: "3m" },
  { label: "1A", value: "1y" },
  { label: "TODO", value: "all" },
];

export function TradingChart({ data, symbol, currentPrice }: TradingChartProps) {
  const isPositive = data.length > 1 && data[data.length - 1].close > data[0].close;
  
  const chartData = data.map(item => ({
    timestamp: new Date(item.timestamp).toLocaleDateString('es-AR', { 
      month: 'short', 
      day: 'numeric',
      hour: data.length < 50 ? '2-digit' : undefined,
      minute: data.length < 50 ? '2-digit' : undefined,
    }),
    price: item.close,
  }));

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">{symbol}</CardTitle>
          <Tabs defaultValue="1d" className="w-auto">
            <TabsList className="grid grid-cols-6 w-auto">
              {timeframes.map((tf) => (
                <TabsTrigger 
                  key={tf.value} 
                  value={tf.value} 
                  className="text-xs px-3"
                  data-testid={`button-timeframe-${tf.value}`}
                >
                  {tf.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        <div className="mt-2">
          <span className="font-mono text-3xl font-bold" data-testid="text-chart-price">
            ${currentPrice.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id={isPositive ? "colorPositive" : "colorNegative"} x1="0" y1="0" x2="0" y2="1">
                <stop 
                  offset="5%" 
                  stopColor={isPositive ? "hsl(var(--success))" : "hsl(var(--error))"} 
                  stopOpacity={0.3}
                />
                <stop 
                  offset="95%" 
                  stopColor={isPositive ? "hsl(var(--success))" : "hsl(var(--error))"} 
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.2} />
            <XAxis 
              dataKey="timestamp" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              tickFormatter={(value) => `$${value.toLocaleString('es-AR')}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "6px",
                color: "hsl(var(--popover-foreground))",
              }}
              formatter={(value: number) => [`$${value.toFixed(2)}`, "Precio"]}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke={isPositive ? "hsl(var(--success))" : "hsl(var(--error))"}
              strokeWidth={2}
              fill={`url(#${isPositive ? "colorPositive" : "colorNegative"})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
