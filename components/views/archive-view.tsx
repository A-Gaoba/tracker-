"use client"

import type { Task, Category } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RotateCcw, Trash2 } from "lucide-react"
import { formatDate } from "@/lib/utils/date"
import { cn } from "@/lib/utils"

interface ArchiveViewProps {
  tasks: Task[]
  categories: Category[]
  onRestore: (id: string) => void
  onDelete: (id: string) => void
}

export function ArchiveView({ tasks, categories, onRestore, onDelete }: ArchiveViewProps) {
  const archivedTasks = tasks
    .filter((task) => task.completed)
    .sort((a, b) => new Date(b.archivedAt || 0).getTime() - new Date(a.archivedAt || 0).getTime())

  const getCategoryColor = (categoryName: string) => {
    return categories.find((cat) => cat.name === categoryName)?.color || "bg-gray-500"
  }

  if (archivedTasks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No archived tasks</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {archivedTasks.map((task) => (
        <Card key={task.id} className="p-4 bg-muted/50">
          <div className="flex items-start gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-medium text-balance leading-relaxed line-through text-muted-foreground">
                  {task.title}
                </h3>
                <div className="flex gap-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => onRestore(task.id)}
                    title="Restore task"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive"
                    onClick={() => onDelete(task.id)}
                    title="Delete permanently"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              {task.description && (
                <p className="text-sm text-muted-foreground mb-2 leading-relaxed">{task.description}</p>
              )}
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={cn(
                    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white",
                    getCategoryColor(task.category),
                  )}
                >
                  {task.category}
                </span>
                <span className="text-xs text-muted-foreground">Completed: {formatDate(task.dueDate)}</span>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
