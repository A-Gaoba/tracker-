"use client"

import type { Task } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Pencil, Trash2, Clock, CheckCircle2 } from "lucide-react"
import { formatDate, isOverdue } from "@/lib/utils/date"
import { formatDuration } from "@/lib/utils/analytics"
import { cn } from "@/lib/utils"

interface TaskCardProps {
  task: Task
  categoryColor: string
  onComplete: (id: string) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

export function TaskCard({ task, categoryColor, onComplete, onEdit, onDelete }: TaskCardProps) {
  const overdue = !task.completed && isOverdue(task.dueDate)

  return (
    <Card className={cn("p-4 transition-all hover:shadow-md", overdue && "border-red-500 bg-red-50")}>
      <div className="flex items-start gap-3">
        <Checkbox checked={task.completed} onCheckedChange={() => onComplete(task.id)} className="mt-1" />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3
              className={cn(
                "font-medium text-balance leading-relaxed",
                task.completed && "line-through text-muted-foreground",
              )}
            >
              {task.title}
            </h3>
            <div className="flex gap-1 shrink-0">
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(task)}>
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive"
                onClick={() => onDelete(task.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          {task.description && <p className="text-sm text-muted-foreground mb-2 leading-relaxed">{task.description}</p>}

          {task.subtasks && task.subtasks.length > 0 && (
            <div className="mb-3 space-y-1">
              {task.subtasks.map((subtask) => (
                <div key={subtask.id} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className={cn("h-3 w-3", subtask.completed && "text-green-500")} />
                  <span className={cn(subtask.completed && "line-through")}>{subtask.title}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={cn(
                "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white",
                categoryColor,
              )}
            >
              {task.category}
            </span>
            <span className={cn("text-xs", overdue ? "text-red-600 font-medium" : "text-muted-foreground")}>
              {overdue ? "Overdue: " : ""}
              {formatDate(task.dueDate)}
            </span>

            {task.estimatedDuration && (
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {task.actualDuration
                  ? `${formatDuration(task.actualDuration, task.durationUnit)} / ${formatDuration(task.estimatedDuration, task.durationUnit)}`
                  : formatDuration(task.estimatedDuration, task.durationUnit)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
