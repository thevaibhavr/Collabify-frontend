"use client"

import { motion } from "framer-motion"
import { ArrowLeft, MapPin, Calendar, Users, Star, Share2, Bookmark } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

// Mock campaign data - in real app this would come from API
const campaignData = {
  "1": {
    id: "1",
    title: "Summer Fashion Collection 2024",
    brand: "StyleCo Fashion",
    brandLogo: "/fashion-brand-logo.png",
    banner: "/fashion-brand-campaign.png",
    location: "New York, USA",
    deadline: "Dec 31, 2024",
    participants: "2.5K",
    rating: 4.8,
    category: "Fashion",
    rewardType: "Paid Campaign",
    reward: "$500 - $2,000",
    description:
      "Join our exclusive summer fashion campaign and showcase the latest trends. We're looking for fashion-forward influencers who can create engaging content around our new summer collection.",
    requirements: [
      "Minimum 10K followers on Instagram",
      "Fashion/Lifestyle content focus",
      "High engagement rate (>3%)",
      "Professional photography skills",
      "Must be based in North America",
    ],
    deliverables: [
      "3 Instagram posts",
      "5 Instagram stories",
      "1 Reel showcasing the collection",
      "Usage rights for 6 months",
    ],
    tags: ["Fashion", "Summer", "Lifestyle", "Photography"],
  },
  "2": {
    id: "2",
    title: "Fitness Challenge Campaign",
    brand: "FitLife Pro",
    brandLogo: "/fitness-brand-logo.png",
    banner: "/fitness-campaign-banner.png",
    location: "Global",
    deadline: "Jan 15, 2025",
    participants: "1.8K",
    rating: 4.9,
    category: "Fitness",
    rewardType: "Product + Payment",
    reward: "$300 + Products",
    description:
      "Promote our new fitness equipment line through authentic workout content. Perfect for fitness enthusiasts who inspire others to live healthier lives.",
    requirements: [
      "Minimum 5K followers",
      "Fitness/Health content focus",
      "Regular workout posts",
      "Authentic engagement with audience",
      "Must show products in use",
    ],
    deliverables: ["4 Instagram posts", "8 Instagram stories", "2 Workout reels", "Product review video"],
    tags: ["Fitness", "Health", "Workout", "Equipment"],
  },
}

export default function CampaignDetailsPage() {
  const params = useParams()
  const campaignId = params.id as string
  const campaign = campaignData[campaignId as keyof typeof campaignData]

  if (!campaign) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Campaign Not Found</h1>
          <Link href="/app/campaigns" className="text-primary hover:underline">
            Back to Campaigns
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-8">
      {/* Header with Back Button */}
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

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 bg-white/10 rounded-full backdrop-blur-sm"
          >
            <Share2 className="w-5 h-5 text-white" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 bg-white/10 rounded-full backdrop-blur-sm"
          >
            <Bookmark className="w-5 h-5 text-white" />
          </motion.button>
        </div>
      </motion.div>

      {/* Campaign Banner */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mx-4 mb-6"
      >
        <div className="relative h-48 rounded-2xl overflow-hidden shadow-2xl">
          <img
            src={campaign.banner || "/placeholder.svg"}
            alt={campaign.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-3 mb-2">
              <img
                src={campaign.brandLogo || "/placeholder.svg"}
                alt={campaign.brand}
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm p-1"
              />
              <div>
                <h3 className="text-white font-semibold">{campaign.brand}</h3>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-white/90 text-sm">{campaign.rating}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Campaign Info */}
      <div className="px-4 space-y-6">
        {/* Title and Basic Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h1 className="text-2xl font-bold text-white mb-4">{campaign.title}</h1>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-white/80 text-sm">{campaign.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-white/80 text-sm">{campaign.deadline}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-white/80 text-sm">{campaign.participants}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-full">{campaign.category}</span>
            <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm rounded-full">{campaign.rewardType}</span>
          </div>

          <div className="bg-gradient-to-r from-primary/20 to-secondary/20 p-4 rounded-xl">
            <h3 className="text-white font-semibold mb-1">Reward</h3>
            <p className="text-2xl font-bold text-white">{campaign.reward}</p>
          </div>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h2 className="text-xl font-bold text-white mb-3">Description</h2>
          <p className="text-white/80 leading-relaxed">{campaign.description}</p>
        </motion.div>

        {/* Requirements */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h2 className="text-xl font-bold text-white mb-3">Requirements</h2>
          <ul className="space-y-2">
            {campaign.requirements.map((req, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <span className="text-white/80">{req}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Deliverables */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h2 className="text-xl font-bold text-white mb-3">Deliverables</h2>
          <ul className="space-y-2">
            {campaign.deliverables.map((deliverable, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                <span className="text-white/80">{deliverable}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Tags */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h2 className="text-xl font-bold text-white mb-3">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {campaign.tags.map((tag, index) => (
              <span key={index} className="px-3 py-1 bg-white/10 text-white/80 text-sm rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Apply Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="sticky bottom-24 z-10"
        >
          <Link href={`/app/campaigns/${campaign.id}/apply`}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-4 rounded-2xl shadow-2xl"
            >
              Apply for Campaign
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
