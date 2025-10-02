import { type Task, type Category, type DailyNote, DEFAULT_CATEGORIES } from "./types"

const TASKS_KEY = "tasks"
const CATEGORIES_KEY = "categories"
const DAILY_NOTES_KEY = "daily_notes"

export const storage = {
  getTasks: (): Task[] => {
    if (typeof window === "undefined") return []
    const tasks = localStorage.getItem(TASKS_KEY)
    return tasks ? JSON.parse(tasks) : []
  },

  saveTasks: (tasks: Task[]): void => {
    if (typeof window === "undefined") return
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
  },

  getCategories: (): Category[] => {
    if (typeof window === "undefined") return DEFAULT_CATEGORIES
    const categories = localStorage.getItem(CATEGORIES_KEY)
    return categories ? JSON.parse(categories) : DEFAULT_CATEGORIES
  },

  saveCategories: (categories: Category[]): void => {
    if (typeof window === "undefined") return
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories))
  },

  getDailyNotes: (): DailyNote[] => {
    if (typeof window === "undefined") return []
    const notes = localStorage.getItem(DAILY_NOTES_KEY)
    return notes ? JSON.parse(notes) : []
  },

  saveDailyNotes: (notes: DailyNote[]): void => {
    if (typeof window === "undefined") return
    localStorage.setItem(DAILY_NOTES_KEY, JSON.stringify(notes))
  },
}
