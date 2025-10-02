export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!("Notification" in window)) {
    console.log("This browser does not support notifications")
    return "denied"
  }

  if (Notification.permission === "granted") {
    return "granted"
  }

  if (Notification.permission !== "denied") {
    const permission = await Notification.requestPermission()
    return permission
  }

  return Notification.permission
}

export function showNotification(title: string, options?: NotificationOptions) {
  if (!("Notification" in window)) {
    console.log("This browser does not support notifications")
    return
  }

  if (Notification.permission === "granted") {
    new Notification(title, options)
  }
}

export function checkDueTasks(tasks: Array<{ title: string; dueDate: string; completed: boolean }>) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const dueSoonTasks = tasks.filter((task) => {
    if (task.completed) return false

    const dueDate = new Date(task.dueDate)
    dueDate.setHours(0, 0, 0, 0)

    const diffTime = dueDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    return diffDays >= 0 && diffDays <= 2
  })

  if (dueSoonTasks.length > 0 && Notification.permission === "granted") {
    const taskTitles = dueSoonTasks.map((t) => t.title).join(", ")
    showNotification("Tasks Due Soon", {
      body: `You have ${dueSoonTasks.length} task(s) due within 2 days: ${taskTitles}`,
      icon: "/favicon.ico",
      tag: "due-tasks",
    })
  }

  return dueSoonTasks
}
