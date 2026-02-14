"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Target, Droplets, HeartPulse, Plus, Calendar, Zap } from 'lucide-react';
import { LogCycleDialog } from './log-cycle-form';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';

const cycleData = [
  { month: 'Jan', length: 28 },
  { month: 'Feb', length: 29 },
  { month: 'Mar', length: 27 },
  { month: 'Apr', length: 28 },
  { month: 'May', length: 30 },
  { month: 'Jun', length: 28 },
];

export function DashboardCards() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next Period</CardTitle>
            <Droplets className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">In 12 days</div>
            <p className="text-xs text-muted-foreground">July 25, 2024</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fertile Window</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">July 10-15</div>
            <p className="text-xs text-muted-foreground">Ovulation on July 14</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Phase</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Follicular</div>
            <p className="text-xs text-muted-foreground">Day 5 of your cycle</p>
          </CardContent>
        </Card>
        <Card className="flex flex-col justify-center bg-primary text-primary-foreground">
          <CardHeader className="pb-2">
            <CardTitle className="font-headline text-xl">
              Track Your Cycle
            </CardTitle>
          </CardHeader>
          <CardContent>
            <LogCycleDialog>
              <Button size="sm" variant="secondary" className="w-full">
                <Plus className="mr-2 h-4 w-4" /> Log Period
              </Button>
            </LogCycleDialog>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="font-headline text-xl">
              Cycle Length History
            </CardTitle>
            <CardDescription>Your cycle length over the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cycleData}>
                <XAxis
                  dataKey="month"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}d`}
                />
                <Bar dataKey="length" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline text-xl">Today's Insights</CardTitle>
            <CardDescription>Tips for the follicular phase.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-secondary p-3">
                <Zap className="h-5 w-5 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">Energy Boost</h3>
                <p className="text-sm text-muted-foreground">
                  Your energy levels are rising. It's a great time for high-intensity workouts.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-secondary p-3">
                <HeartPulse className="h-5 w-5 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">Nutrition Tip</h3>
                <p className="text-sm text-muted-foreground">
                  Focus on lean proteins and leafy greens to support follicle development.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-secondary p-3">
                <Calendar className="h-5 w-5 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">Plan Ahead</h3>
                <p className="text-sm text-muted-foreground">
                  Your mood is likely stable and positive. A good time for social events and planning.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
