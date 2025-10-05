import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, TrendingUp, TrendingDown } from "lucide-react";
import { PriceChange } from "./market-status";
import type { MarketAsset } from "@shared/schema";

interface AssetTableProps {
  assets: MarketAsset[];
  onAssetClick?: (asset: MarketAsset) => void;
}

type SortField = "symbol" | "price" | "changePercent" | "volume";
type SortDirection = "asc" | "desc";

export function AssetTable({ assets, onAssetClick }: AssetTableProps) {
  const [sortField, setSortField] = useState<SortField>("symbol");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedAssets = [...assets].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];
    
    if (typeof aVal === "string") aVal = aVal.toLowerCase();
    if (typeof bVal === "string") bVal = bVal.toLowerCase();
    
    if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
    if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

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
            <TableHead>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 font-medium"
                onClick={() => handleSort("symbol")}
                data-testid="button-sort-symbol"
              >
                Símbolo
                <ArrowUpDown className="ml-2 h-3 w-3" />
              </Button>
            </TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead className="text-right">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 font-medium"
                onClick={() => handleSort("price")}
                data-testid="button-sort-price"
              >
                Último
                <ArrowUpDown className="ml-2 h-3 w-3" />
              </Button>
            </TableHead>
            <TableHead className="text-right">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 font-medium"
                onClick={() => handleSort("changePercent")}
                data-testid="button-sort-change"
              >
                Cambio
                <ArrowUpDown className="ml-2 h-3 w-3" />
              </Button>
            </TableHead>
            <TableHead className="text-right">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 font-medium"
                onClick={() => handleSort("volume")}
                data-testid="button-sort-volume"
              >
                Volumen
                <ArrowUpDown className="ml-2 h-3 w-3" />
              </Button>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedAssets.map((asset) => (
            <TableRow
              key={asset.id}
              className="cursor-pointer hover-elevate"
              onClick={() => onAssetClick?.(asset)}
              data-testid={`row-asset-${asset.symbol}`}
            >
              <TableCell className="font-mono font-semibold" data-testid={`text-symbol-${asset.symbol}`}>
                {asset.symbol}
              </TableCell>
              <TableCell className="text-sm">{asset.name}</TableCell>
              <TableCell>
                <Badge variant="outline" className={getAssetTypeColor(asset.type)}>
                  {asset.type}
                </Badge>
              </TableCell>
              <TableCell className="font-mono text-right" data-testid={`text-price-${asset.symbol}`}>
                ${asset.price.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
              </TableCell>
              <TableCell className="text-right">
                <PriceChange value={asset.changePercent} />
              </TableCell>
              <TableCell className="font-mono text-right text-sm text-muted-foreground">
                {asset.volume.toLocaleString('es-AR')}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
