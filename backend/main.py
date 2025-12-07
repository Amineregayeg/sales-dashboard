"""
FastAPI Backend for Sales Forecasting Dashboard (IMPROVED)
Provides API endpoints for data, training, and forecasting
With enhanced feature engineering and better accuracy
"""

from fastapi import FastAPI, HTTPException, Query, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from pathlib import Path
import json
import shutil
import io

# ML imports
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.compose import ColumnTransformer, TransformedTargetRegressor
from sklearn.pipeline import Pipeline
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

# Time series
from statsmodels.tsa.holtwinters import ExponentialSmoothing

app = FastAPI(
    title="Tarkiba Sales Analytics API",
    description="Backend API for sales forecasting and analytics dashboard (Improved)",
    version="2.2.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:3002"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global data storage
DATA_PATH = Path(__file__).parent.parent.parent / "data_tarkiba.xlsx"
df_global: Optional[pd.DataFrame] = None
df_processed: Optional[pd.DataFrame] = None
df_exploded: Optional[pd.DataFrame] = None  # Product-level data

# Model feature configuration
MODEL_NUMERIC_FEATURES = [
    'Month', 'DayOfWeek', 'WeekOfYear', 'Quarter', 'Nombre_articles',
    'Unique_Products_Count', 'IsWeekend', 'DayOfWeek_Sin', 'DayOfWeek_Cos',
    'Month_Sin', 'Month_Cos', 'OrderValuePerItem', 'RegionAvgOrder',
    'ProductAvgOrder', 'DaysSinceFirstOrder'
]
MODEL_CATEGORICAL_FEATURES = ['Gouvernorat', 'Primary_Product', 'CustomerSegment']


# Pydantic models
class TrainingConfig(BaseModel):
    testSize: float = 0.2
    randomState: int = 42
    models: List[str] = ["random_forest", "gradient_boosting", "linear_regression"]


class ForecastConfig(BaseModel):
    horizon: int = 30
    method: str = "exponential_smoothing"


class FilterOptions(BaseModel):
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    regions: Optional[List[str]] = None
    segments: Optional[List[str]] = None
    min_value: Optional[float] = None
    max_value: Optional[float] = None


def parse_articles(articles_str) -> List[tuple]:
    """
    Parse the Articles column to extract individual products.
    Handles multi-product orders like "1*Product1 - 2*Product2"
    Returns: List of tuples [(quantity, product_name), ...]
    """
    if pd.isna(articles_str):
        return []

    items = str(articles_str).split(' - ')
    products = []

    for item in items:
        item = item.strip()
        if '*' in item:
            parts = item.split('*', 1)
            try:
                quantity = int(parts[0].strip())
                product_name = parts[1].strip()
                products.append((quantity, product_name))
            except:
                products.append((1, item))
        else:
            products.append((1, item))

    return products


def clean_region_name(name: str) -> str:
    """Standardize region names"""
    if pd.isna(name):
        return "Unknown"

    name = str(name).strip().lower()

    region_mapping = {
        'tunis': 'Tunis',
        'ariana': 'Ariana',
        'arianna': 'Ariana',
        'ben arous': 'Ben Arous',
        'manouba': 'Manouba',
        'la manouba': 'Manouba',
        'mannouba': 'Manouba',
        'nabeul': 'Nabeul',
        'zaghouan': 'Zaghouan',
        'bizerte': 'Bizerte',
        'beja': 'Beja',
        'béja': 'Beja',
        'jendouba': 'Jendouba',
        'kef': 'Kef',
        'le kef': 'Kef',
        'siliana': 'Siliana',
        'sousse': 'Sousse',
        'monastir': 'Monastir',
        'mahdia': 'Mahdia',
        'sfax': 'Sfax',
        'kairouan': 'Kairouan',
        'kasserine': 'Kasserine',
        'sidi bouzid': 'Sidi Bouzid',
        'gabes': 'Gabes',
        'gabès': 'Gabes',
        'medenine': 'Medenine',
        'médenine': 'Medenine',
        'tataouine': 'Tataouine',
        'gafsa': 'Gafsa',
        'tozeur': 'Tozeur',
        'kebili': 'Kebili',
    }

    return region_mapping.get(name, name.title())


def load_data() -> pd.DataFrame:
    """Load and preprocess the sales data with enhanced features"""
    global df_global, df_processed, df_exploded

    if df_processed is not None:
        return df_processed

    try:
        df = pd.read_excel(DATA_PATH)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to load data: {str(e)}")

    # Convert date column
    df['Date de création'] = pd.to_datetime(df['Date de création'], format='mixed')
    df['Date_Only'] = df['Date de création'].dt.normalize()

    # Extract time features
    df['Year'] = df['Date de création'].dt.year
    df['Month'] = df['Date de création'].dt.month
    df['Day'] = df['Date de création'].dt.day
    df['DayOfWeek'] = df['Date de création'].dt.dayofweek
    df['WeekOfYear'] = df['Date de création'].dt.isocalendar().week.astype(int)
    df['Quarter'] = df['Date de création'].dt.quarter

    # Clean region names
    df['Gouvernorat'] = df['Gouvernorat'].apply(clean_region_name)

    # Parse products from Articles column
    df['Parsed_Products'] = df['Articles'].apply(parse_articles)

    # Extract primary product (first product in the list)
    df['Primary_Product'] = df['Parsed_Products'].apply(
        lambda x: x[0][1] if len(x) > 0 else 'Unknown'
    )

    # Calculate number of unique products per order
    df['Unique_Products_Count'] = df['Parsed_Products'].apply(len)

    # Create exploded dataframe for product-level analysis
    exploded_data = []
    for idx, row in df.iterrows():
        for quantity, product_name in row['Parsed_Products']:
            exploded_data.append({
                'Order_ID': row['Client'],
                'Date': row['Date de création'],
                'Date_Only': row['Date_Only'],
                'Gouvernorat': row['Gouvernorat'],
                'Product': product_name,
                'Quantity': quantity,
                'Order_Total': row['Total'],
                'Year': row['Year'],
                'Month': row['Month'],
                'DayOfWeek': row['DayOfWeek'],
                'Quarter': row['Quarter']
            })

    df_exploded = pd.DataFrame(exploded_data) if exploded_data else pd.DataFrame()

    # Customer segmentation
    df['CustomerSegment'] = pd.cut(
        df['Total'],
        bins=[0, 30, 50, 100, float('inf')],
        labels=['Low Value', 'Medium Value', 'High Value', 'Premium']
    )

    # === ENHANCED FEATURE ENGINEERING ===

    # Fix column name for modeling
    df['Nombre_articles'] = df["Nombre d'articles"].fillna(df["Nombre d'articles"].median())

    # Temporal / behavioral signals
    df['IsWeekend'] = df['DayOfWeek'].isin([5, 6]).astype(int)
    df['DayOfWeek_Sin'] = np.sin(2 * np.pi * df['DayOfWeek'] / 7)
    df['DayOfWeek_Cos'] = np.cos(2 * np.pi * df['DayOfWeek'] / 7)
    df['Month_Sin'] = np.sin(2 * np.pi * (df['Month'] - 1) / 12)
    df['Month_Cos'] = np.cos(2 * np.pi * (df['Month'] - 1) / 12)
    df['DaysSinceFirstOrder'] = (df['Date de création'] - df['Date de création'].min()).dt.days

    # Monetary derived features
    articles_safe = df['Nombre_articles'].replace(0, 1)
    df['OrderValuePerItem'] = df['Total'] / articles_safe
    df['RegionAvgOrder'] = df.groupby('Gouvernorat')['Total'].transform('mean')
    df['ProductAvgOrder'] = df.groupby('Primary_Product')['Total'].transform('mean')

    # Robust target for modeling (clip outliers at 1st and 99th percentile)
    lower_clip = df['Total'].quantile(0.01)
    upper_clip = df['Total'].quantile(0.99)
    df['Target_Total'] = df['Total'].clip(lower=lower_clip, upper=upper_clip)

    df_global = df
    df_processed = df
    return df


def build_model_preprocessor():
    """Build preprocessing pipeline for ML models"""
    numeric_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='median')),
        ('scaler', StandardScaler())
    ])

    categorical_transformer = Pipeline(steps=[
        ('imputer', SimpleImputer(strategy='most_frequent')),
        ('onehot', OneHotEncoder(handle_unknown='ignore', sparse_output=False))
    ])

    return ColumnTransformer(
        transformers=[
            ('num', numeric_transformer, MODEL_NUMERIC_FEATURES),
            ('cat', categorical_transformer, MODEL_CATEGORICAL_FEATURES)
        ],
        remainder='drop'
    )


