import type { Task } from "@/lib/types"

export interface DailyStats {
  date: string
  totalHours: number
  tasksCompleted: number
  tasksPending: number
  categoryHours: Record<string, number>
}

export function calculateDailyStats(tasks: Task[], date: string): DailyStats {
  const dateStr = new Date(date).toISOString().split("T")[0]

  const completedTasks = tasks.filter((task) => {
    if (!task.archivedAt) return false
    const archivedDate = new Date(task.archivedAt).toISOString().split("T")[0]
    return archivedDate === dateStr
  })

  const pendingTasks = tasks.filter((task) => {
    if (task.completed) return false
    const dueDate = new Date(task.dueDate).toISOString().split("T")[0]
    return dueDate === dateStr
  })

  const totalHours = completedTasks.reduce((sum, task) => {
    const duration = task.actualDuration || task.estimatedDuration || 0
    const hours = task.durationUnit === "minutes" ? duration / 60 : duration
    return sum + hours
  }, 0)

  const categoryHours: Record<string, number> = {}
  completedTasks.forEach((task) => {
    const duration = task.actualDuration || task.estimatedDuration || 0
    const hours = task.durationUnit === "minutes" ? duration / 60 : duration
    categoryHours[task.category] = (categoryHours[task.category] || 0) + hours
  })

  return {
    date: dateStr,
    totalHours,
    tasksCompleted: completedTasks.length,
    tasksPending: pendingTasks.length,
    categoryHours,
  }
}

export function getUniqueDates(tasks: Task[]): string[] {
  const dates = new Set<string>()

  tasks.forEach((task) => {
    if (task.archivedAt) {
      const date = new Date(task.archivedAt).toISOString().split("T")[0]
      dates.add(date)
    }
  })

  return Array.from(dates).sort((a, b) => new Date(b).getTime() - new Date(a).getTime())
}

export function formatDuration(duration: number, unit: "hours" | "minutes"): string {
  if (unit === "hours") {
    return `${duration}h`
  }
  return `${duration}m`
}
