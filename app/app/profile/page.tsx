"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Share2, MapPin, Calendar, Instagram, Youtube, Facebook, TrendingUp } from "lucide-react"

const socialStats = [
  { platform: "Instagram", followers: "45.2K", icon: Instagram, color: "text-pink-400" },
  { platform: "YouTube", followers: "12.8K", icon: Youtube, color: "text-red-400" },
  { platform: "Facebook", followers: "8.5K", icon: Facebook, color: "text-blue-400" },
]

const categories = ["Fashion", "Lifestyle", "Beauty", "Travel", "Technology"]

const achievements = [
  { title: "Top Performer", description: "Completed 50+ campaigns", icon: TrendingUp },
  { title: "Rising Star", description: "Gained 10K followers this month", icon: TrendingUp },
]

export default function ProfilePage() {
  return (
    <div className="px-4 py-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <h1 className="text-2xl font-bold text-white">Profile</h1>
        <Button variant="ghost" className="text-white/70 hover:text-white p-2">
          <Share2 className="w-5 h-5" />
        </Button>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Card className="glass-card p-6 text-center">
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl font-bold text-white">JD</span>
            </div>
          </div>
          <h2 className="text-xl font-bold text-white mb-1">Jane Doe</h2>
          <div className="flex items-center justify-center gap-2 text-white/70 mb-4">
            <MapPin className="w-4 h-4" />
            <span>New York, USA</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-white/70 mb-6">
            <Calendar className="w-4 h-4" />
            <span>Joined March 2024</span>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            {categories.map((category) => (
              <Badge key={category} className="bg-primary/20 text-primary border-primary/30">
                {category}
              </Badge>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Social Media Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="space-y-4"
      >
        <h3 className="text-lg font-bold text-white">Social Media</h3>
        <div className="grid gap-3">
          {socialStats.map((social) => (
            <Card key={social.platform} className="glass-card p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white/10">
                    <social.icon className={`w-5 h-5 ${social.color}`} />
                  </div>
                  <div>
                    <div className="font-semibold text-white">{social.platform}</div>
                    <div className="text-sm text-white/70">{social.followers} followers</div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/30 text-white hover:bg-white/10 bg-transparent"
                >
                  View
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="space-y-4"
      >
        <h3 className="text-lg font-bold text-white">Achievements</h3>
        <div className="grid gap-3">
          {achievements.map((achievement, index) => (
            <Card key={index} className="glass-card p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-yellow-500/20">
                  <achievement.icon className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <div className="font-semibold text-white">{achievement.title}</div>
                  <div className="text-sm text-white/70">{achievement.description}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
