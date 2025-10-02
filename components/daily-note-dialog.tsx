"use client"
import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { format } from "date-fns"

interface DailyNoteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (content: string) => void
  date: string
  existingNote?: string
}

export function DailyNoteDialog({ open, onOpenChange, onSave, date, existingNote }: DailyNoteDialogProps) {
  const [content, setContent] = useState(existingNote || "")

  useEffect(() => {
    setContent(existingNote || "")
  }, [existingNote, open])

  const handleSave = () => {
    onSave(content)
    onOpenChange(false)
  }

  const formattedDate =
    date && date.trim() !== "" ? format(new Date(date + "T00:00:00"), "EEEE, MMMM d, yyyy") : "Select a date"

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Daily Note</DialogTitle>
          <DialogDescription>{formattedDate}</DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Textarea
            placeholder="What did you accomplish today? Any reflections or notes..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={8}
            className="resize-none"
          />
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Note</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
