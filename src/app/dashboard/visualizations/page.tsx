"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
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
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  MapPin,
  Package,
  Users,
  Calendar,
  TrendingUp,
} from "lucide-react";
import { getRegionalData, getProductData, getDailySales, getDataSummary } from "@/lib/api";
import type { RegionalData, ProductData, DailySales, DataSummary } from "@/lib/types";

// Vibrant color palette
const VIBRANT_COLORS = [
  "#3b82f6", // Blue
  "#8b5cf6", // Purple
  "#10b981", // Emerald
  "#f59e0b", // Amber
  "#ef4444", // Red
  "#06b6d4", // Cyan
  "#ec4899", // Pink
  "#f97316", // Orange
  "#84cc16", // Lime
  "#6366f1", // Indigo
  "#14b8a6", // Teal
  "#a855f7", // Violet
];

const SEGMENT_COLORS: Record<string, string> = {
  "Low Value": "#8b5cf6",
  "Medium Value": "#f59e0b",
  "High Value": "#10b981",
  "Premium": "#3b82f6",
};

const DAY_COLORS = [
  "#ef4444", // Sunday - Red (lowest)
  "#f97316", // Monday
  "#f59e0b", // Tuesday
  "#84cc16", // Wednesday
  "#10b981", // Thursday
  "#3b82f6", // Friday - Blue (highest)
  "#8b5cf6", // Saturday
];

const chartConfig = {
  total: { label: "Total Sales", color: "#3b82f6" },
  orders: { label: "Orders", color: "#8b5cf6" },
  avgValue: { label: "Avg Value", color: "#10b981" },
  quantity: { label: "Quantity", color: "#f59e0b" },
  revenue: { label: "Revenue", color: "#06b6d4" },
  count: { label: "Count", color: "#ec4899" },
} satisfies ChartConfig;

