"use client";

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { aiHealthAssistantChat } from '@/ai/flows/ai-health-assistant-chat';
import { SheCareLogo } from '../icons';

const chatSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty'),
});

type ChatInput = z.infer<typeof chatSchema>;

type Message = {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  healthAlert?: string;
};

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      text: "Hello! I'm SHECare, your AI health assistant. How can I help you today? You can ask me about your cycle, symptoms, or general reproductive health.",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChatInput>({
    resolver: zodResolver(chatSchema),
  });

  const onSubmit: SubmitHandler<ChatInput> = async (data) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: data.message,
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    reset();

    try {
      const result = await aiHealthAssistantChat({ message: data.message });
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: result.response,
        healthAlert: result.healthAlert,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: 'Sorry, I encountered an error. Please try again later.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="h-[calc(100vh-8rem)] flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">AI Health Assistant</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow overflow-hidden">
        <ScrollArea className="h-full pr-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-3 ${
                  message.role === 'user' ? 'justify-end' : ''
                }`}
              >
                {message.role === 'assistant' && (
                  <Avatar className="h-8 w-8 border">
                     <div className="flex h-full w-full items-center justify-center bg-primary text-primary-foreground">
                       <SheCareLogo className="h-5 w-5" />
                     </div>
                  </Avatar>
                )}
                <div
                  className={`max-w-xs md:max-w-md lg:max-w-lg rounded-lg p-3 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  {message.healthAlert && message.healthAlert !== "None" && (
                    <Alert variant="destructive" className="mt-2">
                      <Terminal className="h-4 w-4" />
                      <AlertTitle>Health Alert!</AlertTitle>
                      <AlertDescription>{message.healthAlert}</AlertDescription>
                    </Alert>
                  )}
                </div>

                {message.role === 'user' && (
                  <Avatar className="h-8 w-8 border">
                    <AvatarImage src="https://picsum.photos/seed/user/100/100" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3">
                 <Avatar className="h-8 w-8 border">
                     <div className="flex h-full w-full items-center justify-center bg-primary text-primary-foreground">
                       <SheCareLogo className="h-5 w-5" />
                     </div>
                  </Avatar>
                <div className="max-w-xs md:max-w-md lg:max-w-lg rounded-lg p-3 bg-muted space-y-2">
                  <Skeleton className="h-4 w-48" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter>
        <form onSubmit={handleSubmit(onSubmit)} className="flex w-full items-start gap-2">
          <div className="flex-grow grid gap-1">
            <Input
              {...register('message')}
              placeholder="Type your health question..."
              autoComplete="off"
              disabled={isLoading}
            />
            {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
          </div>
          <Button type="submit" disabled={isLoading}>
            Send
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