# API Endpoints

@app.get("/")
async def root():
    return {"message": "Tarkiba Sales Analytics API (Improved)", "version": "2.2.0"}


@app.get("/api/data/summary")
async def get_data_summary():
    """Get summary statistics of the dataset"""
    df = load_data()

    segment_stats = df.groupby('CustomerSegment').agg({
        'Total': ['count', 'sum']
    }).reset_index()
    segment_stats.columns = ['segment', 'count', 'revenue']

    # Get actual unique product count from exploded data
    unique_products = df_exploded['Product'].nunique() if df_exploded is not None and len(df_exploded) > 0 else df['Articles'].nunique()

    return {
        "totalOrders": len(df),
        "totalRevenue": float(df['Total'].sum()),
        "avgOrderValue": float(df['Total'].mean()),
        "uniqueRegions": df['Gouvernorat'].nunique(),
        "uniqueProducts": unique_products,
        "totalProductItems": len(df_exploded) if df_exploded is not None else 0,
        "dateRange": {
            "start": df['Date de création'].min().isoformat(),
            "end": df['Date de création'].max().isoformat()
        },
        "customerSegments": segment_stats.to_dict('records')
    }


@app.get("/api/data/orders")
async def get_orders(
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    regions: Optional[str] = None,
    segments: Optional[str] = None,
    min_value: Optional[float] = None,
    max_value: Optional[float] = None,
    limit: int = 1000
):
    """Get filtered orders"""
    df = load_data()

    # Apply filters
    if start_date:
        df = df[df['Date de création'] >= pd.to_datetime(start_date)]
    if end_date:
        df = df[df['Date de création'] <= pd.to_datetime(end_date)]
    if regions:
        region_list = [r.strip() for r in regions.split(',')]
        df = df[df['Gouvernorat'].isin(region_list)]
    if segments:
        segment_list = [s.strip() for s in segments.split(',')]
        df = df[df['CustomerSegment'].isin(segment_list)]
    if min_value is not None:
        df = df[df['Total'] >= min_value]
    if max_value is not None:
        df = df[df['Total'] <= max_value]

    # Convert to list of dicts
    result = []
    for idx, row in df.head(limit).iterrows():
        result.append({
            "id": int(idx),
            "client": str(row['Client']),
            "gouvernorat": row['Gouvernorat'],
            "total": float(row['Total']),
            "articles": str(row['Articles']),
            "nombreArticles": int(row['Nombre_articles']) if pd.notna(row['Nombre_articles']) else 0,
            "dateCreation": row['Date de création'].isoformat(),
            "customerSegment": str(row['CustomerSegment']),
            "month": int(row['Month']),
            "dayOfWeek": int(row['DayOfWeek']),
            "quarter": int(row['Quarter']),
            "uniqueProductsCount": int(row['Unique_Products_Count']),
            "primaryProduct": row['Primary_Product']
        })

    return result


