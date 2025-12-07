"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
} from "recharts";
import {
  DollarSign,
  ShoppingCart,
  TrendingUp,
  MapPin,
  Package,
  Users,
  Calendar,
  AlertCircle,
} from "lucide-react";
import { getDataSummary, getDailySales, getRegionalData, getOrders } from "@/lib/api";
import type { DataSummary, DailySales, RegionalData, SalesOrder } from "@/lib/types";

// Vibrant color palette
const CHART_COLORS = {
  primary: "#3b82f6",      // Blue
  secondary: "#8b5cf6",    // Purple
  success: "#10b981",      // Emerald
  warning: "#f59e0b",      // Amber
  danger: "#ef4444",       // Red
  info: "#06b6d4",         // Cyan
  pink: "#ec4899",         // Pink
  orange: "#f97316",       // Orange
};

const REGION_COLORS = [
  "#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444",
  "#06b6d4", "#ec4899", "#f97316", "#84cc16", "#6366f1"
];

const chartConfig = {
  total: {
    label: "Sales",
    color: CHART_COLORS.primary,
  },
  orders: {
    label: "Orders",
    color: CHART_COLORS.secondary,
  },
  totalSales: {
    label: "Total Sales",
    color: CHART_COLORS.primary,
  },
} satisfies ChartConfig;

