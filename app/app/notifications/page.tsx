"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Bell, CheckCircle, Clock, Star, MessageSquare, DollarSign, Users } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const mockNotifications = [
  {
    id: "1",
    type: "campaign_accepted",
    title: "Campaign Application Accepted!",
    message: "Your application for 'Summer Fashion Collection' has been accepted by StyleCo Fashion.",
    timestamp: "2 hours ago",
    read: false,
    icon: CheckCircle,
    iconColor: "text-green-400",
    bgColor: "bg-green-500/10",
  },
  {
    id: "2",
    type: "payment_received",
    title: "Payment Received",
    message: "You've received $1,500 for completing the Fitness Challenge Campaign.",
    timestamp: "5 hours ago",
    read: false,
    icon: DollarSign,
    iconColor: "text-green-400",
    bgColor: "bg-green-500/10",
  },
  {
    id: "3",
    type: "new_message",
    title: "New Message from Brand",
    message: "TechNova has sent you a message regarding your campaign proposal.",
    timestamp: "1 day ago",
    read: true,
    icon: MessageSquare,
    iconColor: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  {
    id: "4",
    type: "campaign_reminder",
    title: "Campaign Deadline Reminder",
    message: "Don't forget! Your Fashion Campaign deliverables are due in 2 days.",
    timestamp: "1 day ago",
    read: true,
    icon: Clock,
    iconColor: "text-yellow-400",
    bgColor: "bg-yellow-500/10",
  },
  {
    id: "5",
    type: "review_received",
    title: "New Review Received",
    message: "FitLife Pro has left you a 5-star review for your recent collaboration.",
    timestamp: "2 days ago",
    read: true,
    icon: Star,
    iconColor: "text-yellow-400",
    bgColor: "bg-yellow-500/10",
  },
  {
    id: "6",
    type: "follower_milestone",
    title: "Follower Milestone Reached!",
    message: "Congratulations! You've reached 50K followers on Instagram.",
    timestamp: "3 days ago",
    read: true,
    icon: Users,
    iconColor: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
]

export default function NotificationsPage() {
  const [filter, setFilter] = useState<"all" | "unread">("all")
  const [notifications, setNotifications] = useState(mockNotifications)

  const filteredNotifications = notifications.filter((notif) => filter === "all" || !notif.read)

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
  }

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center justify-between p-4"
      >
        <Link href="/app">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm"
          >
            <ArrowLeft className="w-4 h-4 text-white" />
            <span className="text-white text-sm">Back</span>
          </motion.button>
        </Link>

        <Button
          onClick={markAllAsRead}
          variant="ghost"
          className="text-white/70 hover:text-white text-sm"
          disabled={notifications.every((n) => n.read)}
        >
          Mark All Read
        </Button>
      </motion.div>

      <div className="px-4 space-y-6">
        {/* Page Title */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
          <div className="flex items-center gap-2 mb-2">
            <Bell className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold text-white">Notifications</h1>
          </div>
          <p className="text-white/70">Stay updated with your campaign activities</p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 p-1 bg-white/10 rounded-2xl backdrop-blur-sm"
        >
          {[
            { key: "all", label: "All", count: notifications.length },
            { key: "unread", label: "Unread", count: notifications.filter((n) => !n.read).length },
          ].map(({ key, label, count }) => (
            <motion.button
              key={key}
              onClick={() => setFilter(key as any)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex-1 py-3 px-4 rounded-xl transition-all duration-300 ${
                filter === key
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              <span className="text-sm font-medium">
                {label} ({count})
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Notifications List */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                onClick={() => !notification.read && markAsRead(notification.id)}
                className="cursor-pointer"
              >
                <Card
                  className={`glass-card p-4 hover:bg-white/15 transition-all duration-300 ${
                    !notification.read ? "border-l-4 border-l-primary" : ""
                  }`}
                >
                  <div className="flex gap-4">
                    <div className={`p-2 rounded-full ${notification.bgColor} flex-shrink-0`}>
                      <notification.icon className={`w-5 h-5 ${notification.iconColor}`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className={`font-semibold ${!notification.read ? "text-white" : "text-white/80"}`}>
                          {notification.title}
                        </h3>
                        {!notification.read && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2" />}
                      </div>

                      <p className={`text-sm mb-2 ${!notification.read ? "text-white/80" : "text-white/60"}`}>
                        {notification.message}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/50">{notification.timestamp}</span>
                        <Badge
                          className={`text-xs ${
                            notification.type === "campaign_accepted" || notification.type === "payment_received"
                              ? "bg-green-500/20 text-green-400 border-green-500/30"
                              : notification.type === "new_message"
                                ? "bg-blue-500/20 text-blue-400 border-blue-500/30"
                                : notification.type === "campaign_reminder"
                                  ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                                  : "bg-purple-500/20 text-purple-400 border-purple-500/30"
                          }`}
                        >
                          {notification.type.replace("_", " ")}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          ) : (
            <Card className="glass-card p-8 text-center">
              <Bell className="w-12 h-12 text-white/30 mx-auto mb-4" />
              <div className="text-white/70 mb-4">No {filter === "unread" ? "unread" : ""} notifications</div>
              <p className="text-white/50 text-sm">You're all caught up!</p>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  )
}
