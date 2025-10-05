import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Bell, TrendingUp, TrendingDown, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Alert } from "@shared/schema";

interface AlertListProps {
  alerts: Alert[];
}

export function AlertList({ alerts }: AlertListProps) {
  const { toast } = useToast();

  const toggleMutation = useMutation({
    mutationFn: async ({ id, enabled }: { id: string; enabled: boolean }) => {
      return await apiRequest("PATCH", `/api/alerts/${id}`, { enabled });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/alerts"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/alerts/${id}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/alerts"] });
      toast({
        title: "Alerta eliminada",
        description: "La alerta se ha eliminado correctamente.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error al eliminar alerta",
        description: error.message || "No se pudo eliminar la alerta.",
        variant: "destructive",
      });
    },
  });
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <Bell className="h-5 w-5" />
          Mis Alertas
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.length === 0 ? (
          <div className="py-8 text-center text-sm text-muted-foreground">
            No tienes alertas configuradas
          </div>
        ) : (
          alerts.map((alert) => {
            const Icon = alert.condition === "ABOVE" ? TrendingUp : TrendingDown;
            const isTriggerable = alert.condition === "ABOVE" 
              ? alert.currentPrice >= alert.targetPrice
              : alert.currentPrice <= alert.targetPrice;

            return (
              <div
                key={alert.id}
                className="flex items-center gap-4 rounded-md border p-4"
                data-testid={`alert-${alert.symbol}`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-semibold">
                      {alert.symbol}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {alert.name}
                    </span>
                  </div>
                  
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {alert.condition === "ABOVE" ? "Por encima de" : "Por debajo de"}
                    </span>
                    <span className="font-mono font-semibold">
                      ${alert.targetPrice.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                    <span>Precio actual:</span>
                    <span className="font-mono">
                      ${alert.currentPrice.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  {alert.triggered && (
                    <Badge variant="outline" className="mt-2 bg-success/10 text-success border-success/20">
                      Activada
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Switch
                    checked={alert.enabled}
                    onCheckedChange={(checked) => toggleMutation.mutate({ id: alert.id, enabled: checked })}
                    disabled={toggleMutation.isPending}
                    data-testid={`switch-alert-${alert.symbol}`}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteMutation.mutate(alert.id)}
                    disabled={deleteMutation.isPending}
                    data-testid={`button-delete-alert-${alert.symbol}`}
                  >
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
