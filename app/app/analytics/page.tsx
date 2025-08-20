"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, TrendingUp, Eye, Heart, DollarSign, Award, Users } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"

const mockAnalytics = {
  overview: {
    totalEarnings: "$12,450",
    completedCampaigns: 8,
    totalReach: "2.4M",
    avgEngagement: "4.2%",
  },
  monthlyStats: [
    { month: "Jan", earnings: 1200, campaigns: 2, reach: 180000 },
    { month: "Feb", earnings: 1800, campaigns: 3, reach: 220000 },
    { month: "Mar", earnings: 2100, campaigns: 2, reach: 280000 },
    { month: "Apr", earnings: 1950, campaigns: 1, reach: 190000 },
    { month: "May", earnings: 2400, campaigns: 3, reach: 320000 },
    { month: "Jun", earnings: 2000, campaigns: 2, reach: 250000 },
  ],
  topPerformingCampaigns: [
    {
      id: "1",
      title: "Summer Fashion Collection",
      brand: "StyleCo",
      earnings: "$2,000",
      reach: "450K",
      engagement: "5.8%",
      image: "/fashion-brand-campaign.png",
    },
    {
      id: "2",
      title: "Fitness Challenge",
      brand: "FitLife Pro",
      earnings: "$1,500",
      reach: "380K",
      engagement: "6.2%",
      image: "/fitness-campaign-banner.png",
    },
    {
      id: "3",
      title: "Tech Product Review",
      brand: "TechNova",
      earnings: "$800",
      reach: "220K",
      engagement: "4.1%",
      image: "/placeholder-r3bc5.png",
    },
  ],
  socialMediaGrowth: {
    instagram: { followers: "45.2K", growth: "+12%" },
    youtube: { followers: "18.5K", growth: "+8%" },
    tiktok: { followers: "32.1K", growth: "+25%" },
  },
}

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d" | "1y">("30d")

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
      </motion.div>

      <div className="px-4 space-y-6">
        {/* Page Title */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
          <h1 className="text-2xl font-bold text-white mb-2">Analytics Dashboard</h1>
          <p className="text-white/70">Track your performance and earnings</p>
        </motion.div>

        {/* Time Range Filter */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 p-1 bg-white/10 rounded-2xl backdrop-blur-sm"
        >
          {[
            { key: "7d", label: "7 Days" },
            { key: "30d", label: "30 Days" },
            { key: "90d", label: "90 Days" },
            { key: "1y", label: "1 Year" },
          ].map(({ key, label }) => (
            <motion.button
              key={key}
              onClick={() => setTimeRange(key as any)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex-1 py-2 px-4 rounded-xl transition-all duration-300 ${
                timeRange === key
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg"
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              <span className="text-sm font-medium">{label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Overview Stats */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 gap-4"
        >
          <Card className="glass-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-white/70 text-sm">Total Earnings</p>
                <p className="text-white font-bold text-lg">{mockAnalytics.overview.totalEarnings}</p>
              </div>
            </div>
          </Card>

          <Card className="glass-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                <Award className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-white/70 text-sm">Completed</p>
                <p className="text-white font-bold text-lg">{mockAnalytics.overview.completedCampaigns}</p>
              </div>
            </div>
          </Card>

          <Card className="glass-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                <Eye className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-white/70 text-sm">Total Reach</p>
                <p className="text-white font-bold text-lg">{mockAnalytics.overview.totalReach}</p>
              </div>
            </div>
          </Card>

          <Card className="glass-card p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-pink-500/20 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-pink-400" />
              </div>
              <div>
                <p className="text-white/70 text-sm">Avg Engagement</p>
                <p className="text-white font-bold text-lg">{mockAnalytics.overview.avgEngagement}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Monthly Performance Chart */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
          <Card className="glass-card p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Monthly Performance
            </h2>
            <div className="space-y-4">
              {mockAnalytics.monthlyStats.map((stat, index) => (
                <div key={stat.month} className="flex items-center gap-4">
                  <div className="w-12 text-white/70 text-sm font-medium">{stat.month}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-sm">Earnings: ${stat.earnings}</span>
                      <span className="text-white/70 text-sm">{stat.campaigns} campaigns</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(stat.earnings / 2500) * 100}%` }}
                        transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Top Performing Campaigns */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
          <Card className="glass-card p-6">
            <h2 className="text-xl font-bold text-white mb-4">Top Performing Campaigns</h2>
            <div className="space-y-4">
              {mockAnalytics.topPerformingCampaigns.map((campaign, index) => (
                <motion.div
                  key={campaign.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <img
                    src={campaign.image || "/placeholder.svg"}
                    alt={campaign.title}
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold text-sm">{campaign.title}</h3>
                    <p className="text-white/70 text-xs">{campaign.brand}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-green-400 font-semibold text-sm">{campaign.earnings}</p>
                    <p className="text-white/70 text-xs">{campaign.reach} reach</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Social Media Growth */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}>
          <Card className="glass-card p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Social Media Growth
            </h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-pink-400 font-bold text-sm">IG</span>
                </div>
                <p className="text-white font-semibold">{mockAnalytics.socialMediaGrowth.instagram.followers}</p>
                <p className="text-green-400 text-sm">{mockAnalytics.socialMediaGrowth.instagram.growth}</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-red-400 font-bold text-sm">YT</span>
                </div>
                <p className="text-white font-semibold">{mockAnalytics.socialMediaGrowth.youtube.followers}</p>
                <p className="text-green-400 text-sm">{mockAnalytics.socialMediaGrowth.youtube.growth}</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-purple-400 font-bold text-sm">TT</span>
                </div>
                <p className="text-white font-semibold">{mockAnalytics.socialMediaGrowth.tiktok.followers}</p>
                <p className="text-green-400 text-sm">{mockAnalytics.socialMediaGrowth.tiktok.growth}</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
