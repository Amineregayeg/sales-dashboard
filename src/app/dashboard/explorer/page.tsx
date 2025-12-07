"use client";

import { useEffect, useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Search,
  Download,
  Filter,
  CalendarIcon,
  RefreshCw,
} from "lucide-react";
import { format } from "date-fns";
import { getOrders, getRegions, getSegments } from "@/lib/api";
import type { SalesOrder, FilterOptions } from "@/lib/types";

export default function DataExplorer() {
  const [orders, setOrders] = useState<SalesOrder[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<SalesOrder[]>([]);
  const [regions, setRegions] = useState<string[]>([]);
  const [segments, setSegments] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedSegments, setSelectedSegments] = useState<string[]>([]);
  const [minValue, setMinValue] = useState<string>("");
  const [maxValue, setMaxValue] = useState<string>("");
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  });
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [ordersData, regionsData, segmentsData] = await Promise.all([
          getOrders(),
          getRegions(),
          getSegments(),
        ]);
        setOrders(ordersData);
        setFilteredOrders(ordersData);
        setRegions(regionsData);
        setSegments(segmentsData);
      } catch (err) {
        console.error(err);
        // Use mock data
        const mockOrders = generateMockOrders(100);
        setOrders(mockOrders);
        setFilteredOrders(mockOrders);
        setRegions(['Tunis', 'Ariana', 'Ben Arous', 'Nabeul', 'Sfax', 'Sousse', 'Monastir', 'Bizerte', 'Gabes', 'Kairouan']);
        setSegments(['Low Value', 'Medium Value', 'High Value', 'Premium']);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Apply filters
  useEffect(() => {
    let filtered = [...orders];

    if (selectedRegions.length > 0) {
      filtered = filtered.filter(o => selectedRegions.includes(o.gouvernorat));
    }

    if (selectedSegments.length > 0) {
      filtered = filtered.filter(o => selectedSegments.includes(o.customerSegment));
    }

    if (minValue) {
      filtered = filtered.filter(o => o.total >= parseFloat(minValue));
    }

    if (maxValue) {
      filtered = filtered.filter(o => o.total <= parseFloat(maxValue));
    }

    if (dateRange.from) {
      filtered = filtered.filter(o => new Date(o.dateCreation) >= dateRange.from!);
    }

    if (dateRange.to) {
      filtered = filtered.filter(o => new Date(o.dateCreation) <= dateRange.to!);
    }

    if (searchTerm) {
      filtered = filtered.filter(o =>
        o.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.gouvernorat.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.articles.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredOrders(filtered);
  }, [orders, selectedRegions, selectedSegments, minValue, maxValue, dateRange, searchTerm]);

  // Summary stats
  const stats = useMemo(() => {
    const totalRevenue = filteredOrders.reduce((sum, o) => sum + o.total, 0);
    const avgOrder = filteredOrders.length > 0 ? totalRevenue / filteredOrders.length : 0;
    return {
      count: filteredOrders.length,
      totalRevenue,
      avgOrder,
      percentOfTotal: orders.length > 0 ? (filteredOrders.length / orders.length * 100) : 0,
    };
  }, [filteredOrders, orders]);

  const handleExport = () => {
    const csv = [
      ['ID', 'Client', 'Region', 'Segment', 'Total', 'Articles', 'Date'].join(','),
      ...filteredOrders.map(o =>
        [o.id, o.client, o.gouvernorat, o.customerSegment, o.total, `"${o.articles}"`, o.dateCreation].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales_data_${format(new Date(), 'yyyyMMdd_HHmmss')}.csv`;
    a.click();
  };

  const resetFilters = () => {
    setSelectedRegions([]);
    setSelectedSegments([]);
    setMinValue("");
    setMaxValue("");
    setDateRange({ from: undefined, to: undefined });
    setSearchTerm("");
  };

  if (loading) {
    return <ExplorerSkeleton />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Data Explorer</h1>
          <p className="text-muted-foreground">
            Filter, search, and export sales data
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={resetFilters}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Filter Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{stats.count.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Filtered Orders</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{stats.totalRevenue.toLocaleString()} TND</div>
            <p className="text-xs text-muted-foreground">Total Revenue</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{stats.avgOrder.toFixed(2)} TND</div>
            <p className="text-xs text-muted-foreground">Avg Order Value</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{stats.percentOfTotal.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Of Total Data</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Search */}
            <div className="space-y-2">
              <Label>Search</Label>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>

            {/* Date Range */}
            <div className="space-y-2">
              <Label>Date Range</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateRange.from ? (
                      dateRange.to ? (
                        <>
                          {format(dateRange.from, "LLL dd")} - {format(dateRange.to, "LLL dd")}
                        </>
                      ) : (
                        format(dateRange.from, "LLL dd, yyyy")
                      )
                    ) : (
                      <span className="text-muted-foreground">Pick a date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    selected={{ from: dateRange.from, to: dateRange.to }}
                    onSelect={(range) => setDateRange({ from: range?.from, to: range?.to })}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Min Value */}
            <div className="space-y-2">
              <Label>Min Value (TND)</Label>
              <Input
                type="number"
                placeholder="0"
                value={minValue}
                onChange={(e) => setMinValue(e.target.value)}
              />
            </div>

            {/* Max Value */}
            <div className="space-y-2">
              <Label>Max Value (TND)</Label>
              <Input
                type="number"
                placeholder="1000"
                value={maxValue}
                onChange={(e) => setMaxValue(e.target.value)}
              />
            </div>
          </div>

          {/* Region & Segment Filters */}
          <div className="grid gap-4 md:grid-cols-2 mt-4">
            <div className="space-y-2">
              <Label>Regions</Label>
              <ScrollArea className="h-32 rounded-md border p-2">
                <div className="space-y-2">
                  {regions.map((region) => (
                    <div key={region} className="flex items-center space-x-2">
                      <Checkbox
                        id={`region-${region}`}
                        checked={selectedRegions.includes(region)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedRegions([...selectedRegions, region]);
                          } else {
                            setSelectedRegions(selectedRegions.filter(r => r !== region));
                          }
                        }}
                      />
                      <label htmlFor={`region-${region}`} className="text-sm cursor-pointer">
                        {region}
                      </label>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>

            <div className="space-y-2">
              <Label>Customer Segments</Label>
              <div className="flex flex-wrap gap-2">
                {segments.map((segment) => (
                  <Badge
                    key={segment}
                    variant={selectedSegments.includes(segment) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => {
                      if (selectedSegments.includes(segment)) {
                        setSelectedSegments(selectedSegments.filter(s => s !== segment));
                      } else {
                        setSelectedSegments([...selectedSegments, segment]);
                      }
                    }}
                  >
                    {segment}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card>
        <CardHeader>
          <CardTitle>Results</CardTitle>
          <CardDescription>
            Showing {filteredOrders.length.toLocaleString()} of {orders.length.toLocaleString()} orders
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead>Segment</TableHead>
                  <TableHead>Articles</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.slice(0, 100).map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>#{order.client}</TableCell>
                    <TableCell>{order.gouvernorat}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">
                        {order.customerSegment}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate" title={order.articles}>
                      {order.articles}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {order.total.toFixed(2)} TND
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {new Date(order.dateCreation).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
          {filteredOrders.length > 100 && (
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Showing first 100 results. Export to CSV for full data.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ExplorerSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-9 w-64" />
      <div className="grid gap-4 md:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardContent className="pt-6">
              <Skeleton className="h-8 w-24 mb-1" />
              <Skeleton className="h-3 w-20" />
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardContent className="pt-6">
          <Skeleton className="h-[200px] w-full" />
        </CardContent>
      </Card>
    </div>
  );
}

function generateMockOrders(count: number): SalesOrder[] {
  const regions = ['Tunis', 'Ariana', 'Ben Arous', 'Nabeul', 'Sfax', 'Sousse', 'Monastir', 'Bizerte', 'Gabes', 'Kairouan'];
  const segments = ['Low Value', 'Medium Value', 'High Value', 'Premium'];
  const products = ['Pack de 2 S-P-2', 'Pack de 3 S-P-3', 'Pack de 5 S-P-5', 'Rboukh', 'Camping'];

  return [...Array(count)].map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 180));
    return {
      id: count - i,
      client: `${count - i}`,
      gouvernorat: regions[Math.floor(Math.random() * regions.length)],
      total: Math.floor(Math.random() * 200) + 20,
      articles: products[Math.floor(Math.random() * products.length)],
      nombreArticles: Math.floor(Math.random() * 5) + 1,
      dateCreation: date.toISOString(),
      customerSegment: segments[Math.floor(Math.random() * segments.length)],
      month: date.getMonth() + 1,
      dayOfWeek: date.getDay(),
      quarter: Math.ceil((date.getMonth() + 1) / 3),
    };
  });
}
