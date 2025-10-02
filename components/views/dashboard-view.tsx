"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Clock, CheckCircle2, ListTodo, TrendingUp, FileText, ChevronDown, ChevronUp } from "lucide-react"
import type { Task, Category, DailyNote } from "@/lib/types"
import { calculateDailyStats, getUniqueDates, formatDuration } from "@/lib/utils/analytics"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

interface DashboardViewProps {
  tasks: Task[]
  categories: Category[]
  notes: DailyNote[]
  onAddNote: (date: string) => void
}

export function DashboardView({ tasks, categories, notes, onAddNote }: DashboardViewProps) {
  const [expandedDates, setExpandedDates] = useState<Set<string>>(new Set())

  const todayStats = calculateDailyStats(tasks, new Date().toISOString())
  const historicalDates = getUniqueDates(tasks)

  const totalCompletedTasks = tasks.filter((t) => t.completed).length
  const totalActiveTasks = tasks.filter((t) => !t.completed).length

  const totalHoursAllTime = tasks
    .filter((t) => t.completed)
    .reduce((sum, task) => {
      const duration = task.actualDuration || task.estimatedDuration || 0
      const hours = task.durationUnit === "minutes" ? duration / 60 : duration
      return sum + hours
    }, 0)

  const categoryColors: Record<string, string> = {}
  categories.forEach((cat) => {
    categoryColors[cat.id] = cat.color
  })

  const toggleDate = (date: string) => {
    const newExpanded = new Set(expandedDates)
    if (newExpanded.has(date)) {
      newExpanded.delete(date)
    } else {
      newExpanded.add(date)
    }
    setExpandedDates(newExpanded)
  }

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Hours</p>
              <p className="text-2xl font-bold">{totalHoursAllTime.toFixed(1)}h</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/10 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold">{totalCompletedTasks}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <ListTodo className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Tasks</p>
              <p className="text-2xl font-bold">{totalActiveTasks}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-500/10 rounded-lg">
              <TrendingUp className="h-5 w-5 text-orange-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Today</p>
              <p className="text-2xl font-bold">{todayStats.totalHours.toFixed(1)}h</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Today's Summary */}
      <Card className="p-5">
        <h2 className="text-lg font-semibold mb-4">Today's Summary</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Tasks Completed</span>
            <span className="font-semibold">{todayStats.tasksCompleted}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Tasks Pending</span>
            <span className="font-semibold">{todayStats.tasksPending}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Hours Logged</span>
            <span className="font-semibold">{todayStats.totalHours.toFixed(1)}h</span>
          </div>
        </div>
      </Card>

      {/* Hours by Category */}
      {Object.keys(todayStats.categoryHours).length > 0 && (
        <Card className="p-5">
          <h2 className="text-lg font-semibold mb-4">Hours by Category</h2>
          <div className="space-y-3">
            {Object.entries(todayStats.categoryHours).map(([categoryId, hours]) => {
              const category = categories.find((c) => c.id === categoryId)
              const percentage = (hours / todayStats.totalHours) * 100

              return (
                <div key={categoryId} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${category?.color || "bg-gray-500"}`} />
                      <span>{category?.name || categoryId}</span>
                    </div>
                    <span className="font-semibold">{hours.toFixed(1)}h</span>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </div>
              )
            })}
          </div>
        </Card>
      )}

      {/* Historical View */}
      <Card className="p-5">
        <h2 className="text-lg font-semibold mb-4">Historical View</h2>
        {historicalDates.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">No completed tasks yet</p>
        ) : (
          <div className="space-y-3">
            {historicalDates.map((date) => {
              const stats = calculateDailyStats(tasks, date)
              const completedTasksForDate = tasks.filter((task) => {
                if (!task.archivedAt) return false
                const archivedDate = new Date(task.archivedAt).toISOString().split("T")[0]
                return archivedDate === date
              })
              const note = notes.find((n) => n.date === date)
              const isExpanded = expandedDates.has(date)

              return (
                <div key={date} className="border border-border rounded-lg overflow-hidden">
                  <button
                    onClick={() => toggleDate(date)}
                    className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex flex-col items-start">
                        <h3 className="font-semibold text-left">{format(new Date(date), "EEEE, MMM d")}</h3>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span>{stats.tasksCompleted} tasks</span>
                          <span>{stats.totalHours.toFixed(1)}h</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {note && <FileText className="h-4 w-4 text-muted-foreground" />}
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 space-y-3 border-t border-border pt-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium">Daily Note</h4>
                        <Button variant="ghost" size="sm" onClick={() => onAddNote(date)}>
                          {note ? "Edit" : "Add Note"}
                        </Button>
                      </div>

                      {note && (
                        <div className="bg-muted/50 rounded-lg p-3 text-sm">
                          <p className="text-muted-foreground whitespace-pre-wrap">{note.content}</p>
                        </div>
                      )}

                      {completedTasksForDate.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium">Completed Tasks</h4>
                          {completedTasksForDate.map((task) => {
                            const category = categories.find((c) => c.id === task.category)
                            const duration = task.actualDuration || task.estimatedDuration

                            return (
                              <div key={task.id} className="bg-card rounded-lg p-3 space-y-2 border border-border">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex-1">
                                    <h5 className="font-medium text-sm">{task.title}</h5>
                                    {task.description && (
                                      <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                                    )}
                                  </div>
                                  {duration && (
                                    <span className="text-xs font-medium text-muted-foreground shrink-0">
                                      {formatDuration(duration, task.durationUnit)}
                                    </span>
                                  )}
                                </div>

                                {task.subtasks && task.subtasks.length > 0 && (
                                  <div className="space-y-1">
                                    {task.subtasks.map((subtask) => (
                                      <div
                                        key={subtask.id}
                                        className="flex items-center gap-2 text-xs text-muted-foreground"
                                      >
                                        <CheckCircle2 className="h-3 w-3 text-green-500" />
                                        <span>{subtask.title}</span>
                                      </div>
                                    ))}
                                  </div>
                                )}

                                <div className="flex items-center gap-2">
                                  <div className={cn("w-2 h-2 rounded-full", category?.color || "bg-gray-500")} />
                                  <span className="text-xs text-muted-foreground">
                                    {category?.name || task.category}
                                  </span>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </Card>
    </div>
  )
}