@app.get("/api/data/regional")
async def get_regional_data():
    """Get aggregated regional data"""
    df = load_data()

    regional = df.groupby('Gouvernorat').agg({
        'Total': ['sum', 'count', 'mean']
    }).reset_index()
    regional.columns = ['region', 'totalSales', 'orderCount', 'avgOrderValue']
    regional = regional.sort_values('totalSales', ascending=False)

    return regional.to_dict('records')


@app.get("/api/data/products")
async def get_product_data():
    """Get aggregated product data from exploded dataset"""
    load_data()  # Ensure data is loaded

    if df_exploded is None or len(df_exploded) == 0:
        return []

    product_agg = df_exploded.groupby('Product').agg({
        'Quantity': ['sum', 'count', 'mean']
    }).reset_index()
    product_agg.columns = ['product', 'totalQuantity', 'orderCount', 'avgQuantity']
    product_agg = product_agg.sort_values('totalQuantity', ascending=False)

    return product_agg.to_dict('records')


@app.get("/api/data/daily-sales")
async def get_daily_sales(days: int = 30):
    """Get daily sales aggregation"""
    df = load_data()

    daily = df.groupby('Date_Only').agg({
        'Total': ['sum', 'count']
    }).reset_index()
    daily.columns = ['date', 'total', 'orderCount']
    daily = daily.sort_values('date', ascending=False).head(days)
    daily = daily.sort_values('date')

    result = []
    for _, row in daily.iterrows():
        result.append({
            "date": row['date'].strftime('%Y-%m-%d'),
            "total": float(row['total']),
            "orderCount": int(row['orderCount'])
        })

    return result


