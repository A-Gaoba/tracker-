export interface Task {
  id: string
  title: string
  description?: string
  dueDate: string
  category: string
  completed: boolean
  createdAt: string
  archivedAt?: string
  estimatedDuration?: number
  actualDuration?: number
  durationUnit: "hours" | "minutes"
  subtasks: Subtask[]
}

export interface Category {
  id: string
  name: string
  color: string
}

export interface Subtask {
  id: string
  title: string
  completed: boolean
}

export interface DailyNote {
  id: string
  date: string
  content: string
  createdAt: string
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "work", name: "Work", color: "bg-blue-500" },
  { id: "university", name: "University", color: "bg-purple-500" },
  { id: "personal", name: "Personal", color: "bg-green-500" },
  { id: "food", name: "Food", color: "bg-orange-500" },
  { id: "content", name: "Content", color: "bg-pink-500" },
  { id: "plans", name: "Plans", color: "bg-teal-500" },
]
