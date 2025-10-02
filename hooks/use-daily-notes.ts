"use client"

import { useState, useEffect } from "react"
import type { DailyNote } from "@/lib/types"
import { storage } from "@/lib/storage"

export function useDailyNotes() {
  const [notes, setNotes] = useState<DailyNote[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const loadedNotes = storage.getDailyNotes()
    setNotes(loadedNotes)
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      storage.saveDailyNotes(notes)
    }
  }, [notes, isLoaded])

  const addNote = (date: string, content: string) => {
    const newNote: DailyNote = {
      id: crypto.randomUUID(),
      date,
      content,
      createdAt: new Date().toISOString(),
    }
    setNotes((prev) => [...prev, newNote])
  }

  const updateNote = (id: string, content: string) => {
    setNotes((prev) => prev.map((note) => (note.id === id ? { ...note, content } : note)))
  }

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id))
  }

  const getNoteByDate = (date: string) => {
    return notes.find((note) => note.date === date)
  }

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    getNoteByDate,
    isLoaded,
  }
}
