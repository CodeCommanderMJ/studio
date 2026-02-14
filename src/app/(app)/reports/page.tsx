"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, Pizza, Dumbbell, BarChart, AlertTriangle, FileText } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import {
  generateAIHealthCycleReport,
  type AIHealthCycleReportInput,
  type AIHealthCycleReportOutput,
} from '@/ai/flows/ai-health-cycle-report';

// Mock data to simulate user's cycle history from Firestore
const mockCycleHistory: AIHealthCycleReportInput = {
  cycleHistory: [
    { lastPeriod: "2024-05-20", cycleLength: 28, symptoms: ["cramps", "fatigue"], mood: ["irritable"] },
    { lastPeriod: "2024-04-22", cycleLength: 28, symptoms: ["headaches"], mood: ["sad", "anxious"] },
    { lastPeriod: "2024-03-24", cycleLength: 29, symptoms: ["cramps", "bloating"], mood: ["calm"] },
    { lastPeriod: "2024-02-25", cycleLength: 28, symptoms: ["fatigue"], mood: ["happy", "energetic"] },
  ],
};


export default function ReportsPage() {
  const [report, setReport] = useState<AIHealthCycleReportOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateReport = async () => {
    setIsLoading(true);
    setReport(null);
    setError(null);
    try {
      const result = await generateAIHealthCycleReport(mockCycleHistory);
      setReport(result);
    } catch (e) {
      setError("Failed to generate report. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const ReportSkeleton = () => (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </CardContent>
      </Card>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-headline text-3xl md:text-4xl text-foreground">
            AI Health Reports
          </h1>
          <p className="text-lg text-muted-foreground">
            Get personalized insights based on your cycle history.
          </p>
        </div>
        <Button onClick={handleGenerateReport} disabled={isLoading}>
          <FileText className="mr-2 h-4 w-4" />
          {isLoading ? 'Generating...' : 'Generate New Report'}
        </Button>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {isLoading && <ReportSkeleton />}

      {!report && !isLoading && (
         <Card className="flex flex-col items-center justify-center py-20 text-center">
          <CardHeader>
            <div className="mx-auto mb-4 rounded-full bg-secondary p-4">
              <BarChart className="h-10 w-10 text-secondary-foreground" />
            </div>
            <CardTitle className="font-headline text-2xl">Ready for your health summary?</CardTitle>
            <CardDescription>
              Click "Generate New Report" to get an AI-powered analysis of your menstrual cycle.
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      {report && (
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2 text-xl">
                <BarChart className="h-5 w-5" /> Cycle Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{report.summary}</p>
            </CardContent>
          </Card>
          
          {report.irregularitiesDetected && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Irregularities Detected!</AlertTitle>
              <AlertDescription>{report.irregularitiesDescription}</AlertDescription>
            </Alert>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2 text-xl">
                  <Dumbbell className="h-5 w-5" /> Lifestyle Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                  {report.lifestyleTips.map((tip, i) => <li key={i}>{tip}</li>)}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2 text-xl">
                  <Pizza className="h-5 w-5" /> Nutrition Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                  {report.nutritionTips.map((tip, i) => <li key={i}>{tip}</li>)}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
