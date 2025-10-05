import { useQuery } from "@tanstack/react-query";
import { IndexCard } from "@/components/index-card";
import { AssetTable } from "@/components/asset-table";
import { MarketStatus } from "@/components/market-status";
import { SignalsPanel } from "@/components/signals-panel";
import { Skeleton } from "@/components/ui/skeleton";
import type { MarketIndex, MarketAsset, TradingSignal } from "@shared/schema";

export default function Dashboard() {
  const { data: indices, isLoading: loadingIndices } = useQuery<MarketIndex[]>({
    queryKey: ["/api/indices"],
  });

  const { data: topAssets, isLoading: loadingAssets } = useQuery<MarketAsset[]>({
    queryKey: ["/api/assets/top"],
  });

  const { data: signals, isLoading: loadingSignals } = useQuery<TradingSignal[]>({
    queryKey: ["/api/signals"],
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Resumen del mercado argentino en tiempo real
          </p>
        </div>
        <MarketStatus isOpen={true} lastUpdate={new Date().toLocaleTimeString('es-AR')} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {loadingIndices ? (
          Array(3).fill(0).map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))
        ) : (
          indices?.map((index) => (
            <IndexCard key={index.name} index={index} />
          ))
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Activos Destacados</h2>
            {loadingAssets ? (
              <Skeleton className="h-64" />
            ) : (
              <AssetTable assets={topAssets || []} />
            )}
          </div>
        </div>

        <div>
          {loadingSignals ? (
            <Skeleton className="h-96" />
          ) : (
            <SignalsPanel signals={signals || []} />
          )}
        </div>
      </div>
    </div>
  );
}
