"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Calendar, Eye, Heart, MessageCircle, Star, Download, Share2 } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const mockCompletedCampaigns = [
  {
    id: "1",
    title: "Summer Fashion Collection 2024",
    brand: "StyleCo Fashion",
    completedDate: "Dec 10, 2024",
    earnings: "$2,000",
    image: "/fashion-brand-campaign.png",
    brandLogo: "/fashion-brand-logo.png",
    rating: 5,
    performance: {
      reach: "450K",
      likes: "28.5K",
      comments: "1.2K",
      shares: "890",
      engagement: "5.8%",
    },
    deliverables: [
      { type: "Instagram Post", status: "delivered", url: "#" },
      { type: "Instagram Story", status: "delivered", url: "#" },
      { type: "Reel", status: "delivered", url: "#" },
    ],
    feedback: "Excellent work! The content perfectly captured our brand aesthetic and drove amazing engagement.",
  },
  {
    id: "2",
    title: "Fitness Challenge Campaign",
    brand: "FitLife Pro",
    completedDate: "Nov 28, 2024",
    earnings: "$1,500",
    image: "/fitness-campaign-banner.png",
    brandLogo: "/fitness-brand-logo.png",
    rating: 5,
    performance: {
      reach: "380K",
      likes: "22.1K",
      comments: "980",
      shares: "650",
      engagement: "6.2%",
    },
    deliverables: [
      { type: "Workout Video", status: "delivered", url: "#" },
      { type: "Instagram Posts", status: "delivered", url: "#" },
      { type: "Product Review", status: "delivered", url: "#" },
    ],
    feedback: "Amazing authentic content that really resonated with our target audience. Great collaboration!",
  },
  {
    id: "3",
    title: "Tech Product Review",
    brand: "TechNova",
    completedDate: "Nov 15, 2024",
    earnings: "$800",
    image: "/placeholder-r3bc5.png",
    brandLogo: "/placeholder.svg",
    rating: 4,
    performance: {
      reach: "220K",
      likes: "15.2K",
      comments: "540",
      shares: "320",
      engagement: "4.1%",
    },
    deliverables: [
      { type: "Unboxing Video", status: "delivered", url: "#" },
      { type: "Review Post", status: "delivered", url: "#" },
    ],
    feedback: "Professional review with great technical insights. Would love to work together again!",
  },
]

export default function CompletedCampaignsPage() {
  const [sortBy, setSortBy] = useState<"date" | "earnings" | "rating">("date")

  const sortedCampaigns = [...mockCompletedCampaigns].sort((a, b) => {
    switch (sortBy) {
      case "earnings":
        return Number.parseInt(b.earnings.replace(/[$,]/g, "")) - Number.parseInt(a.earnings.replace(/[$,]/g, ""))
      case "rating":
        return b.rating - a.rating
      case "date":
      default:
        return new Date(b.completedDate).getTime() - new Date(a.completedDate).getTime()
    }
  })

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
          <h1 className="text-2xl font-bold text-white mb-2">Completed Campaigns</h1>
          <p className="text-white/70">View your successful campaign collaborations</p>
        </motion.div>

        {/* Sort Options */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 p-1 bg-white/10 rounded-2xl backdrop-blur-sm"
        >
          {[
            { key: "date", label: "Recent" },
            { key: "earnings", label: "Earnings" },
            { key: "rating", label: "Rating" },
          ].map(({ key, label }) => (
            <motion.button
              key={key}
              onClick={() => setSortBy(key as any)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex-1 py-2 px-4 rounded-xl transition-all duration-300 ${
                sortBy === key
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              <span className="text-sm font-medium">{label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Campaigns List */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          {sortedCampaigns.map((campaign, index) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card className="glass-card p-6 hover:bg-white/15 transition-all duration-300">
                {/* Campaign Header */}
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={campaign.image || "/placeholder.svg"}
                    alt={campaign.title}
                    className="w-16 h-16 object-cover rounded-xl shadow-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-white text-lg mb-1">{campaign.title}</h3>
                        <div className="flex items-center gap-2">
                          <img
                            src={campaign.brandLogo || "/placeholder.svg"}
                            alt={campaign.brand}
                            className="w-5 h-5 rounded-full"
                          />
                          <span className="text-white/70 text-sm">{campaign.brand}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-green-400 font-bold text-xl">{campaign.earnings}</div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < campaign.rating ? "text-yellow-400 fill-current" : "text-gray-600"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-white/70 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Completed: {campaign.completedDate}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Eye className="w-4 h-4 text-blue-400" />
                    </div>
                    <p className="text-white font-semibold text-sm">{campaign.performance.reach}</p>
                    <p className="text-white/70 text-xs">Reach</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Heart className="w-4 h-4 text-red-400" />
                    </div>
                    <p className="text-white font-semibold text-sm">{campaign.performance.likes}</p>
                    <p className="text-white/70 text-xs">Likes</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <MessageCircle className="w-4 h-4 text-green-400" />
                    </div>
                    <p className="text-white font-semibold text-sm">{campaign.performance.comments}</p>
                    <p className="text-white/70 text-xs">Comments</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Share2 className="w-4 h-4 text-purple-400" />
                    </div>
                    <p className="text-white font-semibold text-sm">{campaign.performance.shares}</p>
                    <p className="text-white/70 text-xs">Shares</p>
                  </div>
                </div>

                {/* Deliverables */}
                <div className="mb-4">
                  <h4 className="text-white font-semibold mb-2">Deliverables</h4>
                  <div className="flex flex-wrap gap-2">
                    {campaign.deliverables.map((deliverable, idx) => (
                      <Badge
                        key={idx}
                        className="bg-green-500/20 text-green-400 border-green-500/30 flex items-center gap-1"
                      >
                        {deliverable.type}
                        <Download className="w-3 h-3" />
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Brand Feedback */}
                <div className="bg-white/5 p-4 rounded-xl mb-4">
                  <h4 className="text-white font-semibold mb-2">Brand Feedback</h4>
                  <p className="text-white/80 text-sm italic">"{campaign.feedback}"</p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 text-white">
                    View Details
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/10 bg-transparent"
                  >
                    Download Report
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