@app.get("/api/data/regions")
async def get_regions():
    """Get list of unique regions"""
    df = load_data()
    return sorted(df['Gouvernorat'].unique().tolist())


@app.get("/api/data/segments")
async def get_segments():
    """Get list of customer segments"""
    return ['Low Value', 'Medium Value', 'High Value', 'Premium']


@app.post("/api/train")
async def train_models(config: TrainingConfig):
    """Train ML models with improved pipeline and return metrics"""
    df = load_data()

    # Prepare features using enhanced feature set
    feature_cols = MODEL_NUMERIC_FEATURES + MODEL_CATEGORICAL_FEATURES

    # Check for missing columns
    missing_cols = [col for col in feature_cols if col not in df.columns]
    if missing_cols:
        # Fallback to basic features if enhanced features missing
        feature_cols = ['Month', 'DayOfWeek', 'Quarter', 'Nombre_articles', 'Gouvernorat']

    X = df[feature_cols].copy()
    y = df['Target_Total'].copy()  # Use clipped target for stability

    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=config.testSize, random_state=config.randomState
    )

    # Build preprocessor
    preprocessor = build_model_preprocessor()

    # Define models with improved hyperparameters
    models_map = {
        'random_forest': RandomForestRegressor(
            n_estimators=200,
            max_depth=18,
            random_state=config.randomState,
            n_jobs=-1
        ),
        'gradient_boosting': GradientBoostingRegressor(
            n_estimators=200,
            max_depth=7,
            random_state=config.randomState
        ),
        'linear_regression': LinearRegression()
    }

    results = []
    best_model = None
    best_r2 = -float('inf')
    feature_importance = None
    predictions_data = []

    for model_name in config.models:
        if model_name not in models_map:
            continue

        estimator = models_map[model_name]

        # Create pipeline with preprocessing
        pipeline = Pipeline([
            ('preprocessor', preprocessor),
            ('regressor', estimator)
        ])

        # Train model
        pipeline.fit(X_train, y_train)
        y_pred = pipeline.predict(X_test)

        mae = mean_absolute_error(y_test, y_pred)
        rmse = np.sqrt(mean_squared_error(y_test, y_pred))
        r2 = r2_score(y_test, y_pred)

        display_name = model_name.replace('_', ' ').title()
        results.append({
            "name": display_name,
            "mae": float(mae),
            "rmse": float(rmse),
            "r2": float(r2)
        })

        if r2 > best_r2:
            best_r2 = r2
            best_model = display_name

            # Get feature importance for tree-based models
            if hasattr(estimator, 'feature_importances_'):
                try:
                    # Get feature names from preprocessor
                    feature_names = pipeline.named_steps['preprocessor'].get_feature_names_out()
                    importance = pipeline.named_steps['regressor'].feature_importances_

                    feature_importance = [
                        {"feature": str(f).replace('num__', '').replace('cat__', ''), "importance": float(i)}
                        for f, i in sorted(zip(feature_names, importance), key=lambda x: x[1], reverse=True)[:10]
                    ]
                except:
                    feature_importance = [
                        {"feature": f, "importance": float(1/len(feature_cols))}
                        for f in feature_cols[:10]
                    ]
            else:
                feature_importance = [
                    {"feature": f, "importance": float(1/len(feature_cols))}
                    for f in feature_cols[:10]
                ]

            # Store predictions for scatter plot
            for actual, predicted in zip(y_test.values[:100], y_pred[:100]):
                predictions_data.append({
                    "actual": float(actual),
                    "predicted": float(predicted)
                })

    return {
        "metrics": results,
        "bestModel": best_model,
        "featureImportance": feature_importance or [],
        "predictions": predictions_data
    }


