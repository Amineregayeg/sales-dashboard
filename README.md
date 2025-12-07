# Tarkiba Sales Analytics Dashboard

A modern sales analytics dashboard built with Next.js, shadcn/ui, and FastAPI, featuring ML-powered forecasting and customer behavior analysis.

## Features

- **Data Overview**: Key metrics, daily sales trends, regional distribution
- **Data Explorer**: Filter, search, and export sales data
- **Visualizations**: Interactive charts for sales, products, regions, and customer segments
- **Model Training**: Train ML models (Random Forest, Gradient Boosting, Linear Regression)
- **Forecasting**: Time series predictions with multiple methods
- **Insights**: AI-generated business insights and strategic recommendations

## Tech Stack

### Frontend
- Next.js 16 with App Router
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Recharts for data visualization

### Backend
- FastAPI (Python)
- pandas & numpy for data processing
- scikit-learn for ML models
- statsmodels for time series forecasting

## Prerequisites

- Node.js 18+
- Python 3.9+
- npm

## Installation

### 1. Install Frontend Dependencies

```bash
npm install
```

### 2. Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
cd ..
```

### 3. Data File

Ensure `data_tarkiba.xlsx` is placed in the `backend/` directory.

## Running the Application

### Option 1: Run Both Servers Together

```bash
npm run dev:all
```

### Option 2: Run Separately

Terminal 1 - Frontend:
```bash
npm run dev
```

Terminal 2 - Backend:
```bash
npm run backend
# or
cd backend && python main.py
```

## Access

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/data/summary` | GET | Data summary and statistics |
| `/api/data/orders` | GET | Sales orders with filtering |
| `/api/data/regional` | GET | Regional sales data |
| `/api/data/products` | GET | Product performance data |
| `/api/data/daily-sales` | GET | Daily sales aggregation |
| `/api/data/regions` | GET | List of regions |
| `/api/data/segments` | GET | Customer segments |
| `/api/ml/train` | POST | Train ML models |
| `/api/forecast` | POST | Generate sales forecast |
| `/api/forecast/regional` | POST | Regional forecast |
| `/api/forecast/product` | POST | Product-level forecast |
| `/api/insights` | GET | Business insights |

## Project Structure

```
sales-dashboard/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   ├── explorer/      # Data explorer page
│   │   │   ├── visualizations/ # Charts and graphs
│   │   │   ├── training/      # ML model training
│   │   │   ├── forecasting/   # Sales forecasting
│   │   │   ├── insights/      # Business insights
│   │   │   ├── layout.tsx     # Dashboard layout
│   │   │   └── page.tsx       # Dashboard overview
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Landing page
│   ├── components/
│   │   └── ui/                # shadcn components
│   └── lib/
│       ├── api.ts             # API client
│       ├── types.ts           # TypeScript types
│       └── utils.ts           # Utilities
├── backend/
│   ├── main.py                # FastAPI server
│   └── requirements.txt       # Python dependencies
└── package.json
```

## Environment Variables

Create `.env.local` in the root directory:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## License

Private - Tarkiba
