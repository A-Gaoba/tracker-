"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface CompleteTaskDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (actualDuration?: number) => void
  estimatedDuration?: number
  durationUnit: "hours" | "minutes"
}

export function CompleteTaskDialog({
  open,
  onOpenChange,
  onConfirm,
  estimatedDuration,
  durationUnit,
}: CompleteTaskDialogProps) {
  const [actualDuration, setActualDuration] = useState(estimatedDuration?.toString() || "")
  const [unit, setUnit] = useState<"hours" | "minutes">(durationUnit)

  const handleConfirm = () => {
    const duration = actualDuration ? Number(actualDuration) : undefined
    onConfirm(duration)
    setActualDuration("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Complete Task</DialogTitle>
          <DialogDescription>How long did this task actually take?</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="actualDuration">Actual Duration</Label>
              <Input
                id="actualDuration"
                type="number"
                min="0"
                step="0.5"
                placeholder={estimatedDuration?.toString() || "e.g., 2"}
                value={actualDuration}
                onChange={(e) => setActualDuration(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="unit">Unit</Label>
              <Select value={unit} onValueChange={(value) => setUnit(value as "hours" | "minutes")}>
                <SelectTrigger id="unit">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hours">Hours</SelectItem>
                  <SelectItem value="minutes">Minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {estimatedDuration && (
            <p className="text-sm text-muted-foreground">
              Estimated: {estimatedDuration} {durationUnit}
            </p>
          )}
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleConfirm}>Complete Task</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
