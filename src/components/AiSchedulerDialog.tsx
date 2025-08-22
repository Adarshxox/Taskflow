"use client";

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Loader2 } from 'lucide-react';

import type { Task } from '@/lib/types';
import { suggestTaskSchedule, type SuggestTaskScheduleOutput } from '@/ai/flows/suggest-task-schedule';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from "@/hooks/use-toast";

type AiSchedulerDialogProps = {
  task: Task;
  onClose: () => void;
  onUpdateTask: (id: string, newDueDate: Date) => void;
};

export function AiSchedulerDialog({ task, onClose, onUpdateTask }: AiSchedulerDialogProps) {
  const [loading, setLoading] = useState(true);
  const [suggestion, setSuggestion] = useState<SuggestTaskScheduleOutput | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    let isMounted = true;
    const getSuggestion = async () => {
      try {
        setLoading(true);
        const result = await suggestTaskSchedule({
          taskName: task.name,
          dueDate: task.dueDate,
          priority: task.priority,
          currentTime: new Date().toISOString(),
        });
        if (isMounted) {
          setSuggestion(result);
        }
      } catch (e) {
        if (isMounted) {
            toast({
              title: "AI Error",
              description: "Could not get a scheduling suggestion. Please try again later.",
              variant: "destructive"
            });
            console.error(e);
            onClose();
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    getSuggestion();
    
    return () => { isMounted = false; };
  }, [task, toast, onClose]);

  const handleAccept = () => {
    if (suggestion) {
      onUpdateTask(task.id, new Date(suggestion.suggestedTime));
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>AI Schedule Suggestion</DialogTitle>
          <DialogDescription>
            For your task: <span className="font-semibold text-primary">"{task.name}"</span>
          </DialogDescription>
        </DialogHeader>
        
        {loading && (
          <div className="flex items-center justify-center p-8 space-x-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">The AI is thinking...</p>
          </div>
        )}

        {suggestion && !loading && (
          <div className="space-y-4 my-4">
            <div className="p-4 bg-primary/10 rounded-lg text-center">
              <h3 className="font-semibold text-primary">Suggested Time</h3>
              <p className="font-bold text-lg text-primary">
                {format(new Date(suggestion.suggestedTime), "PPP 'at' p")}
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Reasoning:</h3>
              <p className="text-muted-foreground italic p-3 bg-muted rounded-md">"{suggestion.reasoning}"</p>
            </div>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleAccept} disabled={loading || !suggestion}>
            Accept Suggestion
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
