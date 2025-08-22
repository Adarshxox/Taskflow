export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  name: string;
  dueDate: string;
  priority: Priority;
  completed: boolean;
}
