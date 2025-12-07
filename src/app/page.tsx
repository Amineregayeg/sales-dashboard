'use client';

import { ReactLenis } from 'lenis/react';
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import {
  BarChart3,
  Brain,
  TrendingUp,
  MapPin,
  Package,
  Users,
  ArrowRight,
  Database,
  Sparkles,
  Activity,
  Shield,
} from "lucide-react";
import { useEffect, useState } from "react";

// Text animation variants
const letterAnimation = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.03,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const wordAnimation = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.5 + i * 0.1,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Animated text component
function AnimatedText({ text, className }: { text: string; className?: string }) {
  const letters = text.split("");

  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="visible"
    >
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          custom={i}
          variants={letterAnimation}
          style={{ display: 'inline-block' }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.span>
  );
}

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

// Screenshot data for the sticky scroll section
const screenshots = [
  {
    src: "/dashboard_home-2025-12-02T08-45-42-877Z.png",
    alt: "Dashboard Home",
    title: "Dashboard Home",
    description: "Welcome screen with feature overview and quick statistics"
  },
  {
    src: "/dashboard_data_overview-2025-12-02T08-46-09-079Z.png",
    alt: "Data Overview",
    title: "Data Overview",
    description: "Dataset information and statistical summary"
  },
  {
    src: "/dashboard_data_explorer-2025-12-02T08-46-24-920Z.png",
    alt: "Data Explorer",
    title: "Data Explorer",
    description: "Advanced filtering and real-time data exploration"
  },
  {
    src: "/dashboard_visualizations-2025-12-02T08-46-39-441Z.png",
    alt: "Visualizations",
    title: "Interactive Charts",
    description: "8 visualization types for comprehensive analysis"
  },
  {
    src: "/dashboard_model_training-2025-12-02T08-46-51-732Z.png",
    alt: "Model Training",
    title: "ML Model Training",
    description: "Train and compare machine learning models"
  },
  {
    src: "/dashboard_forecasting-2025-12-02T08-47-04-708Z.png",
    alt: "Forecasting",
    title: "Sales Forecasting",
    description: "Generate 7-90 day sales predictions"
  },
  {
    src: "/dashboard_insights-2025-12-02T08-47-17-436Z.png",
    alt: "Insights",
    title: "Business Insights",
    description: "AI-generated recommendations for growth"
  },
];

