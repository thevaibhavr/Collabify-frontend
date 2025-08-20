"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Users, DollarSign, Eye, ChevronRight, Star, MapPin } from "lucide-react"
import Link from "next/link"

const campaignCards = [
  {
    id: 1,
    image: "/fashion-brand-campaign.png",
    title: "Fashion Brand Collab",
    brand: "StyleCo",
    payment: "$500",
    deadline: "3 days left",
    category: "Fashion",
    rating: 4.8,
    location: "New York",
  },
  {
    id: 2,
    image: "/placeholder-xjeze.png",
    title: "Tech Product Review",
    brand: "TechGear",
    payment: "$750",
    deadline: "1 week left",
    category: "Technology",
    rating: 4.9,
    location: "Global",
  },
  {
    id: 3,
    image: "/fitness-supplement.png",
    title: "Fitness Supplement",
    brand: "FitLife",
    payment: "$300",
    deadline: "5 days left",
    category: "Fitness",
    rating: 4.7,
    location: "California",
  },
]

const stats = [
  { label: "Total Earnings", value: "$2,450", icon: DollarSign, color: "text-green-400" },
  { label: "Active Campaigns", value: "8", icon: TrendingUp, color: "text-blue-400" },
  { label: "Total Followers", value: "45.2K", icon: Users, color: "text-purple-400" },
  { label: "Profile Views", value: "1.2K", icon: Eye, color: "text-pink-400" },
]

export default function AppHomePage() {
  return (
    <div className="px-4 py-6 space-y-6">
      {/* Welcome Banner */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Card className="glass-card p-6 bg-gradient-to-r from-primary/20 to-secondary/20 border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white mb-2">Welcome back!</h1>
              <p className="text-white/80">You have 3 new campaign opportunities</p>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-2 gap-4"
      >
        {stats.map((stat, index) => (
          <motion.div key={stat.label} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Card className="glass-card p-4 hover:bg-white/15 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-white/10`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
                  <div className="text-xs text-white/70">{stat.label}</div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Trending Campaigns */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Trending Campaigns</h2>
          <Link href="/app/search">
            <Button variant="ghost" className="text-white/70 hover:text-white p-0">
              View All
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          {campaignCards.map((campaign, index) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
            >
              <Link href={`/app/campaigns/${campaign.id}`}>
                <Card className="glass-card p-4 hover:bg-white/15 transition-all duration-300 cursor-pointer">
                  <div className="flex gap-4">
                    <div className="relative">
                      <img
                        src={campaign.image || "/placeholder.svg"}
                        alt={campaign.title}
                        className="w-28 h-24 object-cover rounded-xl shadow-lg"
                      />
                      <div className="absolute top-2 left-2">
                        <span className="px-2 py-1 bg-primary/80 text-white text-xs rounded-full font-medium">
                          {campaign.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 space-y-2">
                      <div>
                        <h3 className="font-bold text-white text-lg mb-1">{campaign.title}</h3>
                        <p className="text-sm text-white/70">{campaign.brand}</p>
                      </div>

                      <div className="flex items-center gap-3 text-xs">
                        <div className="flex items-center gap-1 text-yellow-400">
                          <Star className="w-3 h-3 fill-current" />
                          <span>{campaign.rating}</span>
                        </div>
                        <div className="flex items-center gap-1 text-white/60">
                          <MapPin className="w-3 h-3" />
                          <span>{campaign.location}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-green-400 font-bold text-lg">{campaign.payment}</span>
                        <span className="text-xs text-white/60 bg-white/10 px-2 py-1 rounded-full">
                          {campaign.deadline}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="grid grid-cols-2 gap-4"
      >
        <Link href="/app/search">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button className="h-16 w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white rounded-xl">
              <div className="text-center">
                <div className="font-semibold">Apply to Campaign</div>
                <div className="text-xs opacity-80">Browse opportunities</div>
              </div>
            </Button>
          </motion.div>
        </Link>

        <Link href="/app/analytics">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              variant="outline"
              className="h-16 w-full border-white/30 text-white hover:bg-white/10 rounded-xl bg-transparent"
            >
              <div className="text-center">
                <div className="font-semibold">View Analytics</div>
                <div className="text-xs opacity-80">Track performance</div>
              </div>
            </Button>
          </motion.div>
        </Link>
      </motion.div>
    </div>
  )
}
