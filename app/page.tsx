"use client"

import { useState, useEffect } from "react"
import { BottomNav } from "@/components/bottom-nav"
import { AddTaskButton } from "@/components/add-task-button"
import { TaskFormDialog } from "@/components/task-form-dialog"
import { DeleteConfirmDialog } from "@/components/delete-confirm-dialog"
import { AddCategoryDialog } from "@/components/add-category-dialog"
import { NotificationBanner } from "@/components/notification-banner"
import { CompleteTaskDialog } from "@/components/complete-task-dialog"
import { DailyNoteDialog } from "@/components/daily-note-dialog"
import { ThemeToggle } from "@/components/theme-toggle"
import { TodayView } from "@/components/views/today-view"
import { AllTasksView } from "@/components/views/all-tasks-view"
import { CategoriesView } from "@/components/views/categories-view"
import { ArchiveView } from "@/components/views/archive-view"
import { DashboardView } from "@/components/views/dashboard-view"
import { useTasks } from "@/hooks/use-tasks"
import { useCategories } from "@/hooks/use-categories"
import { useDailyNotes } from "@/hooks/use-daily-notes"
import { checkDueTasks } from "@/lib/notifications"
import type { Task } from "@/lib/types"

export default function Home() {
  const [activeTab, setActiveTab] = useState("today")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null)
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false)
  const [showNotificationBanner, setShowNotificationBanner] = useState(false)
  const [completingTaskId, setCompletingTaskId] = useState<string | null>(null)
  const [isDailyNoteOpen, setIsDailyNoteOpen] = useState(false)
  const [selectedNoteDate, setSelectedNoteDate] = useState<string>("")

  const { tasks, addTask, updateTask, deleteTask, completeTask, restoreTask, isLoaded } = useTasks()
  const { categories, addCategory } = useCategories()
  const { notes, addNote, updateNote, getNoteByDate } = useDailyNotes()

  useEffect(() => {
    if (isLoaded && tasks.length > 0) {
      if (typeof window !== "undefined" && "Notification" in window) {
        if (Notification.permission === "default") {
          setShowNotificationBanner(true)
        } else if (Notification.permission === "granted") {
          checkDueTasks(tasks)
        }
      }
    }
  }, [isLoaded, tasks])

  const handleAddTask = (taskData: Omit<Task, "id" | "createdAt" | "completed">) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData)
      setEditingTask(null)
    } else {
      addTask(taskData)
    }
  }

  const handleEditTask = (task: Task) => {
    setEditingTask(task)
    setIsFormOpen(true)
  }

  const handleDeleteTask = (id: string) => {
    setDeletingTaskId(id)
  }

  const confirmDelete = () => {
    if (deletingTaskId) {
      deleteTask(deletingTaskId)
      setDeletingTaskId(null)
    }
  }

  const handleCompleteTask = (id: string) => {
    const task = tasks.find((t) => t.id === id)
    if (task?.estimatedDuration) {
      setCompletingTaskId(id)
    } else {
      completeTask(id)
    }
  }

  const handleConfirmComplete = (actualDuration?: number) => {
    if (completingTaskId) {
      completeTask(completingTaskId, actualDuration)
      setCompletingTaskId(null)
    }
  }

  const handleAddNote = (date: string) => {
    setSelectedNoteDate(date)
    setIsDailyNoteOpen(true)
  }

  const handleSaveNote = (content: string) => {
    const existingNote = getNoteByDate(selectedNoteDate)
    if (existingNote) {
      updateNote(existingNote.id, content)
    } else {
      addNote(selectedNoteDate, content)
    }
  }

  const handleNotificationPermissionGranted = () => {
    checkDueTasks(tasks)
  }

  const deletingTask = tasks.find((t) => t.id === deletingTaskId)
  const completingTask = tasks.find((t) => t.id === completingTaskId)
  const existingNote = getNoteByDate(selectedNoteDate)

  const getTabTitle = () => {
    switch (activeTab) {
      case "today":
        return "Today"
      case "all":
        return "All Tasks"
      case "dashboard":
        return "Dashboard"
      case "categories":
        return "Categories"
      case "archive":
        return "Archive"
      default:
        return "Task Tracker"
    }
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {showNotificationBanner && <NotificationBanner onPermissionGranted={handleNotificationPermissionGranted} />}

      <header className="sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border z-40">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-balance">{getTabTitle()}</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        {activeTab === "today" && (
          <TodayView
            tasks={tasks}
            categories={categories}
            onComplete={handleCompleteTask}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
        )}
        {activeTab === "all" && (
          <AllTasksView
            tasks={tasks}
            categories={categories}
            onComplete={handleCompleteTask}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
        )}
        {activeTab === "dashboard" && (
          <DashboardView tasks={tasks} categories={categories} notes={notes} onAddNote={handleAddNote} />
        )}
        {activeTab === "categories" && (
          <CategoriesView
            tasks={tasks}
            categories={categories}
            onComplete={handleCompleteTask}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            onAddCategory={() => setIsCategoryDialogOpen(true)}
          />
        )}
        {activeTab === "archive" && (
          <ArchiveView tasks={tasks} categories={categories} onRestore={restoreTask} onDelete={handleDeleteTask} />
        )}
      </main>

      {activeTab !== "archive" && activeTab !== "dashboard" && (
        <AddTaskButton
          onClick={() => {
            setEditingTask(null)
            setIsFormOpen(true)
          }}
        />
      )}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      <TaskFormDialog
        open={isFormOpen}
        onOpenChange={(open) => {
          setIsFormOpen(open)
          if (!open) setEditingTask(null)
        }}
        onSubmit={handleAddTask}
        categories={categories}
        editTask={editingTask}
      />

      <DeleteConfirmDialog
        open={!!deletingTaskId}
        onOpenChange={(open) => !open && setDeletingTaskId(null)}
        onConfirm={confirmDelete}
        title={deletingTask?.title}
      />

      <AddCategoryDialog open={isCategoryDialogOpen} onOpenChange={setIsCategoryDialogOpen} onSubmit={addCategory} />

      {completingTask && (
        <CompleteTaskDialog
          open={!!completingTaskId}
          onOpenChange={(open) => !open && setCompletingTaskId(null)}
          onConfirm={handleConfirmComplete}
          estimatedDuration={completingTask.estimatedDuration}
          durationUnit={completingTask.durationUnit}
        />
      )}

      <DailyNoteDialog
        open={isDailyNoteOpen}
        onOpenChange={setIsDailyNoteOpen}
        onSave={handleSaveNote}
        date={selectedNoteDate}
        existingNote={existingNote?.content}
      />
    </div>
  )
}