@app.post("/api/forecast")
async def generate_forecast(config: ForecastConfig):
    """Generate sales forecast with improved methods"""
    df = load_data()

    # Aggregate daily sales
    daily = df.groupby('Date_Only')['Total'].sum().reset_index()
    daily.columns = ['date', 'total']
    daily = daily.sort_values('date')

    # Fill missing dates with 0
    date_range = pd.date_range(start=daily['date'].min(), end=daily['date'].max())
    daily = daily.set_index('date').reindex(date_range, fill_value=0).reset_index()
    daily.columns = ['date', 'total']

    # FIXED: Use last date in data, not today's date
    last_data_date = daily['date'].max()

    # Get recent data for forecasting - use ONLY non-zero sales days for better accuracy
    recent_data = daily['total'].values
    non_zero_sales = recent_data[recent_data > 0]

    # Calculate base forecast from non-zero sales days
    if len(non_zero_sales) >= 30:
        base_avg = np.mean(non_zero_sales[-30:])  # Last 30 non-zero days
    elif len(non_zero_sales) >= 7:
        base_avg = np.mean(non_zero_sales[-14:])  # Last 14 non-zero days
    else:
        base_avg = np.mean(non_zero_sales) if len(non_zero_sales) > 0 else 50.0

    predictions = []
    day_names = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

    if config.method == 'exponential_smoothing':
        try:
            # Use non-zero data for exponential smoothing
            if len(non_zero_sales) >= 14:
                model = ExponentialSmoothing(
                    non_zero_sales[-60:] if len(non_zero_sales) >= 60 else non_zero_sales,
                    seasonal_periods=7,
                    trend='add',
                    seasonal='add'
                ).fit()
                forecast = model.forecast(config.horizon)
                # Ensure positive values
                forecast = np.maximum(forecast, base_avg * 0.3)
            else:
                forecast = [base_avg] * config.horizon
        except Exception as e:
            # Fallback to base average
            forecast = [base_avg] * config.horizon
    elif config.method == 'moving_average':
        # Use weighted moving average of non-zero days
        if len(non_zero_sales) >= 7:
            # Give more weight to recent data
            weights = np.linspace(0.5, 1.0, min(14, len(non_zero_sales)))
            recent_non_zero = non_zero_sales[-len(weights):]
            avg = np.average(recent_non_zero, weights=weights)
        else:
            avg = base_avg
        forecast = [avg] * config.horizon
    else:  # linear_trend
        # Use non-zero values for trend estimation
        if len(non_zero_sales) > 10:
            X = np.arange(len(non_zero_sales)).reshape(-1, 1)
            y = non_zero_sales
            from sklearn.linear_model import LinearRegression
            model = LinearRegression().fit(X, y)
            future_X = np.arange(len(non_zero_sales), len(non_zero_sales) + config.horizon).reshape(-1, 1)
            forecast = model.predict(future_X)
            # Ensure non-negative and reasonable bounds
            forecast = np.clip(forecast, base_avg * 0.3, base_avg * 3)
        else:
            forecast = [base_avg] * config.horizon

    # Calculate day-of-week factors from actual data (non-zero days only)
    df_recent = df[df['Date_Only'] >= (df['Date_Only'].max() - timedelta(days=90))]
    dow_totals = df_recent.groupby('DayOfWeek')['Total'].sum()
    dow_counts = df_recent.groupby('DayOfWeek')['Date_Only'].nunique()
    day_of_week_avg = dow_totals / dow_counts.replace(0, 1)
    overall_avg = day_of_week_avg.mean() if len(day_of_week_avg) > 0 else 1

    for i, pred in enumerate(forecast):
        # Start from the day after the last data date
        future_date = pd.Timestamp(last_data_date) + timedelta(days=i + 1)
        dow = future_date.weekday()

        # Apply day-of-week adjustment
        dow_factor = day_of_week_avg.get(dow, overall_avg) / overall_avg if overall_avg > 0 else 1
        adjusted_pred = float(max(0, pred)) * dow_factor

        predictions.append({
            "date": future_date.strftime('%Y-%m-%d'),
            "predicted": float(max(0, adjusted_pred)),
            "dayOfWeek": day_names[dow]
        })

    total_predicted = sum(p['predicted'] for p in predictions)
    avg_daily = total_predicted / len(predictions) if predictions else 0
    min_predicted = min(p['predicted'] for p in predictions) if predictions else 0
    max_predicted = max(p['predicted'] for p in predictions) if predictions else 0

    # Also include historical data for chart display
    historical = []
    for _, row in daily.tail(60).iterrows():
        historical.append({
            "date": row['date'].strftime('%Y-%m-%d'),
            "total": float(row['total'])
        })

    return {
        "predictions": predictions,
        "historical": historical,
        "totalPredicted": total_predicted,
        "avgDaily": avg_daily,
        "minPredicted": min_predicted,
        "maxPredicted": max_predicted,
        "lastDataDate": last_data_date.strftime('%Y-%m-%d'),
        "baseAverage": float(base_avg)
    }


