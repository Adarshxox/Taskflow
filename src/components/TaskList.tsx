"use client";

import { AnimatePresence, motion } from 'framer-motion';
import { TaskItem } from './TaskItem';
import type { Task } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { isToday, isFuture, isPast, parseISO } from 'date-fns';

type TaskListProps = {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onScheduleTask: (task: Task) => void;
};

export function TaskList({ tasks, onToggleTask, onDeleteTask, onScheduleTask }: TaskListProps) {
  const sortedTasks = [...tasks].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  const todayTasks = sortedTasks.filter(task => isToday(parseISO(task.dueDate)));
  const upcomingTasks = sortedTasks.filter(task => isFuture(parseISO(task.dueDate)) && !isToday(parseISO(task.dueDate)));
  const pastTasks = sortedTasks.filter(task => isPast(parseISO(task.dueDate)) && !isToday(parseISO(task.dueDate)));

  const renderTaskList = (taskList: Task[], emptyMessage: string) => {
    if (taskList.length === 0) {
      return <p className="text-muted-foreground text-center py-8">{emptyMessage}</p>;
    }
    return (
      <motion.ul layout className="space-y-3">
        <AnimatePresence>
          {taskList.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleTask={onToggleTask}
              onDeleteTask={onDeleteTask}
              onScheduleTask={onScheduleTask}
            />
          ))}
        </AnimatePresence>
      </motion.ul>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Schedule</CardTitle>
        <CardDescription>View and manage your tasks for today, the future, and the past.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="today" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="today">Today</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="past">Past</TabsTrigger>
          </TabsList>
          <TabsContent value="today">
            {renderTaskList(todayTasks, "No tasks for today. Great job!")}
          </TabsContent>
          <TabsContent value="upcoming">
            {renderTaskList(upcomingTasks, "No upcoming tasks. Time to plan!")}
          </"TabsContent>
          <TabsContent value="past">
            {renderTaskList(pastTasks, "No overdue tasks. You're all caught up!")}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
