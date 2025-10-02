"use client"

import { useState, useEffect } from "react"
import type { Task } from "@/lib/types"
import { storage } from "@/lib/storage"

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const loadedTasks = storage.getTasks()
    setTasks(loadedTasks)
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      storage.saveTasks(tasks)
    }
  }, [tasks, isLoaded])

  const addTask = (task: Omit<Task, "id" | "createdAt" | "completed">) => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      completed: false,
      subtasks: task.subtasks || [],
      durationUnit: task.durationUnit || "hours",
    }
    setTasks((prev) => [...prev, newTask])
  }

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...updates } : task)))
  }

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const completeTask = (id: string, actualDuration?: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: true, archivedAt: new Date().toISOString(), actualDuration } : task,
      ),
    )
  }

  const restoreTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: false, archivedAt: undefined } : task)),
    )
  }

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    completeTask,
    restoreTask,
    isLoaded,
  }
}
