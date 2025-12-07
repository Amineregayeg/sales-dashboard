import type {
  SalesOrder,
  DataSummary,
  RegionalData,
  ProductData,
  DailySales,
  TrainingConfig,
  TrainingResult,
  ForecastConfig,
  ForecastResult,
  FilterOptions,
} from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Data endpoints
export async function getDataSummary(): Promise<DataSummary> {
  return fetchAPI<DataSummary>('/api/data/summary');
}

export async function getOrders(filters?: FilterOptions): Promise<SalesOrder[]> {
  const params = new URLSearchParams();
  if (filters?.dateRange?.start) params.append('start_date', filters.dateRange.start);
  if (filters?.dateRange?.end) params.append('end_date', filters.dateRange.end);
  if (filters?.regions?.length) params.append('regions', filters.regions.join(','));
  if (filters?.segments?.length) params.append('segments', filters.segments.join(','));
  if (filters?.minValue !== undefined) params.append('min_value', filters.minValue.toString());
  if (filters?.maxValue !== undefined) params.append('max_value', filters.maxValue.toString());

  return fetchAPI<SalesOrder[]>(`/api/data/orders?${params.toString()}`);
}

export async function getRegionalData(): Promise<RegionalData[]> {
  return fetchAPI<RegionalData[]>('/api/data/regional');
}

export async function getProductData(): Promise<ProductData[]> {
  return fetchAPI<ProductData[]>('/api/data/products');
}

export async function getDailySales(days?: number): Promise<DailySales[]> {
  const params = days ? `?days=${days}` : '';
  return fetchAPI<DailySales[]>(`/api/data/daily-sales${params}`);
}

export async function getRegions(): Promise<string[]> {
  return fetchAPI<string[]>('/api/data/regions');
}

export async function getSegments(): Promise<string[]> {
  return fetchAPI<string[]>('/api/data/segments');
}

// Training endpoints
export async function trainModels(config: TrainingConfig): Promise<TrainingResult> {
  return fetchAPI<TrainingResult>('/api/train', {
    method: 'POST',
    body: JSON.stringify(config),
  });
}

// Forecasting endpoints
export async function generateForecast(config: ForecastConfig): Promise<ForecastResult> {
  return fetchAPI<ForecastResult>('/api/forecast', {
    method: 'POST',
    body: JSON.stringify(config),
  });
}

export async function getRegionalForecast(): Promise<{ region: string; predicted: number }[]> {
  return fetchAPI<{ region: string; predicted: number }[]>('/api/forecast/regional');
}

export async function getProductForecast(): Promise<{ product: string; predicted: number }[]> {
  return fetchAPI<{ product: string; predicted: number }[]>('/api/forecast/products');
}

// Insights endpoints
export async function getInsights(): Promise<{
  keyFindings: { title: string; description: string; impact: string }[];
  recommendations: { title: string; current: string; opportunity: string; action: string; expectedImpact: string }[];
}> {
  return fetchAPI('/api/insights');
}