// Features data
const features = [
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Data Analytics",
    description: "11+ interactive visualizations for comprehensive exploratory data analysis",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: <Brain className="w-6 h-6" />,
    title: "ML Predictions",
    description: "3 trained ML models with 72% prediction accuracy",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Time Series Forecasting",
    description: "30-day sales predictions with seasonal decomposition",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Regional Analysis",
    description: "Complete coverage of 24 Tunisian gouvernorats",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
  {
    icon: <Package className="w-6 h-6" />,
    title: "Product Insights",
    description: "Track and forecast 28 unique products",
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Customer Segmentation",
    description: "4-tier customer classification system",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
];

export default function LandingPage(): JSX.Element {
  return (
    <ReactLenis root>
      <main className='bg-black'>
        {/* Navigation - Fixed */}
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
          <div className="container mx-auto flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <Image
                src="https://cloudtiktak.com/media/static/company/Transparent_Background_Kkh71In.png"
                alt="Tarkiba Logo"
                width={120}
                height={40}
                className="h-10 w-auto"
              />
              <Badge variant="secondary" className="ml-2 bg-white/10 text-white border-white/20">Analytics</Badge>
            </div>
            <div className="flex items-center gap-4">
              <Link href="#features" className="text-sm text-gray-400 hover:text-white transition-colors hidden md:block">
                Features
              </Link>
              <Link href="#screenshots" className="text-sm text-gray-400 hover:text-white transition-colors hidden md:block">
                How It Works
              </Link>
              <Link href="#metrics" className="text-sm text-gray-400 hover:text-white transition-colors hidden md:block">
                Metrics
              </Link>
              <Link href="/dashboard">
                <Button className="bg-white text-black hover:bg-gray-200">Open Dashboard</Button>
              </Link>
            </div>
          </div>
        </nav>

        <div className='wrapper'>
          {/* Hero Section - Sticky */}
          <section className='text-white h-screen w-full bg-slate-950 grid place-content-center sticky top-0'>
            <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
              {/* Logo above title */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mb-8"
              >
                <Image
                  src="https://cloudtiktak.com/media/static/company/Transparent_Background_Kkh71In.png"
                  alt="Tarkiba Logo"
                  width={200}
                  height={70}
                  className="h-16 md:h-20 w-auto mx-auto"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <Badge className="mb-6 bg-white/10 border-white/20 text-white" variant="outline">
                  <Sparkles className="w-3 h-3 mr-1" />
                  AI-Powered Analytics Platform
                </Badge>
              </motion.div>

              <h1 className='2xl:text-7xl text-5xl md:text-6xl font-semibold tracking-tight leading-[120%] mb-6'>
                <AnimatedText text="Sales Forecasting &" />
                <br />
                <motion.span
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent"
                >
                  Customer Behavior Analysis
                </motion.span>
              </h1>

              <motion.p
                className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                Transform your sales data into actionable insights. Predict future trends,
                understand customer behavior, and optimize your business strategy.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
              >
                <Link href="/dashboard">
                  <Button size="lg" className="gap-2 bg-white text-black hover:bg-gray-200 hover:scale-105 transition-all">
                    View Dashboard <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="#features">
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:scale-105 transition-all">
                    Explore Features
                  </Button>
                </Link>
              </motion.div>

              <motion.p
                className="text-gray-500 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.6 }}
              >
                <motion.span
                  animate={{ y: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="inline-block"
                >
                  Scroll down to explore
                </motion.span>
              </motion.p>
            </div>
          </section>

          {/* Quick Stats Section - Sticky overlay */}
          <section className='bg-gray-900 text-white grid place-content-center h-screen sticky top-0 rounded-tr-2xl rounded-tl-2xl overflow-hidden'>
            <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
              <Badge className="mb-6 bg-primary/20 border-primary/30" variant="outline">
                Platform Metrics
              </Badge>
              <h2 className='2xl:text-6xl text-4xl md:text-5xl font-semibold tracking-tight leading-[120%] mb-12'>
                Real Results from Real Data
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                <Card className="bg-white/5 border-white/10 backdrop-blur">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl md:text-4xl font-bold text-primary">
                      <AnimatedCounter end={118096} suffix="" />
                    </div>
                    <p className="text-sm text-gray-400 mt-2">TND Revenue</p>
                  </CardContent>
                </Card>
                <Card className="bg-white/5 border-white/10 backdrop-blur">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl md:text-4xl font-bold text-chart-2">
                      <AnimatedCounter end={2573} />
                    </div>
                    <p className="text-sm text-gray-400 mt-2">Orders Analyzed</p>
                  </CardContent>
                </Card>
                <Card className="bg-white/5 border-white/10 backdrop-blur">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl md:text-4xl font-bold text-chart-3">
                      <AnimatedCounter end={24} />
                    </div>
                    <p className="text-sm text-gray-400 mt-2">Regions Covered</p>
                  </CardContent>
                </Card>
                <Card className="bg-white/5 border-white/10 backdrop-blur">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl md:text-4xl font-bold text-chart-4">
                      <AnimatedCounter end={72} suffix="%" />
                    </div>
                    <p className="text-sm text-gray-400 mt-2">Model Accuracy</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Features Section - Sticky with Video */}
          <section id="features" className='text-white min-h-screen w-full bg-slate-950 grid place-content-center sticky top-0 py-20'>
            <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>
            <div className="relative z-10 px-4 max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4 bg-white/10 border-white/20">Features</Badge>
                <h2 className='2xl:text-6xl text-4xl md:text-5xl font-semibold tracking-tight leading-[120%]'>
                  Comprehensive Analytics Suite
                </h2>
              </div>
              {/* Video Showcase */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-primary/10">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-auto"
                  style={{ playbackRate: 1.5 }}
                  ref={(video) => {
                    if (video) video.playbackRate = 1.5;
                  }}
                >
                  <source src="/tarkiba-showcase.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                {/* Video overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </section>
        </div>

        {/* Screenshots Section - Split layout with sticky text - 25% BIGGER */}
        <section id="screenshots" className='text-white w-full bg-slate-950'>
          <div className='grid grid-cols-1 md:grid-cols-2'>
            <div className='sticky top-0 h-screen flex items-center justify-center p-8'>
              <div className="text-center md:text-left">
                <Badge className="mb-4 bg-white/10 border-white/20">How It Works</Badge>
                <h2 className='2xl:text-6xl text-4xl md:text-5xl font-semibold tracking-tight leading-[120%] mb-6'>
                  Explore the<br />Dashboard
                </h2>
                <p className="text-gray-400 text-lg mb-8 max-w-md">
                  Navigate through powerful analytics tools designed for business intelligence. Scroll to see each feature.
                </p>
                <Link href="/dashboard">
                  <Button size="lg" className="gap-2 bg-white text-black hover:bg-gray-200">
                    Try It Now <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
            {/* 25% bigger images: increased from max-w-md (448px) to max-w-xl (576px) and width/height from 500/400 to 625/500 */}
            <div className='grid gap-3 p-6'>
              {screenshots.map((screenshot, index) => (
                <figure key={index} className={`grid place-content-center ${index % 2 === 0 ? '-skew-x-6' : 'skew-x-6'}`}>
                  <div className="relative group">
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      width={625}
                      height={500}
                      className='transition-all duration-300 w-full max-w-xl h-auto align-bottom object-cover rounded-xl border border-white/10 group-hover:border-white/30 shadow-2xl'
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/90 via-black/60 to-transparent rounded-b-xl">
                      <h3 className="font-semibold text-white text-lg">{screenshot.title}</h3>
                      <p className="text-sm text-gray-300">{screenshot.description}</p>
                    </div>
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Metrics Section - Split layout with sticky images - 25% BIGGER */}
        <section id="metrics" className='text-white w-full bg-slate-950'>
          <div className='grid grid-cols-1 md:grid-cols-2 px-4 md:px-8'>
            {/* 25% bigger cards: increased from w-80/w-96 to w-[25rem]/w-[30rem] */}
            <div className='grid gap-2'>
              <figure className='sticky top-0 h-screen grid place-content-center'>
                <Card className="bg-white/5 border-white/10 w-[20rem] md:w-[30rem]">
                  <CardContent className="p-10 text-center">
                    <Database className="w-20 h-20 mx-auto text-primary mb-4" />
                    <div className="text-6xl font-bold text-primary mb-2">118,096</div>
                    <div className="text-xl font-medium mb-1">TND Revenue Analyzed</div>
                    <p className="text-base text-gray-400">Total revenue from 7-month dataset</p>
                  </CardContent>
                </Card>
              </figure>
              <figure className='sticky top-0 h-screen grid place-content-center'>
                <Card className="bg-white/5 border-white/10 w-[20rem] md:w-[30rem]">
                  <CardContent className="p-10 text-center">
                    <Activity className="w-20 h-20 mx-auto text-chart-2 mb-4" />
                    <div className="text-6xl font-bold text-chart-2 mb-2">2,573</div>
                    <div className="text-xl font-medium mb-1">Orders Processed</div>
                    <p className="text-base text-gray-400">Complete transaction records analyzed</p>
                  </CardContent>
                </Card>
              </figure>
              <figure className='sticky top-0 h-screen grid place-content-center'>
                <Card className="bg-white/5 border-white/10 w-[20rem] md:w-[30rem]">
                  <CardContent className="p-10 text-center">
                    <Brain className="w-20 h-20 mx-auto text-chart-3 mb-4" />
                    <div className="text-6xl font-bold text-chart-3 mb-2">72%</div>
                    <div className="text-xl font-medium mb-1">Model Accuracy</div>
                    <p className="text-base text-gray-400">Random Forest R² prediction score</p>
                  </CardContent>
                </Card>
              </figure>
              <figure className='sticky top-0 h-screen grid place-content-center'>
                <Card className="bg-white/5 border-white/10 w-[20rem] md:w-[30rem]">
                  <CardContent className="p-10 text-center">
                    <TrendingUp className="w-20 h-20 mx-auto text-chart-4 mb-4" />
                    <div className="text-6xl font-bold text-chart-4 mb-2">85%</div>
                    <div className="text-xl font-medium mb-1">Backtesting Accuracy</div>
                    <p className="text-base text-gray-400">Historical forecast validation</p>
                  </CardContent>
                </Card>
              </figure>
            </div>
            <div className='sticky top-0 h-screen grid place-content-center p-8'>
              <div className="text-center md:text-right">
                <Badge className="mb-4 bg-white/10 border-white/20">Proven Results</Badge>
                <h2 className='text-3xl md:text-4xl font-medium tracking-tight leading-[120%] mb-6'>
                  Real metrics from analyzing<br />Tunisian e-commerce data
                </h2>
                <p className="text-gray-400 mb-8">
                  Our analytics platform has processed thousands of transactions
                  to deliver accurate predictions and actionable insights.
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-end">
                  <Badge variant="secondary" className="bg-white/10 text-white border-white/20">24 Regions</Badge>
                  <Badge variant="secondary" className="bg-white/10 text-white border-white/20">28 Products</Badge>
                  <Badge variant="secondary" className="bg-white/10 text-white border-white/20">4 Customer Tiers</Badge>
                  <Badge variant="secondary" className="bg-white/10 text-white border-white/20">7 Months Data</Badge>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Stack Section */}
        <section className='text-white w-full bg-gray-900 py-20'>
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-white/10 border-white/20">Technology</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Built with Modern Stack
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Enterprise-grade technologies for reliable analytics
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {["Next.js", "Python", "FastAPI", "scikit-learn", "pandas", "Recharts", "shadcn/ui", "Tailwind CSS", "TypeScript", "statsmodels"].map((tech) => (
                <Badge key={tech} variant="secondary" className="text-sm py-2 px-4 bg-white/10 text-white border-white/20">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className='text-white w-full bg-slate-950 py-20'>
          <div className="container mx-auto px-4">
            <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary/20 via-slate-900 to-chart-1/20 border-white/10">
              <CardContent className="p-8 md:p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                  Ready to Optimize Your Sales?
                </h2>
                <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
                  Explore interactive dashboards, train ML models, and generate forecasts for your business
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/dashboard">
                    <Button size="lg" className="gap-2 bg-white text-black hover:bg-gray-200">
                      Open Dashboard <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" className="gap-2 border-white/30 text-white hover:bg-white/10">
                    <Shield className="w-4 h-4" />
                    View Documentation
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className='group bg-slate-950'>
          <h1 className='text-[12vw] md:text-[16vw] group-hover:translate-y-4 translate-y-20 leading-[100%] uppercase font-semibold text-center bg-gradient-to-r from-gray-600 to-gray-800 bg-clip-text text-transparent transition-all ease-linear'>
            tarkiba
          </h1>
          <section className='bg-black h-40 relative z-10 grid place-content-center rounded-tr-full rounded-tl-full'>
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-4">
                <Image
                  src="https://cloudtiktak.com/media/static/company/Transparent_Background_Kkh71In.png"
                  alt="Tarkiba Logo"
                  width={100}
                  height={32}
                  className="h-8 w-auto"
                />
                <span className="text-sm text-gray-500">Analytics Platform v2.1</span>
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Dashboard
                </Link>
                <a href="https://tarkiba.tn" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Tarkiba.tn
                </a>
                <span>© 2025 Tarkiba</span>
              </div>
            </div>
          </section>
        </footer>
      </main>
    </ReactLenis>
  );
}
