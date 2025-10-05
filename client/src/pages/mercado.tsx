import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AssetTable } from "@/components/asset-table";
import { TradingChart } from "@/components/trading-chart";
import { TradePanel } from "@/components/trade-panel";
import { Skeleton } from "@/components/ui/skeleton";
import type { MarketAsset, HistoricalPrice, AssetType, Portfolio } from "@shared/schema";

export default function Mercado() {
  const [assetType, setAssetType] = useState<AssetType>("ACCION");
  const [selectedAsset, setSelectedAsset] = useState<MarketAsset | null>(null);

  const { data: assets, isLoading: loadingAssets } = useQuery<MarketAsset[]>({
    queryKey: ["/api/assets", { type: assetType }],
  });

  const { data: portfolio } = useQuery<Portfolio>({
    queryKey: ["/api/portfolio"],
  });

  const { data: historicalData } = useQuery<HistoricalPrice[]>({
    queryKey: [`/api/assets/${selectedAsset?.symbol}/history`],
    enabled: !!selectedAsset,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Mercado</h1>
        <p className="text-sm text-muted-foreground">
          Explora acciones, bonos, CEDEARs y letras del MERVAL y BCBA
        </p>
      </div>

      <Tabs value={assetType} onValueChange={(v) => setAssetType(v as AssetType)}>
        <TabsList>
          <TabsTrigger value="ACCION" data-testid="button-filter-accion">Acciones</TabsTrigger>
          <TabsTrigger value="BONO" data-testid="button-filter-bono">Bonos</TabsTrigger>
          <TabsTrigger value="CEDEAR" data-testid="button-filter-cedear">CEDEARs</TabsTrigger>
          <TabsTrigger value="LETRA" data-testid="button-filter-letra">Letras</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          {loadingAssets ? (
            <Skeleton className="h-96" />
          ) : (
            <AssetTable 
              assets={assets || []} 
              onAssetClick={setSelectedAsset}
            />
          )}
        </div>

        <div className="lg:col-span-3 space-y-6">
          {selectedAsset ? (
            <>
              <TradingChart
                data={historicalData || []}
                symbol={selectedAsset.symbol}
                currentPrice={selectedAsset.price}
              />
              <TradePanel
                symbol={selectedAsset.symbol}
                currentPrice={selectedAsset.price}
                cashAvailable={portfolio?.cash || 0}
              />
            </>
          ) : (
            <div className="flex h-96 items-center justify-center rounded-md border border-dashed">
              <p className="text-sm text-muted-foreground">
                Selecciona un activo para ver detalles
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