@app.get("/api/forecast/regional")
async def get_regional_forecast():
    """Get improved forecast for top regions using non-zero averages"""
    df = load_data()

    top_regions = df['Gouvernorat'].value_counts().head(10).index

    results = []
    for region in top_regions:
        region_data = df[df['Gouvernorat'] == region]

        # Group by date
        daily_sales = region_data.groupby('Date_Only')['Total'].sum()

        # Fill missing dates
        date_range = pd.date_range(start=daily_sales.index.min(), end=daily_sales.index.max())
        daily_sales_filled = daily_sales.reindex(date_range, fill_value=0)

        # IMPROVED: Use non-zero day averages
        recent_days = daily_sales_filled.tail(30)
        non_zero_recent = recent_days[recent_days > 0]

        if len(non_zero_recent) >= 3:
            forecast = float(non_zero_recent.mean())
        else:
            forecast = float(daily_sales_filled.rolling(window=7).mean().iloc[-1])

        results.append({
            "region": region,
            "predicted": forecast,
            "totalSales": float(region_data['Total'].sum()),
            "daysWithSales": len(non_zero_recent)
        })

    return results


@app.get("/api/forecast/products")
async def get_product_forecast():
    """Get improved forecast for top products using non-zero averages"""
    load_data()  # Ensure data is loaded

    if df_exploded is None or len(df_exploded) == 0:
        products = await get_product_data()
        return [
            {"product": p['product'], "predicted": float(p['avgQuantity'])}
            for p in products[:10]
        ]

    top_products = df_exploded['Product'].value_counts().head(10).index

    results = []
    for product in top_products:
        product_data = df_exploded[df_exploded['Product'] == product]

        # Group by date
        daily_data = product_data.groupby('Date_Only')['Quantity'].sum()

        # Fill missing dates
        date_range = pd.date_range(start=daily_data.index.min(), end=daily_data.index.max())
        daily_filled = daily_data.reindex(date_range, fill_value=0)

        # IMPROVED: Use non-zero day averages
        recent_days = daily_filled.tail(30)
        non_zero_recent = recent_days[recent_days > 0]

        if len(non_zero_recent) >= 3:
            forecast = float(non_zero_recent.mean())
        else:
            forecast = float(daily_filled.rolling(window=7).mean().iloc[-1])

        results.append({
            "product": product,
            "predicted": forecast,
            "totalQuantity": int(product_data['Quantity'].sum()),
            "daysWithSales": len(non_zero_recent)
        })

    return results


