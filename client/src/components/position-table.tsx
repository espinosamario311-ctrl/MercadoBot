import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PriceChange } from "./market-status";
import type { PortfolioPosition } from "@shared/schema";

interface PositionTableProps {
  positions: PortfolioPosition[];
}

export function PositionTable({ positions }: PositionTableProps) {
  const getAssetTypeColor = (type: string) => {
    switch (type) {
      case "ACCION": return "bg-primary/10 text-primary";
      case "BONO": return "bg-chart-4/10 text-chart-4";
      case "CEDEAR": return "bg-chart-3/10 text-chart-3";
      case "LETRA": return "bg-chart-5/10 text-chart-5";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Símbolo</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead className="text-right">Cantidad</TableHead>
            <TableHead className="text-right">Precio Prom.</TableHead>
            <TableHead className="text-right">Precio Actual</TableHead>
            <TableHead className="text-right">Valor Total</TableHead>
            <TableHead className="text-right">Ganancia/Pérdida</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {positions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center text-sm text-muted-foreground">
                No tienes posiciones abiertas
              </TableCell>
            </TableRow>
          ) : (
            positions.map((position) => (
              <TableRow key={position.id} data-testid={`row-position-${position.symbol}`}>
                <TableCell className="font-mono font-semibold">
                  {position.symbol}
                </TableCell>
                <TableCell className="text-sm">{position.name}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={getAssetTypeColor(position.type)}>
                    {position.type}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono text-right">
                  {position.quantity}
                </TableCell>
                <TableCell className="font-mono text-right">
                  ${position.avgPrice.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="font-mono text-right">
                  ${position.currentPrice.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="font-mono text-right font-semibold">
                  ${position.totalValue.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex flex-col items-end">
                    <span className={`font-mono ${position.gainLoss >= 0 ? 'text-success' : 'text-error'}`}>
                      {position.gainLoss >= 0 && "+"}${position.gainLoss.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                    </span>
                    <PriceChange value={position.gainLossPercent} showIcon={false} className="text-xs" />
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
