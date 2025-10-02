"use client"

import { useState, useEffect } from "react"
import type { Category } from "@/lib/types"
import { storage } from "@/lib/storage"

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    const loadedCategories = storage.getCategories()
    setCategories(loadedCategories)
  }, [])

  useEffect(() => {
    storage.saveCategories(categories)
  }, [categories])

  const addCategory = (name: string, color: string) => {
    const newCategory: Category = {
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name,
      color,
    }
    setCategories((prev) => [...prev, newCategory])
  }

  return {
    categories,
    addCategory,
  }
}