@app.get("/api/insights")
async def get_insights():
    """Get business insights computed from actual data"""
    df = load_data()

    # Calculate actual insights
    # Best day of week
    day_sales = df.groupby('DayOfWeek')['Total'].mean()
    best_day_idx = day_sales.idxmax()
    days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    best_day = days[best_day_idx]
    peak_increase = ((day_sales.max() / day_sales.mean()) - 1) * 100

    # Geographic concentration
    region_sales = df.groupby('Gouvernorat')['Total'].sum().sort_values(ascending=False)
    top_2_share = (region_sales.head(2).sum() / region_sales.sum()) * 100

    # Premium customer analysis
    segment_counts = df['CustomerSegment'].value_counts()
    segment_revenue = df.groupby('CustomerSegment')['Total'].sum()
    premium_pct = (segment_counts.get('Premium', 0) / len(df)) * 100
    premium_revenue_pct = (segment_revenue.get('Premium', 0) / df['Total'].sum()) * 100

    # Cross-sell potential
    single_product_orders = (df['Unique_Products_Count'] == 1).sum()
    single_product_pct = (single_product_orders / len(df)) * 100

    return {
        "keyFindings": [
            {
                "title": "Geographic Concentration",
                "description": f"{top_2_share:.0f}% of revenue from top 2 regions",
                "impact": "High Risk" if top_2_share > 50 else "Moderate"
            },
            {
                "title": "Premium Customer Value",
                "description": f"{premium_pct:.1f}% customers = {premium_revenue_pct:.0f}% revenue",
                "impact": "Growth Opportunity"
            },
            {
                "title": f"{best_day} Sales Peak",
                "description": f"{peak_increase:.0f}% higher than average",
                "impact": "Optimization Opportunity"
            },
            {
                "title": "Cross-Sell Potential",
                "description": f"{single_product_pct:.0f}% single-product orders",
                "impact": "Revenue Potential"
            }
        ],
        "recommendations": [
            {
                "title": "Cross-Selling Initiative",
                "current": f"{single_product_pct:.0f}% single-product orders",
                "opportunity": "Increase AOV by 15-25%",
                "action": "Create product bundles",
                "expectedImpact": "+15% AOV"
            },
            {
                "title": "Regional Expansion",
                "current": f"{top_2_share:.0f}% revenue concentrated",
                "opportunity": "Diversify revenue streams",
                "action": f"Marketing in {region_sales.index[2]}, {region_sales.index[3]}",
                "expectedImpact": "+20% diversification"
            }
        ]
    }


# ============ DATA UPLOAD ENDPOINTS ============

class UploadResponse(BaseModel):
    success: bool
    message: str
    rowsAdded: int = 0
    totalRows: int = 0
    newDateRange: Optional[Dict[str, str]] = None


