import { randomUUID } from "crypto";
import type {
  User,
  InsertUser,
  MarketAsset,
  MarketIndex,
  Portfolio,
  Alert,
  InsertAlert,
  Transaction,
  InsertTransaction,
  TradingSignal,
  HistoricalPrice,
  AssetType,
} from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getMarketIndices(): Promise<MarketIndex[]>;
  getTopAssets(): Promise<MarketAsset[]>;
  getAssetsByType(type: AssetType): Promise<MarketAsset[]>;
  getAssetBySymbol(symbol: string): Promise<MarketAsset | undefined>;
  getHistoricalPrices(symbol: string): Promise<HistoricalPrice[]>;

  getTradingSignals(): Promise<TradingSignal[]>;

  getPortfolio(userId: string): Promise<Portfolio>;
  getSimulatedPortfolio(userId: string): Promise<Portfolio>;
  resetSimulatedPortfolio(userId: string): Promise<Portfolio>;
  getTransactions(userId: string): Promise<Transaction[]>;
  createTransaction(userId: string, transaction: InsertTransaction): Promise<Transaction>;

  getAlerts(userId: string): Promise<Alert[]>;
  createAlert(userId: string, alert: InsertAlert): Promise<Alert>;
  updateAlert(id: string, enabled: boolean): Promise<Alert | undefined>;
  deleteAlert(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private marketAssets: Map<string, MarketAsset>;
  private portfolios: Map<string, Portfolio>;
  private simulatedPortfolios: Map<string, Portfolio>;
  private alerts: Map<string, Alert>;
  private transactions: Map<string, Transaction[]>;

  constructor() {
    this.users = new Map();
    this.marketAssets = new Map();
    this.portfolios = new Map();
    this.simulatedPortfolios = new Map();
    this.alerts = new Map();
    this.transactions = new Map();

    this.initializeMockData();
  }

  private initializeMockData() {
    const mockAssets: MarketAsset[] = [
      {
        id: "1",
        symbol: "GGAL",
        name: "Grupo Financiero Galicia",
        type: "ACCION",
        price: 875.50,
        change: 12.30,
        changePercent: 1.42,
        volume: 1250000,
        previousClose: 863.20,
        open: 865.00,
        high: 880.00,
        low: 862.00,
        lastUpdate: new Date().toISOString(),
      },
      {
        id: "2",
        symbol: "YPF",
        name: "YPF S.A.",
        type: "ACCION",
        price: 15420.00,
        change: -85.50,
        changePercent: -0.55,
        volume: 890000,
        previousClose: 15505.50,
        open: 15500.00,
        high: 15550.00,
        low: 15380.00,
        lastUpdate: new Date().toISOString(),
      },
      {
        id: "3",
        symbol: "PAMP",
        name: "Pampa Energía",
        type: "ACCION",
        price: 2340.75,
        change: 48.25,
        changePercent: 2.11,
        volume: 750000,
        previousClose: 2292.50,
        open: 2300.00,
        high: 2350.00,
        low: 2295.00,
        lastUpdate: new Date().toISOString(),
      },
      {
        id: "4",
        symbol: "AAPL.BA",
        name: "Apple Inc CEDEAR",
        type: "CEDEAR",
        price: 45800.00,
        change: 320.00,
        changePercent: 0.70,
        volume: 325000,
        previousClose: 45480.00,
        open: 45500.00,
        high: 45900.00,
        low: 45450.00,
        lastUpdate: new Date().toISOString(),
      },
      {
        id: "5",
        symbol: "AL30",
        name: "Bonos Argentina USD 2030",
        type: "BONO",
        price: 62.15,
        change: 1.25,
        changePercent: 2.05,
        volume: 2100000,
        previousClose: 60.90,
        open: 61.00,
        high: 62.50,
        low: 60.80,
        lastUpdate: new Date().toISOString(),
      },
      {
        id: "6",
        symbol: "GD30",
        name: "Bonos Argentina USD 2030 Ley Local",
        type: "BONO",
        price: 61.80,
        change: 1.15,
        changePercent: 1.90,
        volume: 1800000,
        previousClose: 60.65,
        open: 60.80,
        high: 62.00,
        low: 60.50,
        lastUpdate: new Date().toISOString(),
      },
      {
        id: "7",
        symbol: "S31O4",
        name: "Letra Tesoro 31 Oct 2024",
        type: "LETRA",
        price: 98.45,
        change: 0.15,
        changePercent: 0.15,
        volume: 4500000,
        previousClose: 98.30,
        open: 98.35,
        high: 98.50,
        low: 98.30,
        lastUpdate: new Date().toISOString(),
      },
    ];

    mockAssets.forEach(asset => {
      this.marketAssets.set(asset.symbol, asset);
    });

    const defaultPortfolio: Portfolio = {
      id: "default-portfolio",
      userId: "default-user",
      positions: [],
      totalValue: 100000,
      totalCost: 100000,
      totalGainLoss: 0,
      totalGainLossPercent: 0,
      cash: 100000,
      lastUpdate: new Date().toISOString(),
    };

    this.portfolios.set("default-user", defaultPortfolio);
    this.simulatedPortfolios.set("default-user", { ...defaultPortfolio, id: "simulated-portfolio" });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getMarketIndices(): Promise<MarketIndex[]> {
    return [
      {
        name: "MERVAL",
        value: 1256784.50,
        change: 15420.30,
        changePercent: 1.24,
        lastUpdate: new Date().toISOString(),
      },
      {
        name: "BURCAP",
        value: 548920.75,
        change: -2340.50,
        changePercent: -0.42,
        lastUpdate: new Date().toISOString(),
      },
      {
        name: "M.AR",
        value: 89456.25,
        change: 1125.80,
        changePercent: 1.27,
        lastUpdate: new Date().toISOString(),
      },
    ];
  }

  async getTopAssets(): Promise<MarketAsset[]> {
    return Array.from(this.marketAssets.values()).slice(0, 5);
  }

  async getAssetsByType(type: AssetType): Promise<MarketAsset[]> {
    return Array.from(this.marketAssets.values()).filter(
      asset => asset.type === type
    );
  }

  async getAssetBySymbol(symbol: string): Promise<MarketAsset | undefined> {
    return this.marketAssets.get(symbol);
  }

  async getHistoricalPrices(symbol: string): Promise<HistoricalPrice[]> {
    const asset = this.marketAssets.get(symbol);
    if (!asset) return [];

    const prices: HistoricalPrice[] = [];
    const now = new Date();
    
    for (let i = 30; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      
      const volatility = 0.02;
      const basePrice = asset.price * (1 - volatility * (30 - i) / 30);
      const randomFactor = 1 + (Math.random() - 0.5) * volatility;
      
      const open = basePrice * randomFactor;
      const close = open * (1 + (Math.random() - 0.5) * 0.03);
      const high = Math.max(open, close) * (1 + Math.random() * 0.02);
      const low = Math.min(open, close) * (1 - Math.random() * 0.02);
      
      prices.push({
        timestamp: date.toISOString(),
        open,
        high,
        low,
        close,
        volume: Math.floor(asset.volume * (0.8 + Math.random() * 0.4)),
      });
    }
    
    return prices;
  }

  async getTradingSignals(): Promise<TradingSignal[]> {
    const signals: TradingSignal[] = [];
    const assets = Array.from(this.marketAssets.values()).slice(0, 3);

    assets.forEach(asset => {
      const rsi = 30 + Math.random() * 40;
      const signalType = rsi > 70 ? "SELL" : rsi < 30 ? "BUY" : "HOLD";
      const strength = Math.abs(50 - rsi) * 2;

      signals.push({
        id: randomUUID(),
        symbol: asset.symbol,
        type: signalType,
        strength: Math.min(100, strength),
        indicators: [
          { name: "RSI(14)", value: rsi.toFixed(2), signal: rsi > 70 ? "SELL" : rsi < 30 ? "BUY" : "NEUTRAL" },
          { name: "SMA(20)", value: (asset.price * 0.98).toFixed(2), signal: asset.price > asset.price * 0.98 ? "BUY" : "SELL" },
          { name: "MACD", value: "0.45", signal: "BUY" },
        ],
        timestamp: new Date().toISOString(),
      });
    });

    return signals;
  }

  async getPortfolio(userId: string): Promise<Portfolio> {
    return this.portfolios.get(userId) || {
      id: randomUUID(),
      userId,
      positions: [],
      totalValue: 100000,
      totalCost: 100000,
      totalGainLoss: 0,
      totalGainLossPercent: 0,
      cash: 100000,
      lastUpdate: new Date().toISOString(),
    };
  }

  async getSimulatedPortfolio(userId: string): Promise<Portfolio> {
    return this.simulatedPortfolios.get(userId) || {
      id: randomUUID(),
      userId,
      positions: [],
      totalValue: 100000,
      totalCost: 100000,
      totalGainLoss: 0,
      totalGainLossPercent: 0,
      cash: 100000,
      lastUpdate: new Date().toISOString(),
    };
  }

  async resetSimulatedPortfolio(userId: string): Promise<Portfolio> {
    const resetPortfolio: Portfolio = {
      id: randomUUID(),
      userId,
      positions: [],
      totalValue: 100000,
      totalCost: 100000,
      totalGainLoss: 0,
      totalGainLossPercent: 0,
      cash: 100000,
      lastUpdate: new Date().toISOString(),
    };

    this.simulatedPortfolios.set(userId, resetPortfolio);
    return resetPortfolio;
  }

  async getTransactions(userId: string): Promise<Transaction[]> {
    return this.transactions.get(userId) || [];
  }

  async createTransaction(userId: string, transaction: InsertTransaction): Promise<Transaction> {
    const asset = this.marketAssets.get(transaction.symbol);
    if (!asset) {
      throw new Error("Asset not found");
    }

    const newTransaction: Transaction = {
      id: randomUUID(),
      portfolioId: "default-portfolio",
      ...transaction,
      total: transaction.quantity * transaction.price,
      timestamp: new Date().toISOString(),
    };

    const userTransactions = this.transactions.get(userId) || [];
    userTransactions.unshift(newTransaction);
    this.transactions.set(userId, userTransactions);

    const portfolio = await this.getPortfolio(userId);
    
    if (transaction.type === "BUY") {
      portfolio.cash -= newTransaction.total;
      
      const existingPosition = portfolio.positions.find(p => p.symbol === transaction.symbol);
      if (existingPosition) {
        const totalQuantity = existingPosition.quantity + transaction.quantity;
        const totalCost = (existingPosition.avgPrice * existingPosition.quantity) + newTransaction.total;
        existingPosition.quantity = totalQuantity;
        existingPosition.avgPrice = totalCost / totalQuantity;
        existingPosition.currentPrice = asset.price;
        existingPosition.totalValue = totalQuantity * asset.price;
        existingPosition.gainLoss = existingPosition.totalValue - totalCost;
        existingPosition.gainLossPercent = (existingPosition.gainLoss / totalCost) * 100;
      } else {
        portfolio.positions.push({
          id: randomUUID(),
          symbol: asset.symbol,
          name: asset.name,
          type: asset.type,
          quantity: transaction.quantity,
          avgPrice: transaction.price,
          currentPrice: asset.price,
          totalValue: transaction.quantity * asset.price,
          gainLoss: (asset.price - transaction.price) * transaction.quantity,
          gainLossPercent: ((asset.price - transaction.price) / transaction.price) * 100,
          lastUpdate: new Date().toISOString(),
        });
      }
    } else {
      portfolio.cash += newTransaction.total;
      
      const position = portfolio.positions.find(p => p.symbol === transaction.symbol);
      if (position) {
        position.quantity -= transaction.quantity;
        if (position.quantity <= 0) {
          portfolio.positions = portfolio.positions.filter(p => p.symbol !== transaction.symbol);
        } else {
          position.totalValue = position.quantity * asset.price;
          position.gainLoss = position.totalValue - (position.avgPrice * position.quantity);
          position.gainLossPercent = (position.gainLoss / (position.avgPrice * position.quantity)) * 100;
        }
      }
    }

    portfolio.totalValue = portfolio.cash + portfolio.positions.reduce((sum, p) => sum + p.totalValue, 0);
    portfolio.totalGainLoss = portfolio.totalValue - portfolio.totalCost;
    portfolio.totalGainLossPercent = (portfolio.totalGainLoss / portfolio.totalCost) * 100;
    portfolio.lastUpdate = new Date().toISOString();

    this.portfolios.set(userId, portfolio);

    return newTransaction;
  }

  async getAlerts(userId: string): Promise<Alert[]> {
    return Array.from(this.alerts.values()).filter(alert => alert.userId === userId);
  }

  async createAlert(userId: string, alert: InsertAlert): Promise<Alert> {
    const asset = this.marketAssets.get(alert.symbol);
    
    const newAlert: Alert = {
      id: randomUUID(),
      userId,
      ...alert,
      currentPrice: asset?.price || 0,
      enabled: true,
      triggered: false,
      createdAt: new Date().toISOString(),
    };

    this.alerts.set(newAlert.id, newAlert);
    return newAlert;
  }

  async updateAlert(id: string, enabled: boolean): Promise<Alert | undefined> {
    const alert = this.alerts.get(id);
    if (alert) {
      alert.enabled = enabled;
      this.alerts.set(id, alert);
    }
    return alert;
  }

  async deleteAlert(id: string): Promise<boolean> {
    return this.alerts.delete(id);
  }
}

export const storage = new MemStorage();
