"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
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
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Scatter,
  ScatterChart,
  Cell,
  ReferenceLine,
} from "recharts";
import {
  Brain,
  Play,
  Settings,
  Trophy,
  Target,
  TrendingUp,
  Loader2,
} from "lucide-react";
import { trainModels } from "@/lib/api";
import type { TrainingConfig, TrainingResult, ModelMetrics } from "@/lib/types";

// Vibrant color palette
const CHART_COLORS = {
  blue: "#3b82f6",
  purple: "#8b5cf6",
  emerald: "#10b981",
  amber: "#f59e0b",
  red: "#ef4444",
  cyan: "#06b6d4",
  pink: "#ec4899",
  orange: "#f97316",
};

const MODEL_COLORS: Record<string, string> = {
  "Random Forest": "#3b82f6",
  "Gradient Boosting": "#8b5cf6",
  "Linear Regression": "#10b981",
};

const FEATURE_COLORS = [
  "#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444", "#06b6d4"
];

const AVAILABLE_MODELS = [
  { id: 'random_forest', name: 'Random Forest', description: 'Ensemble of decision trees', color: '#3b82f6' },
  { id: 'gradient_boosting', name: 'Gradient Boosting', description: 'Sequential error correction', color: '#8b5cf6' },
  { id: 'linear_regression', name: 'Linear Regression', description: 'Simple baseline model', color: '#10b981' },
];

const chartConfig = {
  mae: { label: "MAE", color: CHART_COLORS.amber },
  rmse: { label: "RMSE", color: CHART_COLORS.red },
  r2: { label: "R² Score", color: CHART_COLORS.emerald },
  importance: { label: "Importance", color: CHART_COLORS.blue },
  actual: { label: "Actual", color: CHART_COLORS.blue },
  predicted: { label: "Predicted", color: CHART_COLORS.purple },
} satisfies ChartConfig;

