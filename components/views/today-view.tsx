"use client"

import type { Task, Category } from "@/lib/types"
import { TaskCard } from "@/components/task-card"
import { isToday, isOverdue } from "@/lib/utils/date"

interface TodayViewProps {
  tasks: Task[]
  categories: Category[]
  onComplete: (id: string) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

export function TodayView({ tasks, categories, onComplete, onEdit, onDelete }: TodayViewProps) {
  const todayTasks = tasks.filter((task) => !task.completed && isToday(task.dueDate))
  const overdueTasks = tasks.filter((task) => !task.completed && isOverdue(task.dueDate))

  const getCategoryColor = (categoryName: string) => {
    return categories.find((cat) => cat.name === categoryName)?.color || "bg-gray-500"
  }

  if (todayTasks.length === 0 && overdueTasks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No tasks due today</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {overdueTasks.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-red-600 mb-3">Overdue ({overdueTasks.length})</h2>
          <div className="space-y-3">
            {overdueTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                categoryColor={getCategoryColor(task.category)}
                onComplete={onComplete}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      )}

      {todayTasks.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold mb-3">Today ({todayTasks.length})</h2>
          <div className="space-y-3">
            {todayTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                categoryColor={getCategoryColor(task.category)}
                onComplete={onComplete}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
