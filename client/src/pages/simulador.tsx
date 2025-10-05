import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PortfolioSummary } from "@/components/portfolio-summary";
import { PositionTable } from "@/components/position-table";
import { Skeleton } from "@/components/ui/skeleton";
import { RotateCcw, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Portfolio } from "@shared/schema";

export default function Simulador() {
  const { toast } = useToast();

  const { data: simulatedPortfolio, isLoading } = useQuery<Portfolio>({
    queryKey: ["/api/portfolio/simulated"],
  });

  const { data: realPortfolio } = useQuery<Portfolio>({
    queryKey: ["/api/portfolio"],
  });

  const resetMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/portfolio/simulated/reset", {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio/simulated"] });
      toast({
        title: "Simulación reiniciada",
        description: "Tu portafolio simulado ha sido reiniciado con $100,000 ARS.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error al reiniciar",
        description: error.message || "No se pudo reiniciar la simulación.",
        variant: "destructive",
      });
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Simulador</h1>
          <p className="text-sm text-muted-foreground">
            Practica estrategias de trading sin riesgo
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
            Modo Simulación
          </Badge>
          <Button 
            variant="outline" 
            onClick={() => resetMutation.mutate()}
            disabled={resetMutation.isPending}
            data-testid="button-reset-simulation"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            {resetMutation.isPending ? "Reiniciando..." : "Reiniciar Simulación"}
          </Button>
        </div>
      </div>

      {isLoading ? (
        <Skeleton className="h-64" />
      ) : simulatedPortfolio ? (
        <>
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg font-semibold">
                <TrendingUp className="h-5 w-5 text-primary" />
                Balance Virtual
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="font-mono text-4xl font-bold">
                ${simulatedPortfolio.totalValue.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Capital inicial: $100,000.00
              </p>
            </CardContent>
          </Card>

          <PortfolioSummary portfolio={simulatedPortfolio} />

          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Posiciones Simuladas</h2>
            <PositionTable positions={simulatedPortfolio.positions} />
          </div>
        </>
      ) : null}

      {realPortfolio && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Comparación con Portfolio Real</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Rendimiento Simulado</p>
                <p className={`font-mono text-2xl font-bold ${simulatedPortfolio ? (simulatedPortfolio.totalGainLossPercent >= 0 ? 'text-success' : 'text-error') : ''}`}>
                  {simulatedPortfolio?.totalGainLossPercent.toFixed(2)}%
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Rendimiento Real</p>
                <p className={`font-mono text-2xl font-bold ${realPortfolio.totalGainLossPercent >= 0 ? 'text-success' : 'text-error'}`}>
                  {realPortfolio.totalGainLossPercent.toFixed(2)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Consejos para Simulación</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>• Utiliza el simulador para probar nuevas estrategias sin riesgo financiero</p>
          <p>• Observa cómo funcionan los indicadores técnicos en condiciones reales del mercado</p>
          <p>• Compara tu desempeño simulado con tu portfolio real para mejorar tus decisiones</p>
          <p>• Reinicia la simulación en cualquier momento para empezar de nuevo</p>
        </CardContent>
      </Card>
    </div>
  );
}
