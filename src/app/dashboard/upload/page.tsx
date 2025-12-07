'use client';

import { useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Upload,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  Download,
  RefreshCw,
  FileText,
  Calendar,
  Database,
  Info
} from "lucide-react";
import { toast } from "sonner";

interface UploadResponse {
  success: boolean;
  message: string;
  rowsAdded: number;
  totalRows: number;
  newDateRange?: {
    start: string;
    end: string;
  };
}

interface TemplateInfo {
  requiredColumns: Array<{
    name: string;
    type: string;
    example: string;
  }>;
  optionalColumns: Array<{
    name: string;
    type: string;
    example: string;
  }>;
  notes: string[];
}

export default function DataUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadResult, setUploadResult] = useState<UploadResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [templateInfo, setTemplateInfo] = useState<TemplateInfo | null>(null);
  const [dragActive, setDragActive] = useState(false);

  // Fetch template info on mount
  useState(() => {
    fetch('http://localhost:8000/api/data/upload/template')
      .then(res => res.json())
      .then(data => setTemplateInfo(data))
      .catch(err => console.error('Failed to fetch template:', err));
  });

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.name.endsWith('.csv') || droppedFile.name.endsWith('.xlsx') || droppedFile.name.endsWith('.xls')) {
        setFile(droppedFile);
        setError(null);
        setUploadResult(null);
      } else {
        setError('Please upload a CSV or Excel file');
      }
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
      setUploadResult(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setUploadProgress(0);
    setError(null);
    setUploadResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90));
      }, 200);

      const response = await fetch('http://localhost:8000/api/data/upload', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Upload failed');
      }

      setUploadResult(data);
      toast.success(`Added ${data.rowsAdded} new rows to the dataset`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleResetCache = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/data/reset', {
        method: 'POST',
      });
      const data = await response.json();
      if (data.success) {
        toast.success('Data cache reset successfully');
      }
    } catch (err) {
      toast.error('Failed to reset cache');
    }
  };

  const downloadTemplate = () => {
    const csvContent = `Date de création,Client,Gouvernorat,Articles,Nombre d'articles,Total
2024-10-15 10:30:00,John Doe,Tunis,2*Product A - 1*Product B,3,150.00
2024-10-16 14:45:00,Jane Smith,Sfax,1*Product C,1,45.50`;

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sales_data_template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Data Upload</h1>
        <p className="text-muted-foreground">
          Upload new sales data to enrich and update your analytics
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Upload Card */}
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Upload Data
            </CardTitle>
            <CardDescription>
              Upload a CSV or Excel file with your sales data
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Drop Zone */}
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive
                  ? 'border-primary bg-primary/5'
                  : file
                    ? 'border-green-500 bg-green-500/5'
                    : 'border-muted-foreground/25 hover:border-primary/50'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              {file ? (
                <div className="space-y-2">
                  <FileSpreadsheet className="h-12 w-12 mx-auto text-green-500" />
                  <p className="font-medium">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFile(null)}
                  >
                    Remove
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload className="h-12 w-12 mx-auto text-muted-foreground" />
                  <p className="font-medium">Drag and drop your file here</p>
                  <p className="text-sm text-muted-foreground">
                    or click to browse
                  </p>
                  <input
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    style={{ position: 'absolute', top: 0, left: 0 }}
                  />
                </div>
              )}
            </div>

            {/* Hidden file input for click */}
            <input
              type="file"
              id="file-upload"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileChange}
              className="hidden"
            />

            {!file && (
              <Button
                variant="outline"
                className="w-full"
                onClick={() => document.getElementById('file-upload')?.click()}
              >
                <FileSpreadsheet className="mr-2 h-4 w-4" />
                Browse Files
              </Button>
            )}

            {/* Upload Progress */}
            {uploading && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Uploading...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} />
              </div>
            )}

            {/* Upload Button */}
            {file && !uploading && !uploadResult && (
              <Button
                className="w-full"
                onClick={handleUpload}
              >
                <Upload className="mr-2 h-4 w-4" />
                Upload & Merge Data
              </Button>
            )}

            {/* Error */}
            {error && (
              <div className="flex items-start gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                <div>
                  <p className="font-medium text-destructive">Upload Failed</p>
                  <p className="text-sm text-muted-foreground">{error}</p>
                </div>
              </div>
            )}

            {/* Success */}
            {uploadResult && uploadResult.success && (
              <div className="space-y-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <p className="font-medium text-green-700 dark:text-green-400">Upload Successful</p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Rows Added</p>
                    <p className="font-semibold text-lg">{uploadResult.rowsAdded}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Total Rows</p>
                    <p className="font-semibold text-lg">{uploadResult.totalRows}</p>
                  </div>
                </div>
                {uploadResult.newDateRange && (
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4" />
                    <span>
                      Data range: {new Date(uploadResult.newDateRange.start).toLocaleDateString()}
                      {' - '}
                      {new Date(uploadResult.newDateRange.end).toLocaleDateString()}
                    </span>
                  </div>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setFile(null);
                    setUploadResult(null);
                  }}
                >
                  Upload Another File
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Template Info Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              File Format
            </CardTitle>
            <CardDescription>
              Required columns and format specification
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Required Columns */}
            <div>
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Badge variant="destructive" className="text-xs">Required</Badge>
                Columns
              </h4>
              <div className="space-y-2">
                {templateInfo?.requiredColumns.map((col, i) => (
                  <div key={i} className="flex items-center justify-between p-2 bg-muted/50 rounded text-sm">
                    <span className="font-mono">{col.name}</span>
                    <span className="text-muted-foreground">{col.example}</span>
                  </div>
                )) || (
                  <>
                    <div className="flex items-center justify-between p-2 bg-muted/50 rounded text-sm">
                      <span className="font-mono">Date de création</span>
                      <span className="text-muted-foreground">2024-01-15 10:30:00</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-muted/50 rounded text-sm">
                      <span className="font-mono">Client</span>
                      <span className="text-muted-foreground">Client Name</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-muted/50 rounded text-sm">
                      <span className="font-mono">Gouvernorat</span>
                      <span className="text-muted-foreground">Tunis</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-muted/50 rounded text-sm">
                      <span className="font-mono">Articles</span>
                      <span className="text-muted-foreground">2*Product A</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-muted/50 rounded text-sm">
                      <span className="font-mono">Total</span>
                      <span className="text-muted-foreground">150.00</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-blue-500" />
                <span className="font-medium text-sm">Notes</span>
              </div>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Dates in ISO or DD/MM/YYYY format</li>
                <li>Articles: qty*name, separated by " - "</li>
                <li>Duplicates are automatically skipped</li>
                <li>Backup created before each merge</li>
              </ul>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={downloadTemplate}
              >
                <Download className="mr-2 h-4 w-4" />
                Download Template
              </Button>
              <Button
                variant="outline"
                onClick={handleResetCache}
              >
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Status Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Current Data Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DataStatusDisplay />
        </CardContent>
      </Card>
    </div>
  );
}

function DataStatusDisplay() {
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useState(() => {
    fetch('http://localhost:8000/api/data/summary')
      .then(res => res.json())
      .then(data => {
        setSummary(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  });

  if (loading) {
    return <p className="text-muted-foreground">Loading data status...</p>;
  }

  if (!summary) {
    return <p className="text-muted-foreground">Could not load data status. Make sure the backend is running.</p>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="text-center p-4 bg-muted/50 rounded-lg">
        <p className="text-2xl font-bold">{summary.totalOrders?.toLocaleString()}</p>
        <p className="text-sm text-muted-foreground">Total Orders</p>
      </div>
      <div className="text-center p-4 bg-muted/50 rounded-lg">
        <p className="text-2xl font-bold">{summary.totalRevenue?.toLocaleString()} TND</p>
        <p className="text-sm text-muted-foreground">Total Revenue</p>
      </div>
      <div className="text-center p-4 bg-muted/50 rounded-lg">
        <p className="text-2xl font-bold">{summary.uniqueRegions}</p>
        <p className="text-sm text-muted-foreground">Regions</p>
      </div>
      <div className="text-center p-4 bg-muted/50 rounded-lg">
        <p className="text-2xl font-bold">{summary.uniqueProducts}</p>
        <p className="text-sm text-muted-foreground">Products</p>
      </div>
      {summary.dateRange && (
        <div className="col-span-2 md:col-span-4 text-center p-3 bg-primary/5 rounded-lg">
          <p className="text-sm">
            <Calendar className="inline h-4 w-4 mr-1" />
            Data Range: {new Date(summary.dateRange.start).toLocaleDateString()} - {new Date(summary.dateRange.end).toLocaleDateString()}
          </p>
        </div>
      )}
    </div>
  );
}
