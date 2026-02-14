"use client";

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { addDays, format } from 'date-fns';

export default function CalendarPage() {
  const today = new Date();
  const [date, setDate] = useState<Date | undefined>(today);

  // Mock data for cycle phases
  const periodStart = addDays(today, -5);
  const periodEnd = addDays(today, -1);
  const fertileStart = addDays(today, 5);
  const fertileEnd = addDays(today, 10);
  const ovulationDay = addDays(today, 8);

  const modifiers = {
    period: { from: periodStart, to: periodEnd },
    fertile: { from: fertileStart, to: fertileEnd },
    ovulation: ovulationDay,
  };

  const modifiersStyles = {
    period: {
      backgroundColor: 'hsl(var(--accent))',
      color: 'hsl(var(--accent-foreground))',
    },
    fertile: {
      backgroundColor: 'hsl(var(--secondary))',
    },
    ovulation: {
      color: 'white',
      backgroundColor: 'hsl(var(--primary))',
    },
  };

  const selectedDayInfo = () => {
    if (!date) return "Select a day to see details.";
    if (date >= periodStart && date <= periodEnd) return "Period day. You may feel tired.";
    if (date >= fertileStart && date <= fertileEnd) return "Fertile window. Energy levels may be high.";
    if (format(date, 'yyyy-MM-dd') === format(ovulationDay, 'yyyy-MM-dd')) return "Predicted ovulation day.";
    return "Luteal phase. You might experience PMS symptoms soon.";
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl text-foreground">
          Cycle Calendar
        </h1>
        <p className="text-lg text-muted-foreground">
          Visualize your menstrual cycle and key phases.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardContent className="p-2 md:p-4">
             <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="w-full"
                modifiers={modifiers}
                modifiersStyles={modifiersStyles}
              />
          </CardContent>
        </Card>
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl">Legend</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
               <div className="flex items-center gap-2">
                 <div className="h-4 w-4 rounded-full" style={modifiersStyles.period}></div>
                 <span>Period</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="h-4 w-4 rounded-full" style={modifiersStyles.fertile}></div>
                 <span>Fertile Window</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="h-4 w-4 rounded-full" style={modifiersStyles.ovulation}></div>
                 <span>Ovulation Day</span>
               </div>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl">
                {date ? format(date, 'MMMM d') : 'Details'}
              </CardTitle>
              <CardDescription>
                Insights for the selected day.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{selectedDayInfo()}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
