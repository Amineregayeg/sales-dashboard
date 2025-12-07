"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  BarChart3,
  Brain,
  TrendingUp,
  MapPin,
  Package,
  Users,
  ArrowRight,
  CheckCircle,
  Database,
  Sparkles,
  LineChart,
  PieChart,
  Activity,
  Target,
  Zap,
  Shield,
  Globe,
} from "lucide-react";
import { useEffect, useState } from "react";

// Animated counter component
function AnimatedCounter({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Image
              src="https://cloudtiktak.com/media/static/company/Transparent_Background_Kkh71In.png"
              alt="Tarkiba Logo"
              width={120}
              height={40}
              className="h-10 w-auto"
            />
            <Badge variant="secondary" className="ml-2">Analytics</Badge>
          </div>
          <div className="flex items-center gap-4">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </Link>
            <Link href="#metrics" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Metrics
            </Link>
            <Link href="/dashboard">
              <Button>Open Dashboard</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-chart-1/10" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4" variant="outline">
              <Sparkles className="w-3 h-3 mr-1" />
              AI-Powered Analytics Platform
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
              Sales Forecasting &<br />Customer Behavior Analysis
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Transform your sales data into actionable insights. Predict future trends,
              understand customer behavior, and optimize your business strategy with ML-powered analytics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/dashboard">
                <Button size="lg" className="gap-2">
                  View Dashboard <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              <Card className="bg-card/50 backdrop-blur">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-primary">
                    <AnimatedCounter end={118096} suffix=" TND" />
                  </div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-chart-2">
                    <AnimatedCounter end={2573} />
                  </div>
                  <p className="text-sm text-muted-foreground">Orders Analyzed</p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-chart-3">
                    <AnimatedCounter end={24} />
                  </div>
                  <p className="text-sm text-muted-foreground">Regions Covered</p>
                </CardContent>
              </Card>
              <Card className="bg-card/50 backdrop-blur">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-chart-4">
                    <AnimatedCounter end={72} suffix="%" />
                  </div>
                  <p className="text-sm text-muted-foreground">Model Accuracy</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Features</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Comprehensive Analytics Suite
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to understand your sales data and make data-driven decisions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="group hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Data Analytics</CardTitle>
                <CardDescription>
                  Comprehensive exploratory data analysis with 11+ interactive visualizations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Sales distribution analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Customer segmentation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Time series trends
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4 group-hover:bg-chart-2/20 transition-colors">
                  <Brain className="w-6 h-6 text-chart-2" />
                </div>
                <CardTitle>ML Predictions</CardTitle>
                <CardDescription>
                  3 trained machine learning models with 72% prediction accuracy
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Random Forest Regressor
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Gradient Boosting
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Linear Regression
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center mb-4 group-hover:bg-chart-3/20 transition-colors">
                  <TrendingUp className="w-6 h-6 text-chart-3" />
                </div>
                <CardTitle>Time Series Forecasting</CardTitle>
                <CardDescription>
                  30-day sales predictions with seasonal decomposition
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Exponential Smoothing
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Moving Average
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    85% backtesting accuracy
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-chart-4/10 flex items-center justify-center mb-4 group-hover:bg-chart-4/20 transition-colors">
                  <MapPin className="w-6 h-6 text-chart-4" />
                </div>
                <CardTitle>Regional Analysis</CardTitle>
                <CardDescription>
                  Complete coverage of 24 Tunisian gouvernorats
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Regional performance breakdown
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Geographic concentration
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Regional forecasts
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-chart-5/10 flex items-center justify-center mb-4 group-hover:bg-chart-5/20 transition-colors">
                  <Package className="w-6 h-6 text-chart-5" />
                </div>
                <CardTitle>Product Insights</CardTitle>
                <CardDescription>
                  Track and forecast 28 unique products
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Top performers analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Quantity predictions
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Multi-product orders
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:border-primary/50">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Customer Segmentation</CardTitle>
                <CardDescription>
                  4-tier customer classification system
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Low, Medium, High, Premium
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Behavior patterns
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-chart-2" />
                    Revenue contribution
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator />

      {/* How It Works Section with Screenshots */}
      <section id="how-it-works" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">How It Works</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore the Dashboard
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Navigate through powerful analytics tools designed for business intelligence
            </p>
          </div>

          <Tabs defaultValue="home" className="max-w-5xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-7 mb-8">
              <TabsTrigger value="home">Home</TabsTrigger>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="explorer">Explorer</TabsTrigger>
              <TabsTrigger value="visualizations">Charts</TabsTrigger>
              <TabsTrigger value="training">Training</TabsTrigger>
              <TabsTrigger value="forecasting">Forecast</TabsTrigger>
              <TabsTrigger value="insights">Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="home" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Dashboard Home
                  </CardTitle>
                  <CardDescription>
                    Welcome screen with feature overview, quick statistics, and getting started guide
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg overflow-hidden border">
                    <Image
                      src="/dashboard_home-2025-12-02T08-45-42-877Z.png"
                      alt="Dashboard Home"
                      width={1200}
                      height={800}
                      className="w-full h-auto"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="overview" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="w-5 h-5" />
                    Data Overview
                  </CardTitle>
                  <CardDescription>
                    Dataset information, financial metrics, column details, and statistical summary
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg overflow-hidden border">
                    <Image
                      src="/dashboard_data_overview-2025-12-02T08-46-09-079Z.png"
                      alt="Data Overview"
                      width={1200}
                      height={800}
                      className="w-full h-auto"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="explorer" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Data Explorer
                  </CardTitle>
                  <CardDescription>
                    Advanced filtering by date, region, segment, and value with real-time results
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg overflow-hidden border">
                    <Image
                      src="/dashboard_data_explorer-2025-12-02T08-46-24-920Z.png"
                      alt="Data Explorer"
                      width={1200}
                      height={800}
                      className="w-full h-auto"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="visualizations" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5" />
                    Visualizations
                  </CardTitle>
                  <CardDescription>
                    8 interactive visualization types: sales distribution, regional, product, time series, and more
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg overflow-hidden border">
                    <Image
                      src="/dashboard_visualizations-2025-12-02T08-46-39-441Z.png"
                      alt="Visualizations"
                      width={1200}
                      height={800}
                      className="w-full h-auto"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="training" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-5 h-5" />
                    Model Training
                  </CardTitle>
                  <CardDescription>
                    Train and compare ML models with configurable parameters and performance metrics
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg overflow-hidden border">
                    <Image
                      src="/dashboard_model_training-2025-12-02T08-46-51-732Z.png"
                      alt="Model Training"
                      width={1200}
                      height={800}
                      className="w-full h-auto"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="forecasting" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <LineChart className="w-5 h-5" />
                    Forecasting
                  </CardTitle>
                  <CardDescription>
                    Generate 7-90 day forecasts with multiple methods and detailed predictions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg overflow-hidden border">
                    <Image
                      src="/dashboard_forecasting-2025-12-02T08-47-04-708Z.png"
                      alt="Forecasting"
                      width={1200}
                      height={800}
                      className="w-full h-auto"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="insights" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Insights & Recommendations
                  </CardTitle>
                  <CardDescription>
                    AI-generated business insights with strategic recommendations for growth
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg overflow-hidden border">
                    <Image
                      src="/dashboard_insights-2025-12-02T08-47-17-436Z.png"
                      alt="Insights"
                      width={1200}
                      height={800}
                      className="w-full h-auto"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Separator />

      {/* Metrics Section */}
      <section id="metrics" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Platform Metrics</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Proven Results
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real metrics from analyzing Tunisian e-commerce data
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-5xl font-bold text-primary mb-2">118,096</div>
                <div className="text-lg font-medium mb-1">TND Revenue Analyzed</div>
                <p className="text-sm text-muted-foreground">Total revenue from 7-month dataset</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-5xl font-bold text-chart-2 mb-2">2,573</div>
                <div className="text-lg font-medium mb-1">Orders Processed</div>
                <p className="text-sm text-muted-foreground">Complete transaction records</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-5xl font-bold text-chart-3 mb-2">72%</div>
                <div className="text-lg font-medium mb-1">Model Accuracy</div>
                <p className="text-sm text-muted-foreground">Random Forest R² score</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-5xl font-bold text-chart-4 mb-2">30</div>
                <div className="text-lg font-medium mb-1">Day Forecast</div>
                <p className="text-sm text-muted-foreground">Future sales prediction horizon</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-5xl font-bold text-chart-5 mb-2">24</div>
                <div className="text-lg font-medium mb-1">Regions Covered</div>
                <p className="text-sm text-muted-foreground">All Tunisian gouvernorats</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-5xl font-bold text-primary mb-2">85%</div>
                <div className="text-lg font-medium mb-1">Backtesting Accuracy</div>
                <p className="text-sm text-muted-foreground">Historical validation score</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator />

      {/* Technology Stack */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Technology</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Built with Modern Stack
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Enterprise-grade technologies for reliable analytics
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            <Badge variant="secondary" className="text-sm py-2 px-4">
              <Globe className="w-4 h-4 mr-2" />
              Next.js
            </Badge>
            <Badge variant="secondary" className="text-sm py-2 px-4">
              Python
            </Badge>
            <Badge variant="secondary" className="text-sm py-2 px-4">
              FastAPI
            </Badge>
            <Badge variant="secondary" className="text-sm py-2 px-4">
              scikit-learn
            </Badge>
            <Badge variant="secondary" className="text-sm py-2 px-4">
              pandas
            </Badge>
            <Badge variant="secondary" className="text-sm py-2 px-4">
              Recharts
            </Badge>
            <Badge variant="secondary" className="text-sm py-2 px-4">
              shadcn/ui
            </Badge>
            <Badge variant="secondary" className="text-sm py-2 px-4">
              Tailwind CSS
            </Badge>
            <Badge variant="secondary" className="text-sm py-2 px-4">
              TypeScript
            </Badge>
            <Badge variant="secondary" className="text-sm py-2 px-4">
              statsmodels
            </Badge>
          </div>
        </div>
      </section>

      <Separator />

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 via-background to-chart-1/10 border-primary/20">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Optimize Your Sales?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Explore interactive dashboards, train ML models, and generate forecasts for your business
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard">
                  <Button size="lg" className="gap-2">
                    Open Dashboard <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="gap-2">
                  <Shield className="w-4 h-4" />
                  View Documentation
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Image
                src="https://cloudtiktak.com/media/static/company/Transparent_Background_Kkh71In.png"
                alt="Tarkiba Logo"
                width={100}
                height={32}
                className="h-8 w-auto"
              />
              <span className="text-sm text-muted-foreground">Analytics Platform v2.1</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/dashboard" className="hover:text-foreground transition-colors">
                Dashboard
              </Link>
              <a href="https://tarkiba.tn" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                Tarkiba.tn
              </a>
              <span>© 2025 Tarkiba</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
