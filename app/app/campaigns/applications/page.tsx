"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Clock, CheckCircle, XCircle, Eye, MessageSquare } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const mockApplications = [
  {
    id: "1",
    campaignTitle: "Summer Fashion Collection 2024",
    brand: "StyleCo Fashion",
    appliedDate: "Dec 15, 2024",
    status: "pending",
    statusText: "Under Review",
    reward: "$500 - $2,000",
    image: "/fashion-brand-campaign.png",
    lastUpdate: "2 days ago",
  },
  {
    id: "2",
    campaignTitle: "Fitness Challenge Campaign",
    brand: "FitLife Pro",
    appliedDate: "Dec 10, 2024",
    status: "accepted",
    statusText: "Accepted",
    reward: "$300 + Products",
    image: "/fitness-campaign-banner.png",
    lastUpdate: "5 days ago",
  },
  {
    id: "3",
    campaignTitle: "Tech Gadget Review",
    brand: "TechNova",
    appliedDate: "Dec 8, 2024",
    status: "rejected",
    statusText: "Not Selected",
    reward: "Free Product",
    image: "/placeholder-r3bc5.png",
    lastUpdate: "1 week ago",
  },
]

export default function MyApplicationsPage() {
  const [filter, setFilter] = useState<"all" | "pending" | "accepted" | "rejected">("all")

  const filteredApplications = mockApplications.filter((app) => filter === "all" || app.status === filter)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />
      case "accepted":
        return <CheckCircle className="w-4 h-4" />
      case "rejected":
        return <XCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "accepted":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "rejected":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center justify-between p-4"
      >
        <Link href="/app/campaigns">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm"
          >
            <ArrowLeft className="w-4 h-4 text-white" />
            <span className="text-white text-sm">Back</span>
          </motion.button>
        </Link>
      </motion.div>

      <div className="px-4 space-y-6">
        {/* Page Title */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
          <h1 className="text-2xl font-bold text-white mb-2">My Applications</h1>
          <p className="text-white/70">Track the status of your campaign applications</p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 p-1 bg-white/10 rounded-2xl backdrop-blur-sm overflow-x-auto"
        >
          {[
            { key: "all", label: "All" },
            { key: "pending", label: "Pending" },
            { key: "accepted", label: "Accepted" },
            { key: "rejected", label: "Rejected" },
          ].map(({ key, label }) => (
            <motion.button
              key={key}
              onClick={() => setFilter(key as any)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex-1 py-3 px-4 rounded-xl transition-all duration-300 whitespace-nowrap ${
                filter === key
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              <span className="text-sm font-medium">{label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Applications List */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          {filteredApplications.length > 0 ? (
            filteredApplications.map((application, index) => (
              <motion.div
                key={application.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Card className="glass-card p-6 hover:bg-white/15 transition-all duration-300">
                  <div className="flex gap-4">
                    <div className="relative flex-shrink-0">
                      <img
                        src={application.image || "/placeholder.svg"}
                        alt={application.campaignTitle}
                        className="w-20 h-16 object-cover rounded-xl shadow-lg"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-white mb-1 truncate">{application.campaignTitle}</h3>
                          <p className="text-sm text-white/70">{application.brand}</p>
                        </div>
                        <Badge className={`ml-2 ${getStatusColor(application.status)}`}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(application.status)}
                            {application.statusText}
                          </div>
                        </Badge>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-white/70 mb-3">
                        <span>Applied: {application.appliedDate}</span>
                        <span>•</span>
                        <span>Updated: {application.lastUpdate}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-primary font-semibold">{application.reward}</span>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-white/30 text-white hover:bg-white/10 bg-transparent"
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          {application.status === "accepted" && (
                            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white">
                              <MessageSquare className="w-4 h-4 mr-1" />
                              Chat
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          ) : (
            <Card className="glass-card p-8 text-center">
              <div className="text-white/70 mb-4">No {filter !== "all" ? filter : ""} applications found</div>
              <Link href="/app/campaigns">
                <Button className="bg-primary hover:bg-primary/90 text-white">Browse Campaigns</Button>
              </Link>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  )
}
