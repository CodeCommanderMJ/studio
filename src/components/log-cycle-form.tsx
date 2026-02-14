"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar as CalendarIcon, Grip, PlusCircle, X } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const allSymptoms = ["Cramps", "Bloating", "Headache", "Fatigue", "Acne", "Backache"];
const allMoods = ["Happy", "Sad", "Anxious", "Irritable", "Calm", "Energetic"];

export function LogCycleDialog({ children }: { children: React.ReactNode }) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [cycleLength, setCycleLength] = useState(28);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [moods, setMoods] = useState<string[]>([]);

  const toggleSelection = (
    item: string,
    selection: string[],
    setSelection: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (selection.includes(item)) {
      setSelection(selection.filter((s) => s !== item));
    } else {
      setSelection([...selection, item]);
    }
  };
  
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Log Your Cycle</DialogTitle>
          <DialogDescription>
            Add details about your recent cycle. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="period-date" className="text-right">
              Period Start
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={'outline'}
                  className={cn(
                    'col-span-3 justify-start text-left font-normal',
                    !date && 'text-muted-foreground'
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, 'PPP') : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="cycle-length" className="text-right">
              Cycle Length
            </Label>
            <Input
              id="cycle-length"
              type="number"
              value={cycleLength}
              onChange={(e) => setCycleLength(parseInt(e.target.value))}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            <Label className="text-right pt-2">Symptoms</Label>
            <div className="col-span-3 space-y-2">
              <div className="flex flex-wrap gap-2">
                {symptoms.map(symptom => (
                  <Badge key={symptom} variant="secondary" className="flex items-center gap-1">
                    {symptom}
                    <button onClick={() => toggleSelection(symptom, symptoms, setSymptoms)}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm" className="h-8">
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Symptom
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-56 p-2">
                  <div className="grid gap-1">
                    {allSymptoms.filter(s => !symptoms.includes(s)).map(symptom => (
                      <Button variant="ghost" key={symptom} size="sm" className="justify-start" onClick={() => toggleSelection(symptom, symptoms, setSymptoms)}>
                        {symptom}
                      </Button>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            <Label className="text-right pt-2">Mood</Label>
             <div className="col-span-3 space-y-2">
              <div className="flex flex-wrap gap-2">
                {moods.map(mood => (
                  <Badge key={mood} variant="secondary" className="flex items-center gap-1">
                    {mood}
                    <button onClick={() => toggleSelection(mood, moods, setMoods)}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm" className="h-8">
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Mood
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-56 p-2">
                  <div className="grid gap-1">
                    {allMoods.filter(m => !moods.includes(m)).map(mood => (
                      <Button variant="ghost" key={mood} size="sm" className="justify-start" onClick={() => toggleSelection(mood, moods, setMoods)}>
                        {mood}
                      </Button>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Save Cycle Data</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
