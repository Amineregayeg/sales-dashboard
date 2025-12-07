export interface SalesOrder {
  id: number;
  client: string;
  gouvernorat: string;
  total: number;
  articles: string;
  nombreArticles: number;
  dateCreation: string;
  customerSegment: string;
  month: number;
  dayOfWeek: number;
  quarter: number;
}

export interface RegionalData {
  region: string;
  totalSales: number;
  orderCount: number;
  avgOrderValue: number;
}

export interface ProductData {
  product: string;
  totalQuantity: number;
  orderCount: number;
  avgQuantity: number;
}

export interface DailySales {
  date: string;
  total: number;
  orderCount: number;
}

export interface ModelMetrics {
  name: string;
  mae: number;
  rmse: number;
  r2: number;
}

export interface ForecastData {
  date: string;
  predicted: number;
  dayOfWeek: string;
}

export interface TrainingConfig {
  testSize: number;
  randomState: number;
  models: string[];
}

export interface TrainingResult {
  metrics: ModelMetrics[];
  bestModel: string;
  featureImportance: { feature: string; importance: number }[];
  predictions: { actual: number; predicted: number }[];
}

export interface ForecastConfig {
  horizon: number;
  method: 'exponential_smoothing' | 'moving_average' | 'linear_trend';
}

export interface ForecastResult {
  predictions: ForecastData[];
  historical: { date: string; total: number }[];
  totalPredicted: number;
  avgDaily: number;
  minPredicted: number;
  maxPredicted: number;
  lastDataDate: string;
  baseAverage: number;
}

export interface DataSummary {
  totalOrders: number;
  totalRevenue: number;
  avgOrderValue: number;
  uniqueRegions: number;
  uniqueProducts: number;
  dateRange: {
    start: string;
    end: string;
  };
  customerSegments: {
    segment: string;
    count: number;
    revenue: number;
  }[];
}

export interface FilterOptions {
  dateRange?: { start: string; end: string };
  regions?: string[];
  segments?: string[];
  minValue?: number;
  maxValue?: number;
}
