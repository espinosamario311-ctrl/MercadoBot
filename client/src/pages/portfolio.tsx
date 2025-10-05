import { useQuery } from "@tanstack/react-query";
import { PortfolioSummary } from "@/components/portfolio-summary";
import { PositionTable } from "@/components/position-table";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Portfolio, Transaction } from "@shared/schema";

export default function PortfolioPage() {
  const { data: portfolio, isLoading: loadingPortfolio } = useQuery<Portfolio>({
    queryKey: ["/api/portfolio"],
  });

  const { data: transactions, isLoading: loadingTransactions } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Portfolio</h1>
        <p className="text-sm text-muted-foreground">
          Administra tus inversiones y revisa el rendimiento
        </p>
      </div>

      {loadingPortfolio ? (
        <Skeleton className="h-64" />
      ) : portfolio ? (
        <PortfolioSummary portfolio={portfolio} />
      ) : null}

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Posiciones Abiertas</h2>
        {loadingPortfolio ? (
          <Skeleton className="h-64" />
        ) : (
          <PositionTable positions={portfolio?.positions || []} />
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Transacciones Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          {loadingTransactions ? (
            <Skeleton className="h-48" />
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Símbolo</TableHead>
                    <TableHead className="text-right">Cantidad</TableHead>
                    <TableHead className="text-right">Precio</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {!transactions || transactions.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center text-sm text-muted-foreground">
                        No hay transacciones recientes
                      </TableCell>
                    </TableRow>
                  ) : (
                    transactions.map((tx) => (
                      <TableRow key={tx.id} data-testid={`row-transaction-${tx.id}`}>
                        <TableCell className="text-sm">
                          {new Date(tx.timestamp).toLocaleString('es-AR')}
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant="outline" 
                            className={tx.type === "BUY" ? "bg-success/10 text-success border-success/20" : "bg-error/10 text-error border-error/20"}
                          >
                            {tx.type === "BUY" ? "COMPRA" : "VENTA"}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono font-semibold">
                          {tx.symbol}
                        </TableCell>
                        <TableCell className="font-mono text-right">
                          {tx.quantity}
                        </TableCell>
                        <TableCell className="font-mono text-right">
                          ${tx.price.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                        </TableCell>
                        <TableCell className="font-mono text-right font-semibold">
                          ${tx.total.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