@app.post("/api/data/upload", response_model=UploadResponse)
async def upload_csv(file: UploadFile = File(...)):
    """
    Upload CSV file to enrich/update the dataset.
    Expected columns: Date de création, Client, Gouvernorat, Articles, Nombre d'articles, Total
    """
    global df_global, df_processed, df_exploded

    # Validate file type
    if not file.filename.endswith(('.csv', '.xlsx', '.xls')):
        raise HTTPException(
            status_code=400,
            detail="Invalid file type. Please upload CSV or Excel file."
        )

    try:
        # Read uploaded file
        contents = await file.read()

        if file.filename.endswith('.csv'):
            new_df = pd.read_csv(io.BytesIO(contents))
        else:
            new_df = pd.read_excel(io.BytesIO(contents))

        # Validate required columns
        required_columns = ['Date de création', 'Client', 'Gouvernorat', 'Articles', 'Total']
        missing_cols = [col for col in required_columns if col not in new_df.columns]

        if missing_cols:
            # Try alternative column names
            alt_mapping = {
                'Date de création': ['date', 'Date', 'date_creation', 'created_at'],
                'Client': ['client', 'customer', 'Customer'],
                'Gouvernorat': ['gouvernorat', 'region', 'Region'],
                'Articles': ['articles', 'products', 'Products'],
                'Total': ['total', 'amount', 'Amount', 'price']
            }

            for req_col in missing_cols:
                for alt in alt_mapping.get(req_col, []):
                    if alt in new_df.columns:
                        new_df.rename(columns={alt: req_col}, inplace=True)
                        break

            # Check again
            missing_cols = [col for col in required_columns if col not in new_df.columns]
            if missing_cols:
                raise HTTPException(
                    status_code=400,
                    detail=f"Missing required columns: {', '.join(missing_cols)}. Required: {', '.join(required_columns)}"
                )

        # Add Nombre d'articles if missing
        if "Nombre d'articles" not in new_df.columns:
            new_df["Nombre d'articles"] = 1

        # Convert date column
        new_df['Date de création'] = pd.to_datetime(new_df['Date de création'], format='mixed', errors='coerce')

        # Remove rows with invalid dates
        invalid_dates = new_df['Date de création'].isna().sum()
        new_df = new_df.dropna(subset=['Date de création'])

        if len(new_df) == 0:
            raise HTTPException(
                status_code=400,
                detail="No valid data rows found after parsing dates."
            )

        # Load existing data
        existing_df = pd.read_excel(DATA_PATH)
        existing_df['Date de création'] = pd.to_datetime(existing_df['Date de création'], format='mixed')

        original_count = len(existing_df)

        # Merge: append new data, remove duplicates based on Client + Date + Total
        combined_df = pd.concat([existing_df, new_df], ignore_index=True)

        # Remove duplicates (keep first occurrence)
        combined_df = combined_df.drop_duplicates(
            subset=['Client', 'Date de création', 'Total'],
            keep='first'
        )

        rows_added = len(combined_df) - original_count

        # Save combined data
        backup_path = DATA_PATH.with_suffix('.xlsx.backup')
        shutil.copy(DATA_PATH, backup_path)

        combined_df.to_excel(DATA_PATH, index=False)

        # Reset cached data to force reload
        df_global = None
        df_processed = None
        df_exploded = None

        # Get new date range
        new_date_range = {
            "start": combined_df['Date de création'].min().isoformat(),
            "end": combined_df['Date de création'].max().isoformat()
        }

        return UploadResponse(
            success=True,
            message=f"Successfully uploaded {file.filename}. Added {rows_added} new rows." +
                    (f" Skipped {invalid_dates} rows with invalid dates." if invalid_dates > 0 else ""),
            rowsAdded=rows_added,
            totalRows=len(combined_df),
            newDateRange=new_date_range
        )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")


@app.get("/api/data/upload/template")
async def get_upload_template():
    """Get the expected CSV template format"""
    return {
        "requiredColumns": [
            {"name": "Date de création", "type": "datetime", "example": "2024-01-15 10:30:00"},
            {"name": "Client", "type": "string", "example": "Client Name"},
            {"name": "Gouvernorat", "type": "string", "example": "Tunis"},
            {"name": "Articles", "type": "string", "example": "2*Product A - 1*Product B"},
            {"name": "Total", "type": "number", "example": 150.00}
        ],
        "optionalColumns": [
            {"name": "Nombre d'articles", "type": "integer", "example": 3}
        ],
        "notes": [
            "Dates should be in ISO format or DD/MM/YYYY format",
            "Articles format: quantity*product name, separated by ' - ' for multiple products",
            "Duplicate entries (same Client + Date + Total) will be skipped",
            "A backup of existing data is created before merging"
        ]
    }


@app.post("/api/data/reset")
async def reset_data():
    """Reset data cache to reload from file"""
    global df_global, df_processed, df_exploded

    df_global = None
    df_processed = None
    df_exploded = None

    # Reload data
    load_data()

    return {"success": True, "message": "Data cache reset and reloaded"}


@app.get("/api/data/backup/list")
async def list_backups():
    """List available data backups"""
    backup_dir = DATA_PATH.parent
    backups = list(backup_dir.glob("*.backup")) + list(backup_dir.glob("*.xlsx.bak*"))

    return {
        "backups": [
            {
                "filename": b.name,
                "path": str(b),
                "size": b.stat().st_size,
                "modified": datetime.fromtimestamp(b.stat().st_mtime).isoformat()
            }
            for b in sorted(backups, key=lambda x: x.stat().st_mtime, reverse=True)
        ]
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
