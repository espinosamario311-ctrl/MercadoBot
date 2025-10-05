import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

const tradeFormSchema = z.object({
  quantity: z.coerce.number().positive("La cantidad debe ser mayor a 0"),
  price: z.coerce.number().positive("El precio debe ser mayor a 0"),
});

type TradeFormValues = z.infer<typeof tradeFormSchema>;

interface TradePanelProps {
  symbol: string;
  currentPrice: number;
  cashAvailable?: number;
}

export function TradePanel({ symbol, currentPrice, cashAvailable = 0 }: TradePanelProps) {
  const [tradeType, setTradeType] = useState<"BUY" | "SELL">("BUY");
  const { toast } = useToast();

  const form = useForm<TradeFormValues>({
    resolver: zodResolver(tradeFormSchema),
    defaultValues: {
      quantity: 1,
      price: currentPrice,
    },
  });

  useEffect(() => {
    form.setValue("price", currentPrice);
  }, [currentPrice, form]);

  const tradeMutation = useMutation({
    mutationFn: async (data: { type: "BUY" | "SELL"; quantity: number; price: number }) => {
      return await apiRequest("POST", "/api/transactions", {
        symbol,
        type: data.type,
        quantity: data.quantity,
        price: data.price,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      toast({
        title: tradeType === "BUY" ? "Compra exitosa" : "Venta exitosa",
        description: `Operación de ${tradeType === "BUY" ? "compra" : "venta"} de ${symbol} realizada correctamente.`,
      });
      form.reset({ quantity: 1, price: currentPrice });
    },
    onError: (error: any) => {
      toast({
        title: "Error en la operación",
        description: error.message || "No se pudo completar la transacción.",
        variant: "destructive",
      });
    },
  });

  const quantity = form.watch("quantity") || 0;
  const price = form.watch("price") || 0;
  const total = quantity * price;

  const onSubmit = (values: TradeFormValues) => {
    tradeMutation.mutate({
      type: tradeType,
      quantity: values.quantity,
      price: values.price,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Operar {symbol}</CardTitle>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-xs text-muted-foreground">Efectivo disponible:</span>
          <span className="font-mono text-sm font-semibold" data-testid="text-cash-available">
            ${cashAvailable.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs value={tradeType} onValueChange={(v) => setTradeType(v as "BUY" | "SELL")}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger 
              value="BUY" 
              className="data-[state=active]:bg-success/20 data-[state=active]:text-success"
              data-testid="button-buy-tab"
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              Comprar
            </TabsTrigger>
            <TabsTrigger 
              value="SELL" 
              className="data-[state=active]:bg-error/20 data-[state=active]:text-error"
              data-testid="button-sell-tab"
            >
              <TrendingDown className="mr-2 h-4 w-4" />
              Vender
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cantidad</FormLabel>
                  <FormControl>
                    <Input 
                      type="number" 
                      placeholder="0" 
                      {...field}
                      data-testid="input-quantity"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Precio Límite</FormLabel>
                  <FormControl>
                    <Input 
                      type="number" 
                      placeholder="0.00" 
                      step="0.01"
                      {...field}
                      data-testid="input-price"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="rounded-md bg-muted p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total</span>
                <span className="font-mono font-semibold" data-testid="text-total">
                  ${total.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full"
              variant={tradeType === "BUY" ? "default" : "destructive"}
              disabled={tradeMutation.isPending}
              data-testid="button-submit-trade"
            >
              {tradeMutation.isPending ? "Procesando..." : `${tradeType === "BUY" ? "Comprar" : "Vender"} ${symbol}`}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
