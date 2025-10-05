import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAlertSchema, insertTransactionSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const DEFAULT_USER_ID = "default-user";

  app.get("/api/indices", async (_req, res) => {
    try {
      const indices = await storage.getMarketIndices();
      res.json(indices);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch market indices" });
    }
  });

  app.get("/api/assets/top", async (_req, res) => {
    try {
      const assets = await storage.getTopAssets();
      res.json(assets);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch top assets" });
    }
  });

  app.get("/api/assets", async (req, res) => {
    try {
      const type = req.query.type as string;
      if (!type) {
        return res.status(400).json({ error: "Asset type is required" });
      }
      
      const assets = await storage.getAssetsByType(type as any);
      res.json(assets);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch assets" });
    }
  });

  app.get("/api/assets/:symbol/history", async (req, res) => {
    try {
      const { symbol } = req.params;
      const history = await storage.getHistoricalPrices(symbol);
      res.json(history);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch historical data" });
    }
  });

  app.get("/api/signals", async (_req, res) => {
    try {
      const signals = await storage.getTradingSignals();
      res.json(signals);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch trading signals" });
    }
  });

  app.get("/api/portfolio", async (_req, res) => {
    try {
      const portfolio = await storage.getPortfolio(DEFAULT_USER_ID);
      res.json(portfolio);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch portfolio" });
    }
  });

  app.get("/api/portfolio/simulated", async (_req, res) => {
    try {
      const portfolio = await storage.getSimulatedPortfolio(DEFAULT_USER_ID);
      res.json(portfolio);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch simulated portfolio" });
    }
  });

  app.post("/api/portfolio/simulated/reset", async (_req, res) => {
    try {
      const portfolio = await storage.resetSimulatedPortfolio(DEFAULT_USER_ID);
      res.json(portfolio);
    } catch (error) {
      res.status(500).json({ error: "Failed to reset simulated portfolio" });
    }
  });

  app.get("/api/transactions", async (_req, res) => {
    try {
      const transactions = await storage.getTransactions(DEFAULT_USER_ID);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });

  app.post("/api/transactions", async (req, res) => {
    try {
      const validatedData = insertTransactionSchema.parse(req.body);
      const transaction = await storage.createTransaction(DEFAULT_USER_ID, validatedData);
      res.json(transaction);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Failed to create transaction" });
    }
  });

  app.get("/api/alerts", async (_req, res) => {
    try {
      const alerts = await storage.getAlerts(DEFAULT_USER_ID);
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch alerts" });
    }
  });

  app.post("/api/alerts", async (req, res) => {
    try {
      const validatedData = insertAlertSchema.parse(req.body);
      const alert = await storage.createAlert(DEFAULT_USER_ID, validatedData);
      res.json(alert);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Failed to create alert" });
    }
  });

  app.patch("/api/alerts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { enabled } = req.body;
      
      const alert = await storage.updateAlert(id, enabled);
      if (!alert) {
        return res.status(404).json({ error: "Alert not found" });
      }
      
      res.json(alert);
    } catch (error) {
      res.status(500).json({ error: "Failed to update alert" });
    }
  });

  app.delete("/api/alerts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteAlert(id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Alert not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete alert" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
