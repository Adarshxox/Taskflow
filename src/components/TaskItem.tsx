"use client";

import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { BrainCircuit, MoreVertical, Trash2 } from 'lucide-react';

import { Checkbox } from '@/components/ui/checkbox';
import { Badge, type BadgeProps } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import type { Task, Priority } from '@/lib/types';

type TaskItemProps = {
  task: Task;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onScheduleTask: (task: Task) => void;
};

const priorityConfig: Record<Priority, {
  borderColor: string;
  badgeProps: BadgeProps & {className?: string};
}> = {
  low: {
    borderColor: 'border-l-secondary',
    badgeProps: { variant: 'secondary' }
  },
  medium: {
    borderColor: 'border-l-primary',
    badgeProps: { variant: 'default' }
  },
  high: {
    borderColor: 'border-l-accent',
    badgeProps: { variant: 'outline', className: 'border-accent text-accent font-semibold' }
  }
};

export function TaskItem({ task, onToggleTask, onDeleteTask, onScheduleTask }: TaskItemProps) {
  const config = priorityConfig[task.priority];

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="list-none"
    >
      <Card className={cn('transition-all duration-300 border-l-4', task.completed ? 'bg-card/50' : 'bg-card', config.borderColor)}>
        <CardContent className="p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <Checkbox
              id={`task-${task.id}`}
              checked={task.completed}
              onCheckedChange={() => onToggleTask(task.id)}
              aria-label={`Mark ${task.name} as ${task.completed ? 'incomplete' : 'complete'}`}
              className="transition-all"
            />
            <div className="grid gap-1.5 flex-1 min-w-0">
              <label
                htmlFor={`task-${task.id}`}
                className={cn(
                  'font-medium cursor-pointer truncate',
                  task.completed && 'line-through text-muted-foreground'
                )}
              >
                {task.name}
              </label>
              <p className="text-sm text-muted-foreground">
                Due: {format(new Date(task.dueDate), 'PPP')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge {...config.badgeProps}>{task.priority}</Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                  <span className="sr-only">More options</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onScheduleTask(task)}>
                  <BrainCircuit className="mr-2 h-4 w-4" />
                  AI Suggest Time
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onDeleteTask(task.id)} className="text-destructive focus:text-destructive focus:bg-destructive/10">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardContent>
      </Card>
    </motion.li>
  );
}