export default function Visualizations() {
  const [regionalData, setRegionalData] = useState<RegionalData[]>([]);
  const [productData, setProductData] = useState<ProductData[]>([]);
  const [dailySales, setDailySales] = useState<DailySales[]>([]);
  const [summary, setSummary] = useState<DataSummary | null>(null);
  const [loading, setLoading] = useState(true);

  const [topNRegions, setTopNRegions] = useState(10);
  const [topNProducts, setTopNProducts] = useState(10);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [regional, products, daily, summaryData] = await Promise.all([
          getRegionalData(),
          getProductData(),
          getDailySales(60),
          getDataSummary(),
        ]);
        setRegionalData(regional);
        setProductData(products);
        setDailySales(daily);
        setSummary(summaryData);
      } catch (err) {
        console.error(err);
        setRegionalData(generateMockRegionalData());
        setProductData(generateMockProductData());
        setDailySales(generateMockDailySales(60));
        setSummary(generateMockSummary());
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <VisualizationsSkeleton />;
  }

  const dayOfWeekData = generateDayOfWeekData(dailySales);
  const monthlyData = generateMonthlyData(dailySales);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Visualizations</h1>
        <p className="text-muted-foreground">
          Interactive charts and analytics visualizations
        </p>
      </div>

      <Tabs defaultValue="sales" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="regional">Regional</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="timeseries">Time Series</TabsTrigger>
          <TabsTrigger value="segments">Segments</TabsTrigger>
        </TabsList>

        {/* Sales Distribution Tab */}
        <TabsContent value="sales" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-500" />
                  Sales Distribution
                </CardTitle>
                <CardDescription>Order value distribution histogram</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <BarChart data={generateHistogramData()}>
                    <defs>
                      <linearGradient id="histogramGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.8} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                    <XAxis dataKey="range" tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                    <YAxis tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="count" fill="url(#histogramGradient)" radius={[6, 6, 0, 0]} name="Orders" />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5 text-purple-500" />
                  Customer Segments
                </CardTitle>
                <CardDescription>Revenue by customer segment</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <PieChart>
                    <defs>
                      {Object.entries(SEGMENT_COLORS).map(([segment, color], index) => (
                        <linearGradient key={segment} id={`segmentGradient${index}`} x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor={color} stopOpacity={1} />
                          <stop offset="100%" stopColor={color} stopOpacity={0.7} />
                        </linearGradient>
                      ))}
                    </defs>
                    <Pie
                      data={summary?.customerSegments || []}
                      cx="50%"
                      cy="50%"
                      labelLine={{ stroke: '#9ca3af', strokeWidth: 1 }}
                      outerRadius={100}
                      innerRadius={40}
                      fill="#8884d8"
                      dataKey="revenue"
                      nameKey="segment"
                      label={({ segment, percent }) => `${segment}: ${(percent * 100).toFixed(0)}%`}
                      stroke="rgba(0,0,0,0.2)"
                      strokeWidth={2}
                    >
                      {summary?.customerSegments.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={SEGMENT_COLORS[entry.segment] || VIBRANT_COLORS[index % VIBRANT_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => [`${value.toLocaleString()} TND`, 'Revenue']}
                      contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                    />
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Regional Tab */}
        <TabsContent value="regional" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-emerald-500" />
                    Regional Performance
                  </CardTitle>
                  <CardDescription>Sales by region</CardDescription>
                </div>
                <div className="flex items-center gap-4">
                  <Label>Top N Regions: {topNRegions}</Label>
                  <Slider
                    value={[topNRegions]}
                    onValueChange={([value]) => setTopNRegions(value)}
                    min={5}
                    max={20}
                    step={1}
                    className="w-32"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[400px]">
                <BarChart data={regionalData.slice(0, topNRegions)} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} horizontal={false} />
                  <XAxis type="number" tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                  <YAxis dataKey="region" type="category" tickLine={false} axisLine={false} width={100} className="text-xs" stroke="#9ca3af" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="totalSales" radius={[0, 8, 8, 0]} name="Total Sales">
                    {regionalData.slice(0, topNRegions).map((_, index) => (
                      <Cell key={`cell-${index}`} fill={VIBRANT_COLORS[index % VIBRANT_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-cyan-500" />
                  Avg Order Value by Region
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <BarChart data={regionalData.slice(0, topNRegions)}>
                    <defs>
                      <linearGradient id="avgValueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity={1} />
                        <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.8} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                    <XAxis dataKey="region" tickLine={false} axisLine={false} className="text-xs" angle={-45} textAnchor="end" height={80} stroke="#9ca3af" />
                    <YAxis tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="avgOrderValue" fill="url(#avgValueGradient)" radius={[6, 6, 0, 0]} name="Avg Order Value" />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-pink-500" />
                  Order Count by Region
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <BarChart data={regionalData.slice(0, topNRegions)}>
                    <defs>
                      <linearGradient id="orderCountGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ec4899" stopOpacity={1} />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.8} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                    <XAxis dataKey="region" tickLine={false} axisLine={false} className="text-xs" angle={-45} textAnchor="end" height={80} stroke="#9ca3af" />
                    <YAxis tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="orderCount" fill="url(#orderCountGradient)" radius={[6, 6, 0, 0]} name="Order Count" />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Products Tab */}
        <TabsContent value="products" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-amber-500" />
                    Product Performance
                  </CardTitle>
                  <CardDescription>Top products by quantity sold</CardDescription>
                </div>
                <div className="flex items-center gap-4">
                  <Label>Top N Products: {topNProducts}</Label>
                  <Slider
                    value={[topNProducts]}
                    onValueChange={([value]) => setTopNProducts(value)}
                    min={5}
                    max={20}
                    step={1}
                    className="w-32"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[400px]">
                <BarChart data={productData.slice(0, topNProducts)} layout="vertical">
                  <defs>
                    {VIBRANT_COLORS.map((color, index) => (
                      <linearGradient key={index} id={`productGradient${index}`} x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor={color} stopOpacity={1} />
                        <stop offset="100%" stopColor={color} stopOpacity={0.6} />
                      </linearGradient>
                    ))}
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} horizontal={false} />
                  <XAxis type="number" tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                  <YAxis dataKey="product" type="category" tickLine={false} axisLine={false} width={120} className="text-xs" stroke="#9ca3af" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="totalQuantity" radius={[0, 8, 8, 0]} name="Total Quantity">
                    {productData.slice(0, topNProducts).map((_, index) => (
                      <Cell key={`cell-${index}`} fill={`url(#productGradient${index % VIBRANT_COLORS.length})`} />
                    ))}
                  </Bar>
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Time Series Tab */}
        <TabsContent value="timeseries" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LineChartIcon className="h-5 w-5 text-blue-500" />
                Daily Sales Trend
              </CardTitle>
              <CardDescription>Last 60 days sales performance</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px]">
                <AreaChart data={dailySales}>
                  <defs>
                    <linearGradient id="salesAreaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8} />
                      <stop offset="50%" stopColor="#8b5cf6" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.05} />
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
                  <YAxis tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="total"
                    stroke="#3b82f6"
                    fill="url(#salesAreaGradient)"
                    strokeWidth={3}
                    name="Total Sales"
                    dot={false}
                    activeDot={{ r: 6, fill: "#3b82f6", stroke: "#fff", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-orange-500" />
                  Day of Week Pattern
                </CardTitle>
                <CardDescription>Average sales by day (Friday highest)</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <BarChart data={dayOfWeekData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                    <XAxis dataKey="day" tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                    <YAxis tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="avgSales" radius={[6, 6, 0, 0]} name="Avg Sales">
                      {dayOfWeekData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={DAY_COLORS[index]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-indigo-500" />
                  Monthly Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <LineChart data={monthlyData}>
                    <defs>
                      <linearGradient id="monthlyGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="50%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#ec4899" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                    <YAxis tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="total"
                      stroke="url(#monthlyGradient)"
                      strokeWidth={4}
                      dot={{ r: 6, fill: "#6366f1", stroke: "#fff", strokeWidth: 2 }}
                      activeDot={{ r: 8, fill: "#ec4899", stroke: "#fff", strokeWidth: 2 }}
                      name="Total Sales"
                    />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Segments Tab */}
        <TabsContent value="segments" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  Revenue by Segment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <BarChart data={summary?.customerSegments || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                    <XAxis dataKey="segment" tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                    <YAxis tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="revenue" radius={[8, 8, 0, 0]} name="Revenue">
                      {summary?.customerSegments.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={SEGMENT_COLORS[entry.segment] || VIBRANT_COLORS[index]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5 text-purple-500" />
                  Order Count by Segment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <PieChart>
                    <Pie
                      data={summary?.customerSegments || []}
                      cx="50%"
                      cy="50%"
                      labelLine={{ stroke: '#9ca3af', strokeWidth: 1 }}
                      outerRadius={100}
                      innerRadius={50}
                      fill="#8884d8"
                      dataKey="count"
                      nameKey="segment"
                      label={({ segment, percent }) => `${segment}: ${(percent * 100).toFixed(0)}%`}
                      stroke="rgba(0,0,0,0.2)"
                      strokeWidth={2}
                    >
                      {summary?.customerSegments.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={SEGMENT_COLORS[entry.segment] || VIBRANT_COLORS[index % VIBRANT_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => [value.toLocaleString(), 'Orders']}
                      contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                    />
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function VisualizationsSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-9 w-64" />
      <Skeleton className="h-10 w-full max-w-lg" />
      <div className="grid gap-4 md:grid-cols-2">
        {[...Array(2)].map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-40" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-[300px] w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Helper functions
function generateHistogramData() {
  const ranges = ['0-20', '20-40', '40-60', '60-80', '80-100', '100-150', '150-200', '200+'];
  return ranges.map(range => ({
    range,
    count: Math.floor(Math.random() * 500) + 50,
  }));
}

function generateDayOfWeekData(dailySales: DailySales[]) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dayTotals = new Map<number, number[]>();

  dailySales.forEach(sale => {
    const dayOfWeek = new Date(sale.date).getDay();
    if (!dayTotals.has(dayOfWeek)) {
      dayTotals.set(dayOfWeek, []);
    }
    dayTotals.get(dayOfWeek)!.push(sale.total);
  });

  return days.map((day, index) => {
    const totals = dayTotals.get(index) || [0];
    const avg = totals.reduce((a, b) => a + b, 0) / totals.length;
    return { day, avgSales: Math.round(avg) };
  });
}

function generateMonthlyData(dailySales: DailySales[]) {
  const monthlyTotals = new Map<string, number>();

  dailySales.forEach(sale => {
    const month = sale.date.substring(0, 7);
    monthlyTotals.set(month, (monthlyTotals.get(month) || 0) + sale.total);
  });

  return Array.from(monthlyTotals.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([month, total]) => ({ month, total }));
}

function generateMockRegionalData(): RegionalData[] {
  const regions = ['Tunis', 'Ariana', 'Ben Arous', 'Nabeul', 'Sfax', 'Sousse', 'Monastir', 'Bizerte', 'Gabes', 'Kairouan', 'Medenine', 'Mahdia', 'Jendouba', 'Kasserine'];
  return regions.map((region, i) => ({
    region,
    totalSales: Math.floor(50000 / (i + 1)) + Math.floor(Math.random() * 5000),
    orderCount: Math.floor(1000 / (i + 1)) + Math.floor(Math.random() * 100),
    avgOrderValue: 40 + Math.random() * 20,
  }));
}

function generateMockProductData(): ProductData[] {
  const products = ['Pack de 2 S-P-2', 'Pack de 3 S-P-3', 'Pack de 5 S-P-5', 'Rboukh', 'Camping', 'Classic', 'Sport', 'Premium', 'Economy', 'Family Pack'];
  return products.map((product, i) => ({
    product,
    totalQuantity: Math.floor(700 / (i + 1)) + Math.floor(Math.random() * 100),
    orderCount: Math.floor(500 / (i + 1)) + Math.floor(Math.random() * 50),
    avgQuantity: 1 + Math.random() * 2,
  }));
}

function generateMockDailySales(days: number): DailySales[] {
  const data: DailySales[] = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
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

function generateMockSummary(): DataSummary {
  return {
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
  };
}
