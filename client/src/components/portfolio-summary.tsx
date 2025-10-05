import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Wallet, DollarSign } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import type { Portfolio } from "@shared/schema";

interface PortfolioSummaryProps {
  portfolio: Portfolio;
}

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

export function PortfolioSummary({ portfolio }: PortfolioSummaryProps) {
  const isPositive = portfolio.totalGainLoss >= 0;

  const allocationData = portfolio.positions.map((pos, idx) => ({
    name: pos.symbol,
    value: pos.totalValue,
    color: COLORS[idx % COLORS.length],
  }));

  const metrics = [
    {
      title: "Valor Total",
      value: portfolio.totalValue,
      icon: DollarSign,
      format: "currency",
    },
    {
      title: "Ganancia/Pérdida",
      value: portfolio.totalGainLoss,
      percent: portfolio.totalGainLossPercent,
      icon: isPositive ? TrendingUp : TrendingDown,
      format: "currency",
      isGainLoss: true,
    },
    {
      title: "Efectivo",
      value: portfolio.cash,
      icon: Wallet,
      format: "currency",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const valueColor = metric.isGainLoss
            ? metric.value >= 0
              ? "text-success"
              : "text-error"
            : "";

          return (
            <Card key={metric.title} data-testid={`card-${metric.title.toLowerCase().replace(/\s/g, '-')}`}>
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium tracking-wide uppercase text-muted-foreground">
                  {metric.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${valueColor || 'text-muted-foreground'}`} />
              </CardHeader>
              <CardContent>
                <div className={`font-mono text-2xl font-bold ${valueColor}`}>
                  {metric.format === "currency" && "$"}
                  {Math.abs(metric.value).toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </div>
                {metric.percent !== undefined && (
                  <p className={`text-sm font-mono ${valueColor}`}>
                    {metric.value >= 0 ? "+" : ""}{metric.percent.toFixed(2)}%
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {portfolio.positions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Distribución de Activos</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                    color: "hsl(var(--popover-foreground))",
                  }}
                  formatter={(value: number) => `$${value.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