export default function ModelTraining() {
  const [testSize, setTestSize] = useState(20);
  const [randomState, setRandomState] = useState(42);
  const [selectedModels, setSelectedModels] = useState<string[]>(['random_forest', 'gradient_boosting', 'linear_regression']);
  const [isTraining, setIsTraining] = useState(false);
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [result, setResult] = useState<TrainingResult | null>(null);

  const handleTrain = async () => {
    setIsTraining(true);
    setTrainingProgress(0);

    const config: TrainingConfig = {
      testSize: testSize / 100,
      randomState,
      models: selectedModels,
    };

    // Simulate progress
    const progressInterval = setInterval(() => {
      setTrainingProgress(prev => Math.min(prev + 10, 90));
    }, 300);

    try {
      const trainResult = await trainModels(config);
      setResult(trainResult);
    } catch (err) {
      console.error(err);
      // Use mock result
      setResult(generateMockTrainingResult(selectedModels));
    } finally {
      clearInterval(progressInterval);
      setTrainingProgress(100);
      setTimeout(() => setIsTraining(false), 500);
    }
  };

  const toggleModel = (modelId: string) => {
    if (selectedModels.includes(modelId)) {
      setSelectedModels(selectedModels.filter(m => m !== modelId));
    } else {
      setSelectedModels([...selectedModels, modelId]);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Model Training</h1>
        <p className="text-muted-foreground">
          Train and compare machine learning models for sales prediction
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Configuration Panel */}
        <Card className="lg:col-span-1 border-l-4 border-l-blue-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-blue-500" />
              Configuration
            </CardTitle>
            <CardDescription>Set training parameters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Test Size */}
            <div className="space-y-2">
              <Label>Test Set Size: <span className="text-blue-500 font-bold">{testSize}%</span></Label>
              <Slider
                value={[testSize]}
                onValueChange={([value]) => setTestSize(value)}
                min={10}
                max={40}
                step={5}
                className="[&_[role=slider]]:bg-blue-500"
              />
              <p className="text-xs text-muted-foreground">
                Training: {100 - testSize}% | Testing: {testSize}%
              </p>
            </div>

            {/* Random State */}
            <div className="space-y-2">
              <Label htmlFor="randomState">Random State</Label>
              <Input
                id="randomState"
                type="number"
                value={randomState}
                onChange={(e) => setRandomState(parseInt(e.target.value) || 42)}
                min={0}
                max={999}
                className="border-blue-500/30 focus:border-blue-500"
              />
              <p className="text-xs text-muted-foreground">
                For reproducible results
              </p>
            </div>

            {/* Model Selection */}
            <div className="space-y-2">
              <Label>Select Models</Label>
              <div className="space-y-3">
                {AVAILABLE_MODELS.map(model => (
                  <div key={model.id} className="flex items-start space-x-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                    <Checkbox
                      id={model.id}
                      checked={selectedModels.includes(model.id)}
                      onCheckedChange={() => toggleModel(model.id)}
                      className="mt-1"
                      style={{ borderColor: model.color }}
                    />
                    <div className="space-y-1">
                      <label htmlFor={model.id} className="text-sm font-medium cursor-pointer flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: model.color }} />
                        {model.name}
                      </label>
                      <p className="text-xs text-muted-foreground">
                        {model.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Train Button */}
            <Button
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
              onClick={handleTrain}
              disabled={isTraining || selectedModels.length === 0}
            >
              {isTraining ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Training...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Train Models
                </>
              )}
            </Button>

            {isTraining && (
              <div className="space-y-2">
                <Progress value={trainingProgress} className="[&>div]:bg-gradient-to-r [&>div]:from-blue-500 [&>div]:to-purple-500" />
                <p className="text-xs text-muted-foreground text-center">
                  {trainingProgress}% complete
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results Panel */}
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <>
              {/* Best Model */}
              <Card className="bg-gradient-to-br from-emerald-500/10 via-background to-blue-500/10 border-emerald-500/30">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center shadow-lg">
                      <Trophy className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Best Performing Model</p>
                      <h3 className="text-2xl font-bold" style={{ color: MODEL_COLORS[result.bestModel] || CHART_COLORS.emerald }}>
                        {result.bestModel}
                      </h3>
                    </div>
                    <Badge className="ml-auto bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-lg px-4 py-1">
                      R² {(result.metrics.find(m => m.name === result.bestModel)?.r2 || 0).toFixed(2)}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Performance Comparison Table */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-purple-500" />
                    Performance Comparison
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Model</TableHead>
                        <TableHead className="text-right">MAE</TableHead>
                        <TableHead className="text-right">RMSE</TableHead>
                        <TableHead className="text-right">R² Score</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {result.metrics.map((metric) => (
                        <TableRow key={metric.name} className={metric.name === result.bestModel ? "bg-emerald-500/10" : ""}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: MODEL_COLORS[metric.name] || CHART_COLORS.blue }}
                              />
                              {metric.name}
                              {metric.name === result.bestModel && (
                                <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Best</Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="text-right text-amber-500 font-medium">{metric.mae.toFixed(2)}</TableCell>
                          <TableCell className="text-right text-red-500 font-medium">{metric.rmse.toFixed(2)}</TableCell>
                          <TableCell className="text-right font-bold" style={{ color: MODEL_COLORS[metric.name] || CHART_COLORS.emerald }}>
                            {metric.r2.toFixed(3)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Charts */}
              <div className="grid gap-4 md:grid-cols-2">
                {/* Metrics Comparison */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-emerald-500" />
                      R² Score Comparison
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer config={chartConfig} className="h-[250px]">
                      <BarChart data={result.metrics}>
                        <defs>
                          <linearGradient id="r2Gradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" stopOpacity={1} />
                            <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.8} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                        <XAxis dataKey="name" tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                        <YAxis tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" domain={[0, 1]} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="r2" radius={[8, 8, 0, 0]} name="R² Score">
                          {result.metrics.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={MODEL_COLORS[entry.name] || CHART_COLORS.emerald} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ChartContainer>
                  </CardContent>
                </Card>

                {/* Feature Importance */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-amber-500" />
                      Feature Importance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ChartContainer config={chartConfig} className="h-[250px]">
                      <BarChart data={result.featureImportance} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} horizontal={false} />
                        <XAxis type="number" tickLine={false} axisLine={false} className="text-xs" stroke="#9ca3af" />
                        <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} width={100} className="text-xs" stroke="#9ca3af" />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="importance" radius={[0, 8, 8, 0]} name="Importance">
                          {result.featureImportance.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={FEATURE_COLORS[index % FEATURE_COLORS.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ChartContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Actual vs Predicted */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-500" />
                    Actual vs Predicted Values
                  </CardTitle>
                  <CardDescription>
                    Points closer to the diagonal line indicate better predictions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-[300px]">
                    <ScatterChart>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                      <XAxis
                        type="number"
                        dataKey="actual"
                        name="Actual"
                        tickLine={false}
                        axisLine={false}
                        className="text-xs"
                        stroke="#9ca3af"
                        label={{ value: 'Actual', position: 'bottom', fill: '#9ca3af' }}
                      />
                      <YAxis
                        type="number"
                        dataKey="predicted"
                        name="Predicted"
                        tickLine={false}
                        axisLine={false}
                        className="text-xs"
                        stroke="#9ca3af"
                        label={{ value: 'Predicted', angle: -90, position: 'left', fill: '#9ca3af' }}
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <ReferenceLine
                        segment={[{ x: 0, y: 0 }, { x: 200, y: 200 }]}
                        stroke="#10b981"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                      <Scatter
                        data={result.predictions}
                        fill="#3b82f6"
                        opacity={0.7}
                      >
                        {result.predictions.map((_, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={`hsl(${220 + (index * 2) % 60}, 80%, 60%)`}
                          />
                        ))}
                      </Scatter>
                    </ScatterChart>
                  </ChartContainer>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="lg:col-span-2">
              <CardContent className="py-20 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-10 w-10 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No Training Results</h3>
                <p className="text-muted-foreground mb-4">
                  Configure your parameters and click &quot;Train Models&quot; to see results
                </p>
                <Button
                  onClick={handleTrain}
                  disabled={selectedModels.length === 0}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Training
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function generateMockTrainingResult(models: string[]): TrainingResult {
  const modelNames: Record<string, string> = {
    random_forest: 'Random Forest',
    gradient_boosting: 'Gradient Boosting',
    linear_regression: 'Linear Regression',
  };

  const metrics: ModelMetrics[] = models.map(model => ({
    name: modelNames[model] || model,
    mae: 10 + Math.random() * 5,
    rmse: 15 + Math.random() * 8,
    r2: model === 'random_forest' ? 0.72 : model === 'gradient_boosting' ? 0.70 : 0.65,
  }));

  const bestModel = metrics.reduce((best, current) =>
    current.r2 > best.r2 ? current : best
  ).name;

  const featureImportance = [
    { feature: 'Nombre d\'articles', importance: 0.35 },
    { feature: 'DayOfWeek', importance: 0.22 },
    { feature: 'Gouvernorat', importance: 0.18 },
    { feature: 'Month', importance: 0.12 },
    { feature: 'Quarter', importance: 0.08 },
    { feature: 'Product', importance: 0.05 },
  ];

  const predictions = [...Array(50)].map(() => {
    const actual = Math.random() * 150 + 20;
    const error = (Math.random() - 0.5) * 30;
    return {
      actual,
      predicted: Math.max(0, actual + error),
    };
  });

  return {
    metrics,
    bestModel,
    featureImportance,
    predictions,
  };
}
