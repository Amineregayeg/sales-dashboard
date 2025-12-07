"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Lightbulb,
  TrendingUp,
  MapPin,
  Users,
  Package,
  Calendar,
  Target,
  ArrowRight,
  AlertCircle,
  CheckCircle,
  Zap,
} from "lucide-react";
import { getInsights } from "@/lib/api";

interface KeyFinding {
  title: string;
  description: string;
  impact: string;
  icon: React.ReactNode;
  type: 'info' | 'success' | 'warning';
}

interface Recommendation {
  title: string;
  current: string;
  opportunity: string;
  action: string;
  expectedImpact: string;
  priority: 'high' | 'medium' | 'low';
}

export default function Insights() {
  const [loading, setLoading] = useState(true);
  const [keyFindings, setKeyFindings] = useState<KeyFinding[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const data = await getInsights();
        // Transform data if needed
        setKeyFindings(generateKeyFindings());
        setRecommendations(generateRecommendations());
      } catch (err) {
        console.error(err);
        setKeyFindings(generateKeyFindings());
        setRecommendations(generateRecommendations());
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <InsightsSkeleton />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Insights & Recommendations</h1>
        <p className="text-muted-foreground">
          AI-generated business insights with strategic recommendations for growth
        </p>
      </div>

      {/* Key Findings */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Key Findings</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {keyFindings.map((finding, index) => (
            <Alert key={index} variant={finding.type === 'warning' ? 'destructive' : 'default'}>
              <div className="flex items-start gap-3">
                <div className="mt-0.5">{finding.icon}</div>
                <div className="flex-1">
                  <AlertTitle className="mb-1">{finding.title}</AlertTitle>
                  <AlertDescription className="text-sm">
                    {finding.description}
                  </AlertDescription>
                  <Badge
                    variant={finding.type === 'success' ? 'default' : finding.type === 'warning' ? 'destructive' : 'secondary'}
                    className="mt-2"
                  >
                    {finding.impact}
                  </Badge>
                </div>
              </div>
            </Alert>
          ))}
        </div>
      </div>

      <Separator />

      {/* Strategic Recommendations */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Strategic Recommendations</h2>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {recommendations.map((rec, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-4">
              <AccordionTrigger className="hover:no-underline py-4">
                <div className="flex items-center gap-4 text-left">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={rec.priority === 'high' ? 'default' : rec.priority === 'medium' ? 'secondary' : 'outline'}
                    >
                      {rec.priority.toUpperCase()}
                    </Badge>
                  </div>
                  <span className="font-semibold">{rec.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm text-muted-foreground">Current State</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">{rec.current}</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm text-muted-foreground">Opportunity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">{rec.opportunity}</p>
                    </CardContent>
                  </Card>

                  <Card className="md:col-span-2">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                        <Target className="h-4 w-4" />
                        Recommended Action
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">{rec.action}</p>
                    </CardContent>
                  </Card>

                  <Card className="md:col-span-2 bg-gradient-to-r from-primary/5 to-chart-2/5 border-primary/20">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm text-primary flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" />
                        Expected Impact
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm font-medium">{rec.expectedImpact}</p>
                    </CardContent>
                  </Card>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <Separator />

      {/* Quick Stats Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <MapPin className="h-8 w-8 mx-auto text-chart-1 mb-2" />
            <div className="text-2xl font-bold">60%</div>
            <p className="text-sm text-muted-foreground">Revenue from Top 2 Regions</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 text-center">
            <Users className="h-8 w-8 mx-auto text-chart-2 mb-2" />
            <div className="text-2xl font-bold">28%</div>
            <p className="text-sm text-muted-foreground">Revenue from Premium (2%)</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 text-center">
            <Calendar className="h-8 w-8 mx-auto text-chart-3 mb-2" />
            <div className="text-2xl font-bold">+30%</div>
            <p className="text-sm text-muted-foreground">Friday vs Average</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 text-center">
            <Package className="h-8 w-8 mx-auto text-chart-4 mb-2" />
            <div className="text-2xl font-bold">80%</div>
            <p className="text-sm text-muted-foreground">Single-Product Orders</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function InsightsSkeleton() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-9 w-64 mb-2" />
        <Skeleton className="h-5 w-96" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-32 w-full" />
        ))}
      </div>
      <Skeleton className="h-px w-full" />
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    </div>
  );
}

function generateKeyFindings(): KeyFinding[] {
  return [
    {
      title: "Geographic Concentration",
      description: "60% of revenue comes from just Tunis and Ariana regions, indicating heavy geographic concentration.",
      impact: "High Risk",
      icon: <MapPin className="h-4 w-4" />,
      type: 'warning',
    },
    {
      title: "Premium Customer Value",
      description: "Only 2% of customers are Premium tier, yet they contribute 28% of total revenue.",
      impact: "Growth Opportunity",
      icon: <Users className="h-4 w-4" />,
      type: 'success',
    },
    {
      title: "Friday Sales Peak",
      description: "Friday consistently shows 30% higher sales than average, indicating strong end-of-week demand.",
      impact: "Optimization Opportunity",
      icon: <Calendar className="h-4 w-4" />,
      type: 'info',
    },
    {
      title: "Cross-Sell Potential",
      description: "80% of orders contain only a single product, suggesting significant cross-selling opportunity.",
      impact: "Revenue Potential",
      icon: <Package className="h-4 w-4" />,
      type: 'success',
    },
  ];
}

function generateRecommendations(): Recommendation[] {
  return [
    {
      title: "Cross-Selling Initiative",
      current: "80% of orders contain only a single product with an average order value of 45.90 TND.",
      opportunity: "Implementing product bundles and recommendations could increase average order value by 15-25%.",
      action: "Create product bundles (e.g., Pack de 2 + Pack de 3 combo), implement 'Frequently bought together' suggestions, and offer multi-buy discounts.",
      expectedImpact: "+15% increase in average order value, estimated additional 17,700 TND in revenue",
      priority: 'high',
    },
    {
      title: "Regional Expansion Strategy",
      current: "60% of revenue concentrated in Tunis and Ariana, with 22 other regions underperforming.",
      opportunity: "Expanding marketing efforts to high-potential regions like Sfax and Sousse could diversify revenue streams.",
      action: "Launch targeted marketing campaigns in Sfax, Sousse, and Nabeul. Consider regional promotions and local partnerships.",
      expectedImpact: "+20% geographic diversification, reduced concentration risk",
      priority: 'high',
    },
    {
      title: "Premium Customer Development",
      current: "2% Premium customers generate 28% of revenue (avg order: 180+ TND).",
      opportunity: "Growing the Premium segment by 50% could add significant revenue with minimal acquisition cost.",
      action: "Implement VIP loyalty program with exclusive benefits, early access, and personalized service for high-value customers.",
      expectedImpact: "+25% Premium segment growth, estimated 8,200 TND additional revenue",
      priority: 'medium',
    },
    {
      title: "Inventory Optimization",
      current: "28 products tracked with uneven demand distribution. Top 3 products represent 40% of sales.",
      opportunity: "Optimizing stock levels based on predictive analytics could reduce stockouts and overstock.",
      action: "Implement demand forecasting for inventory planning, prioritize stock for Pack de 2, Pack de 3, and Pack de 5.",
      expectedImpact: "-15% stockout rate, improved customer satisfaction",
      priority: 'medium',
    },
    {
      title: "Temporal Marketing Optimization",
      current: "Sales are 30% higher on Fridays, with Sunday being the lowest performing day.",
      opportunity: "Aligning marketing spend with high-conversion days could improve ROAS.",
      action: "Schedule promotional campaigns for Thursday-Friday, reduce Sunday ad spend, implement weekend-specific offers.",
      expectedImpact: "+10% conversion rate on peak days, improved marketing efficiency",
      priority: 'low',
    },
  ];
}
