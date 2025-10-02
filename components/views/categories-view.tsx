"use client"

import type { Task, Category } from "@/lib/types"
import { TaskCard } from "@/components/task-card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

interface CategoriesViewProps {
  tasks: Task[]
  categories: Category[]
  onComplete: (id: string) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onAddCategory: () => void
}

export function CategoriesView({
  tasks,
  categories,
  onComplete,
  onEdit,
  onDelete,
  onAddCategory,
}: CategoriesViewProps) {
  const activeTasks = tasks.filter((task) => !task.completed)

  const getCategoryColor = (categoryName: string) => {
    return categories.find((cat) => cat.name === categoryName)?.color || "bg-gray-500"
  }

  const getTasksByCategory = (categoryName: string) => {
    return activeTasks.filter((task) => task.category === categoryName)
  }

  if (activeTasks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No tasks to categorize</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Button onClick={onAddCategory} variant="outline" className="w-full bg-transparent">
        <Plus className="h-4 w-4 mr-2" />
        Add Custom Category
      </Button>

      {categories.map((category) => {
        const categoryTasks = getTasksByCategory(category.name)
        if (categoryTasks.length === 0) return null

        return (
          <div key={category.id}>
            <div className="flex items-center gap-2 mb-3">
              <div className={cn("w-3 h-3 rounded-full", category.color)} />
              <h2 className="text-lg font-semibold">
                {category.name} ({categoryTasks.length})
              </h2>
            </div>
            <div className="space-y-3">
              {categoryTasks.map((task) => (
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
        )
      })}
    </div>
  )
}
