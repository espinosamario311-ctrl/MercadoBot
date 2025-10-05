import { useQuery } from "@tanstack/react-query";
import { AlertForm } from "@/components/alert-form";
import { AlertList } from "@/components/alert-list";
import { Skeleton } from "@/components/ui/skeleton";
import type { Alert } from "@shared/schema";

export default function Alertas() {
  const { data: alerts, isLoading } = useQuery<Alert[]>({
    queryKey: ["/api/alerts"],
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Alertas</h1>
        <p className="text-sm text-muted-foreground">
          Configura alertas de precio para tus activos favoritos
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <AlertForm />
        </div>
        <div>
          {isLoading ? (
            <Skeleton className="h-96" />
          ) : (
            <AlertList alerts={alerts || []} />
          )}
        </div>
      </div>
    </div>
  );
}
