"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, FileText, LinkIcon, Instagram, Youtube, Facebook } from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"

export default function CampaignApplicationPage() {
  const params = useParams()
  const router = useRouter()
  const campaignId = params.id as string

  const [formData, setFormData] = useState({
    proposal: "",
    portfolioLinks: [""],
    socialMediaStats: {
      instagram: { followers: "", engagement: "" },
      youtube: { followers: "", engagement: "" },
      facebook: { followers: "", engagement: "" },
    },
    previousWork: "",
    availability: "",
    additionalInfo: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Redirect to confirmation page
    router.push(`/app/campaigns/${campaignId}/apply/confirmation`)
  }

  const addPortfolioLink = () => {
    setFormData((prev) => ({
      ...prev,
      portfolioLinks: [...prev.portfolioLinks, ""],
    }))
  }

  const updatePortfolioLink = (index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      portfolioLinks: prev.portfolioLinks.map((link, i) => (i === index ? value : link)),
    }))
  }

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center justify-between p-4"
      >
        <Link href={`/app/campaigns/${campaignId}`}>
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
        {/* Header */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
          <h1 className="text-2xl font-bold text-white mb-2">Apply for Campaign</h1>
          <p className="text-white/70">Tell us why you're perfect for this campaign</p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Campaign Proposal */}
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
            <Card className="glass-card p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Campaign Proposal
              </h2>
              <Textarea
                placeholder="Describe your creative approach, content ideas, and why you're the perfect fit for this campaign..."
                value={formData.proposal}
                onChange={(e) => setFormData((prev) => ({ ...prev, proposal: e.target.value }))}
                className="min-h-32 bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500"
                required
              />
            </Card>
          </motion.div>

          {/* Portfolio Links */}
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
            <Card className="glass-card p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <LinkIcon className="w-5 h-5 text-primary" />
                Portfolio Links
              </h2>
              <div className="space-y-3">
                {formData.portfolioLinks.map((link, index) => (
                  <Input
                    key={index}
                    placeholder="https://instagram.com/your-post or portfolio URL"
                    value={link}
                    onChange={(e) => updatePortfolioLink(index, e.target.value)}
                    className="bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500"
                  />
                ))}
                <Button
                  type="button"
                  onClick={addPortfolioLink}
                  variant="outline"
                  className="w-full border-white/30 text-white hover:bg-white/10 bg-transparent"
                >
                  Add Another Link
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Social Media Stats */}
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
            <Card className="glass-card p-6">
              <h2 className="text-xl font-bold text-white mb-4">Social Media Statistics</h2>
              <div className="space-y-4">
                {/* Instagram */}
                <div className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-pink-400" />
                  <div className="flex-1 grid grid-cols-2 gap-3">
                    <Input
                      placeholder="Followers count"
                      value={formData.socialMediaStats.instagram.followers}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          socialMediaStats: {
                            ...prev.socialMediaStats,
                            instagram: { ...prev.socialMediaStats.instagram, followers: e.target.value },
                          },
                        }))
                      }
                      className="bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500"
                    />
                    <Input
                      placeholder="Engagement rate %"
                      value={formData.socialMediaStats.instagram.engagement}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          socialMediaStats: {
                            ...prev.socialMediaStats,
                            instagram: { ...prev.socialMediaStats.instagram, engagement: e.target.value },
                          },
                        }))
                      }
                      className="bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500"
                    />
                  </div>
                </div>

                {/* YouTube */}
                <div className="flex items-center gap-3">
                  <Youtube className="w-5 h-5 text-red-400" />
                  <div className="flex-1 grid grid-cols-2 gap-3">
                    <Input
                      placeholder="Subscribers count"
                      value={formData.socialMediaStats.youtube.followers}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          socialMediaStats: {
                            ...prev.socialMediaStats,
                            youtube: { ...prev.socialMediaStats.youtube, followers: e.target.value },
                          },
                        }))
                      }
                      className="bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500"
                    />
                    <Input
                      placeholder="Avg views per video"
                      value={formData.socialMediaStats.youtube.engagement}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          socialMediaStats: {
                            ...prev.socialMediaStats,
                            youtube: { ...prev.socialMediaStats.youtube, engagement: e.target.value },
                          },
                        }))
                      }
                      className="bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500"
                    />
                  </div>
                </div>

                {/* Facebook */}
                <div className="flex items-center gap-3">
                  <Facebook className="w-5 h-5 text-blue-400" />
                  <div className="flex-1 grid grid-cols-2 gap-3">
                    <Input
                      placeholder="Followers count"
                      value={formData.socialMediaStats.facebook.followers}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          socialMediaStats: {
                            ...prev.socialMediaStats,
                            facebook: { ...prev.socialMediaStats.facebook, followers: e.target.value },
                          },
                        }))
                      }
                      className="bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500"
                    />
                    <Input
                      placeholder="Engagement rate %"
                      value={formData.socialMediaStats.facebook.engagement}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          socialMediaStats: {
                            ...prev.socialMediaStats,
                            facebook: { ...prev.socialMediaStats.facebook, engagement: e.target.value },
                          },
                        }))
                      }
                      className="bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500"
                    />
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Previous Work */}
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
            <Card className="glass-card p-6">
              <h2 className="text-xl font-bold text-white mb-4">Previous Brand Collaborations</h2>
              <Textarea
                placeholder="Tell us about your previous brand partnerships and campaign results..."
                value={formData.previousWork}
                onChange={(e) => setFormData((prev) => ({ ...prev, previousWork: e.target.value }))}
                className="min-h-24 bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500"
              />
            </Card>
          </motion.div>

          {/* Availability */}
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}>
            <Card className="glass-card p-6">
              <h2 className="text-xl font-bold text-white mb-4">Availability</h2>
              <Textarea
                placeholder="When can you start? Any scheduling constraints or preferred timeline..."
                value={formData.availability}
                onChange={(e) => setFormData((prev) => ({ ...prev, availability: e.target.value }))}
                className="min-h-20 bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500"
                required
              />
            </Card>
          </motion.div>

          {/* Additional Information */}
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }}>
            <Card className="glass-card p-6">
              <h2 className="text-xl font-bold text-white mb-4">Additional Information</h2>
              <Textarea
                placeholder="Anything else you'd like to share about yourself or this application..."
                value={formData.additionalInfo}
                onChange={(e) => setFormData((prev) => ({ ...prev, additionalInfo: e.target.value }))}
                className="min-h-20 bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500"
              />
            </Card>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="sticky bottom-24 z-10"
          >
            <Button
              type="submit"
              disabled={isSubmitting || !formData.proposal || !formData.availability}
              className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-4 rounded-2xl shadow-2xl disabled:opacity-50"
            >
              {isSubmitting ? "Submitting Application..." : "Submit Application"}
            </Button>
          </motion.div>
        </form>
      </div>
    </div>
  )
}
