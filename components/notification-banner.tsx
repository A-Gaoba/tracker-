"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Bell, X } from "lucide-react"
import { requestNotificationPermission } from "@/lib/notifications"

interface NotificationBannerProps {
  onPermissionGranted: () => void
}

export function NotificationBanner({ onPermissionGranted }: NotificationBannerProps) {
  const [isVisible, setIsVisible] = useState(true)

  const handleEnableNotifications = async () => {
    const permission = await requestNotificationPermission()
    if (permission === "granted") {
      onPermissionGranted()
      setIsVisible(false)
    }
  }

  if (!isVisible) return null

  return (
    <div className="bg-primary/10 border-b border-primary/20 px-4 py-3">
      <div className="max-w-2xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <Bell className="h-4 w-4 text-primary shrink-0" />
          <p className="text-sm text-balance leading-relaxed">
            Enable notifications to get reminders for upcoming tasks
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button size="sm" onClick={handleEnableNotifications}>
            Enable
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setIsVisible(false)}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
