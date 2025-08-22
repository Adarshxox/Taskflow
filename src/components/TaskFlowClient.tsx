"use client";

import { useState } from 'react';
import useLocalStorage from '@/hooks/useLocalStorage';
import type { Task, Priority } from '@/lib/types';
import { TaskForm } from './TaskForm';
import { TaskList } from './TaskList';
import { AiSchedulerDialog } from './AiSchedulerDialog';

export function TaskFlowClient() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [taskToSchedule, setTaskToSchedule] = useState<Task | null>(null);

  const addTask = (name: string, dueDate: Date, priority: Priority) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      name,
      dueDate: dueDate.toISOString(),
      priority,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTaskCompletion = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const updateTaskDueDate = (id: string, newDueDate: Date) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, dueDate: newDueDate.toISOString() } : task
      )
    );
    setTaskToSchedule(null);
  };

  return (
    <div className="space-y-8">
      <TaskForm onAddTask={addTask} />
      <TaskList
        tasks={tasks}
        onToggleTask={toggleTaskCompletion}
        onDeleteTask={deleteTask}
        onScheduleTask={setTaskToSchedule}
      />
      {taskToSchedule && (
        <AiSchedulerDialog
          task={taskToSchedule}
          onClose={() => setTaskToSchedule(null)}
          onUpdateTask={updateTaskDueDate}
        />
      )}
    </div>
  );
}