export default function DashboardOverview() {
  const [summary, setSummary] = useState<DataSummary | null>(null);
  const [dailySales, setDailySales] = useState<DailySales[]>([]);
  const [regionalData, setRegionalData] = useState<RegionalData[]>([]);
  const [recentOrders, setRecentOrders] = useState<SalesOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [summaryData, dailyData, regionalDataResult, ordersData] = await Promise.all([
          getDataSummary(),
          getDailySales(30),
          getRegionalData(),
          getOrders(),
        ]);
        setSummary(summaryData);
        setDailySales(dailyData);
        setRegionalData(regionalDataResult.slice(0, 10));
        setRecentOrders(ordersData.slice(0, 10));
      } catch (err) {
        setError("Failed to fetch data. Please ensure the backend server is running.");
        console.error(err);
        // Set mock data for demo purposes
        setSummary({
          totalOrders: 2573,
          totalRevenue: 118096,
          avgOrderValue: 45.9,
          uniqueRegions: 24,
          uniqueProducts: 28,
          dateRange: { start: "2025-03-01", end: "2025-09-30" },
          customerSegments: [
            { segment: "Low Value", count: 1158, revenue: 14172 },
            { segment: "Medium Value", count: 900, revenue: 29524 },
            { segment: "High Value", count: 463, revenue: 41347 },
            { segment: "Premium", count: 52, revenue: 33053 },
          ],
        });
        setDailySales(generateMockDailySales());
        setRegionalData(generateMockRegionalData());
        setRecentOrders(generateMockOrders());
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <DashboardSkeleton />;
  }

  const segmentColors: Record<string, string> = {
    "Premium": CHART_COLORS.primary,
    "High Value": CHART_COLORS.success,
    "Medium Value": CHART_COLORS.warning,
    "Low Value": CHART_COLORS.secondary,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground">
          Sales analytics and key performance indicators
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Connection Error</AlertTitle>
          <AlertDescription>
            {error} Showing demo data.
          </AlertDescription>
        </Alert>
      )}

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {summary?.totalRevenue.toLocaleString()} TND
            </div>
            <p className="text-xs text-muted-foreground">
              From {summary?.totalOrders.toLocaleString()} orders
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              {summary?.totalOrders.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Avg: {summary?.avgOrderValue.toFixed(2)} TND/order
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Regions</CardTitle>
            <MapPin className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{summary?.uniqueRegions}</div>
            <p className="text-xs text-muted-foreground">
              Tunisian gouvernorats
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Products</CardTitle>
            <Package className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">{summary?.uniqueProducts}</div>
            <p className="text-xs text-muted-foreground">
              Unique products tracked
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Daily Sales Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-500" />
              Daily Sales Trend
            </CardTitle>
            <CardDescription>Last 30 days sales performance</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px]">
              <AreaChart data={dailySales}>
                <defs>
                  <linearGradient id="fillTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="50%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  className="text-xs"
                  stroke="#9ca3af"
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}`}
                  className="text-xs"
                  stroke="#9ca3af"
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#3b82f6"
                  fill="url(#fillTotal)"
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 6, fill: "#3b82f6", stroke: "#fff", strokeWidth: 2 }}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Regional Performance Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-purple-500" />
              Top Regions by Revenue
            </CardTitle>
            <CardDescription>Top 10 performing regions</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px]">
              <BarChart data={regionalData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} horizontal={false} />
                <XAxis
                  type="number"
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value.toLocaleString()}`}
                  className="text-xs"
                  stroke="#9ca3af"
                />
                <YAxis
                  dataKey="region"
                  type="category"
                  tickLine={false}
                  axisLine={false}
                  className="text-xs"
                  width={80}
                  stroke="#9ca3af"
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="totalSales"
                  radius={[0, 6, 6, 0]}
                  name="Total Sales"
                >
                  {regionalData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={REGION_COLORS[index % REGION_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats & Recent Orders */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Customer Segments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-cyan-500" />
              Customer Segments
            </CardTitle>
            <CardDescription>Revenue by customer tier</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {summary?.customerSegments.map((segment) => (
                <div key={segment.segment} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: segmentColors[segment.segment] || CHART_COLORS.info }}
                      />
                      <span className="text-sm font-medium">{segment.segment}</span>
                    </div>
                    <span className="font-bold" style={{ color: segmentColors[segment.segment] }}>
                      {segment.revenue.toLocaleString()} TND
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-500"
                      style={{
                        width: `${(segment.revenue / (summary?.totalRevenue || 1)) * 100}%`,
                        backgroundColor: segmentColors[segment.segment] || CHART_COLORS.info
                      }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">{segment.count} orders</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-pink-500" />
              Recent Orders
            </CardTitle>
            <CardDescription>Latest 10 transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead>Segment</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">#{order.client}</TableCell>
                    <TableCell>{order.gouvernorat}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="text-xs"
                        style={{
                          borderColor: segmentColors[order.customerSegment] || CHART_COLORS.info,
                          color: segmentColors[order.customerSegment] || CHART_COLORS.info
                        }}
                      >
                        {order.customerSegment}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium text-emerald-600">
                      {order.total.toFixed(2)} TND
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-9 w-64 mb-2" />
        <Skeleton className="h-5 w-96" />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <Skeleton className="h-4 w-24" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-32 mb-1" />
              <Skeleton className="h-3 w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-40" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-[300px] w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-40" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-[300px] w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Mock data generators for demo
function generateMockDailySales(): DailySales[] {
  const data: DailySales[] = [];
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split('T')[0],
      total: Math.floor(Math.random() * 3000) + 500,
      orderCount: Math.floor(Math.random() * 50) + 10,
    });
  }
  return data;
}

function generateMockRegionalData(): RegionalData[] {
  const regions = ['Tunis', 'Ariana', 'Ben Arous', 'Nabeul', 'Sfax', 'Sousse', 'Monastir', 'Bizerte', 'Gabes', 'Kairouan'];
  return regions.map((region, i) => ({
    region,
    totalSales: Math.floor(50000 / (i + 1)) + Math.floor(Math.random() * 5000),
    orderCount: Math.floor(1000 / (i + 1)) + Math.floor(Math.random() * 100),
    avgOrderValue: 40 + Math.random() * 20,
  }));
}

function generateMockOrders(): SalesOrder[] {
  const regions = ['Tunis', 'Ariana', 'Ben Arous', 'Nabeul', 'Sfax'];
  const segments = ['Low Value', 'Medium Value', 'High Value', 'Premium'];
  return [...Array(10)].map((_, i) => ({
    id: 2573 - i,
    client: `${2573 - i}`,
    gouvernorat: regions[Math.floor(Math.random() * regions.length)],
    total: Math.floor(Math.random() * 200) + 20,
    articles: 'Product 1',
    nombreArticles: Math.floor(Math.random() * 5) + 1,
    dateCreation: new Date().toISOString(),
    customerSegment: segments[Math.floor(Math.random() * segments.length)],
    month: new Date().getMonth() + 1,
    dayOfWeek: new Date().getDay(),
    quarter: Math.ceil((new Date().getMonth() + 1) / 3),
  }));
}
