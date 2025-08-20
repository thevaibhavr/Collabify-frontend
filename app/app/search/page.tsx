"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, DollarSign, Clock, Users, Gift } from "lucide-react"
import Link from "next/link"

const allCampaigns = [
  {
    id: 1,
    title: "Beauty Product Launch",
    brand: "GlowCo",
    image: "/beauty-product-launch.png",
    payment: "$900",
    deadline: "3 days",
    category: "Beauty",
    followers: "10K+",
    type: "paid",
  },
  {
    id: 2,
    title: "Travel Destination Promo",
    brand: "WanderLust",
    image: "/diverse-travel-destinations.png",
    payment: "$1,500",
    deadline: "1 week",
    category: "Travel",
    followers: "25K+",
    type: "paid",
  },
  {
    id: 3,
    title: "Tech Gadget Review",
    brand: "TechNova",
    image: "/placeholder-r3bc5.png",
    payment: "Free Product",
    deadline: "4 days",
    category: "Technology",
    followers: "15K+",
    type: "barter",
  },
  {
    id: 4,
    title: "Food Recipe Content",
    brand: "TastyBites",
    image: "/food-recipe-content.png",
    payment: "$400",
    deadline: "2 days",
    category: "Food",
    followers: "5K+",
    type: "paid",
  },
  {
    id: 5,
    title: "Fitness Equipment Review",
    brand: "FitGear Pro",
    image: "/fitness-campaign-banner.png",
    payment: "Equipment + $200",
    deadline: "5 days",
    category: "Fitness",
    followers: "20K+",
    type: "barter",
  },
  {
    id: 6,
    title: "Fashion Styling Challenge",
    brand: "StyleHub",
    image: "/fashion-brand-campaign.png",
    payment: "Clothing Collection",
    deadline: "1 week",
    category: "Fashion",
    followers: "12K+",
    type: "barter",
  },
]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [campaignType, setCampaignType] = useState<"all" | "paid" | "barter">("all")
  const [filteredCampaigns, setFilteredCampaigns] = useState(allCampaigns)

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    filterCampaigns(query, campaignType)
  }

  const handleTypeFilter = (type: "all" | "paid" | "barter") => {
    setCampaignType(type)
    filterCampaigns(searchQuery, type)
  }

  const filterCampaigns = (query: string, type: "all" | "paid" | "barter") => {
    let filtered = allCampaigns

    // Filter by type
    if (type !== "all") {
      filtered = filtered.filter((campaign) => campaign.type === type)
    }

    // Filter by search query
    if (query.trim() !== "") {
      filtered = filtered.filter(
        (campaign) =>
          campaign.title.toLowerCase().includes(query.toLowerCase()) ||
          campaign.brand.toLowerCase().includes(query.toLowerCase()) ||
          campaign.category.toLowerCase().includes(query.toLowerCase()),
      )
    }

    setFilteredCampaigns(filtered)
  }

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h1 className="text-2xl font-bold text-white mb-2">Search Campaigns</h1>
        <p className="text-white/70">Discover new opportunities that match your niche</p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex gap-3"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
          <Input
            type="text"
            placeholder="Search campaigns, brands, or categories..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-12 h-12 bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500 rounded-xl focus:ring-2 focus:ring-primary"
          />
        </div>
        <Button className="h-12 px-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-xl">
          <Filter className="w-5 h-5" />
        </Button>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="flex flex-col sm:flex-row gap-2 p-1 bg-white/10 rounded-2xl backdrop-blur-sm"
      >
        {[
          { key: "all", label: "All Campaigns", shortLabel: "All", icon: Search },
          { key: "paid", label: "Paid Campaigns", shortLabel: "Paid", icon: DollarSign },
          { key: "barter", label: "Barter Campaigns", shortLabel: "Barter", icon: Gift },
        ].map(({ key, label, shortLabel, icon: Icon }) => (
          <motion.button
            key={key}
            onClick={() => handleTypeFilter(key as "all" | "paid" | "barter")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-2 sm:px-4 rounded-xl transition-all duration-300 min-h-[48px] ${
              campaignType === key
                ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg"
                : "text-white/70 hover:text-white hover:bg-white/5"
            }`}
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            <span className="text-xs sm:text-sm font-medium hidden xs:block">{label}</span>
            <span className="text-xs sm:text-sm font-medium block xs:hidden">{shortLabel}</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Results */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="space-y-4"
      >
        {filteredCampaigns.length > 0 ? (
          <>
            <div className="text-white/70 text-sm">
              {filteredCampaigns.length} campaign{filteredCampaigns.length !== 1 ? "s" : ""} found
              {campaignType !== "all" && (
                <span className="ml-2 px-2 py-1 bg-primary/20 text-primary rounded-full text-xs">
                  {campaignType === "paid" ? "Paid" : "Barter"}
                </span>
              )}
            </div>
            {filteredCampaigns.map((campaign, index) => (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Link href={`/app/campaigns/${campaign.id}`}>
                  {/* Campaign Card */}
                  <Card className="glass-card p-4 sm:p-6 hover:bg-white/15 transition-all duration-300 cursor-pointer">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="relative w-full sm:w-auto flex-shrink-0">
                        <img
                          src={campaign.image || "/placeholder.svg"}
                          alt={campaign.title}
                          className="w-full sm:w-32 h-32 sm:h-24 object-cover rounded-xl shadow-lg"
                        />
                        <div className="absolute top-2 left-2">
                          <Badge
                            className={`text-xs px-2 py-1 ${
                              campaign.type === "paid"
                                ? "bg-green-500/20 text-green-400 border-green-500/30"
                                : "bg-orange-500/20 text-orange-400 border-orange-500/30"
                            }`}
                          >
                            {campaign.type === "paid" ? "Paid" : "Barter"}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-2 gap-2">
                          <div className="min-w-0 flex-1">
                            <h3 className="font-bold text-white mb-1 text-base sm:text-lg truncate">
                              {campaign.title}
                            </h3>
                            <p className="text-sm text-white/70">{campaign.brand}</p>
                          </div>
                          <Badge className="bg-primary/20 text-primary border-primary/30 self-start">
                            {campaign.category}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm mb-4">
                          <div
                            className={`flex items-center gap-1 ${
                              campaign.type === "paid" ? "text-green-400" : "text-orange-400"
                            }`}
                          >
                            {campaign.type === "paid" ? (
                              <DollarSign className="w-3 h-3 sm:w-4 sm:h-4" />
                            ) : (
                              <Gift className="w-3 h-3 sm:w-4 sm:h-4" />
                            )}
                            <span className="truncate">{campaign.payment}</span>
                          </div>
                          <div className="flex items-center gap-1 text-white/70">
                            <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                            {campaign.deadline}
                          </div>
                          <div className="flex items-center gap-1 text-white/70">
                            <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                            {campaign.followers}
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <Button className="flex-1 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm">
                            View Details
                          </Button>
                          <Button
                            variant="outline"
                            className="border-white/30 text-white hover:bg-white/10 rounded-lg bg-transparent text-sm"
                            onClick={(e) => {
                              e.preventDefault()
                              e.stopPropagation()
                            }}
                          >
                            Save
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </>
        ) : (
          <Card className="glass-card p-8 text-center">
            <div className="text-white/70 mb-4">
              No {campaignType !== "all" ? campaignType : ""} campaigns found
              {searchQuery && ` matching "${searchQuery}"`}
            </div>
            <div className="flex gap-2 justify-center">
              <Button onClick={() => handleSearch("")} className="bg-primary hover:bg-primary/90 text-white">
                Clear Search
              </Button>
              {campaignType !== "all" && (
                <Button
                  onClick={() => handleTypeFilter("all")}
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 bg-transparent"
                >
                  Show All
                </Button>
              )}
            </div>
          </Card>
        )}
      </motion.div>
    </div>
  )
}
