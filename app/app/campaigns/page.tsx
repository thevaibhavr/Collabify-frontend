"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, Clock, DollarSign } from "lucide-react"
import Link from "next/link"

const filterTabs = ["Applied", "Selected", "Pending", "Saved"]

const campaigns = [
  {
    id: 1,
    title: "Summer Fashion Collection",
    brand: "StyleCo",
    image: "/summer-fashion-collection.png",
    payment: "$800",
    deadline: "2 days",
    status: "Selected",
    description: "Promote our new summer collection with authentic lifestyle content",
  },
  {
    id: 2,
    title: "Fitness App Launch",
    brand: "FitTracker",
    image: "/fitness-app-interface.png",
    payment: "$1,200",
    deadline: "1 week",
    status: "Applied",
    description: "Create engaging content showcasing app features and benefits",
  },
  {
    id: 3,
    title: "Eco-Friendly Products",
    brand: "GreenLife",
    image: "/eco-friendly-products.png",
    payment: "$600",
    deadline: "5 days",
    status: "Pending",
    description: "Highlight sustainable living with our eco-friendly product line",
  },
]

export default function CampaignsPage() {
  const [activeTab, setActiveTab] = useState("Selected")

  const filteredCampaigns = campaigns.filter((campaign) => campaign.status === activeTab)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Selected":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "Applied":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "Pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "Saved":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h1 className="text-2xl font-bold text-white mb-2">Campaign Management</h1>
        <p className="text-white/70">Track and manage your campaign applications</p>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex gap-2 overflow-x-auto pb-2"
      >
        {filterTabs.map((tab) => (
          <Button
            key={tab}
            variant={activeTab === tab ? "default" : "outline"}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap rounded-full px-6 py-2 transition-all duration-300 ${
              activeTab === tab
                ? "bg-primary text-white shadow-lg"
                : "border-white/30 text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {tab}
          </Button>
        ))}
      </motion.div>

      {/* Campaign Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="space-y-6"
      >
        {filteredCampaigns.length > 0 ? (
          filteredCampaigns.map((campaign, index) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <Card className="glass-card p-6 hover:bg-white/15 transition-all duration-300 hover:scale-[1.02]">
                <div className="flex flex-col gap-4">
                  <div className="relative">
                    <img
                      src={campaign.image || "/placeholder.svg"}
                      alt={campaign.title}
                      className="w-full h-48 object-cover rounded-xl shadow-lg"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className={getStatusColor(campaign.status)}>{campaign.status}</Badge>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{campaign.title}</h3>
                      <p className="text-white/70">{campaign.brand}</p>
                    </div>

                    <p className="text-white/80 leading-relaxed">{campaign.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1 text-green-400 font-semibold">
                          <DollarSign className="w-4 h-4" />
                          {campaign.payment}
                        </div>
                        <div className="flex items-center gap-1 text-white/70">
                          <Clock className="w-4 h-4" />
                          {campaign.deadline}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/20">
                  <Link href={`/app/campaigns/${campaign.id}`}>
                    <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white rounded-xl py-3 font-semibold">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))
        ) : (
          <Card className="glass-card p-8 text-center">
            <div className="text-white/70 mb-4">No campaigns found in {activeTab.toLowerCase()}</div>
            <Button className="bg-primary hover:bg-primary/90 text-white">Browse Campaigns</Button>
          </Card>
        )}
      </motion.div>
    </div>
  )
}
