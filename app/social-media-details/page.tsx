"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Instagram, Facebook, Youtube, Check, Users } from "lucide-react"
import Link from "next/link"

interface SocialAccount {
  platform: string
  username: string
  verified: boolean
  followers: number
}

export default function SocialMediaDetailsPage() {
  const [accounts, setAccounts] = useState<SocialAccount[]>([
    { platform: "Instagram", username: "", verified: false, followers: 0 },
    { platform: "Facebook", username: "", verified: false, followers: 0 },
    { platform: "YouTube", username: "", verified: false, followers: 0 },
  ])

  const handleUsernameChange = (index: number, username: string) => {
    const newAccounts = [...accounts]
    newAccounts[index].username = username
    newAccounts[index].verified = false
    setAccounts(newAccounts)
  }

  const handleVerify = (index: number) => {
    const newAccounts = [...accounts]
    // Simulate verification with random follower count
    newAccounts[index].verified = true
    newAccounts[index].followers = Math.floor(Math.random() * 50000) + 1000
    setAccounts(newAccounts)
  }

  const handleComplete = () => {
    // Navigate to app home page
    window.location.href = "/app"
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "Instagram":
        return <Instagram className="w-5 h-5" />
      case "Facebook":
        return <Facebook className="w-5 h-5" />
      case "YouTube":
        return <Youtube className="w-5 h-5" />
      default:
        return <Users className="w-5 h-5" />
    }
  }

  const hasVerifiedAccount = accounts.some((account) => account.verified)

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <Link
            href="/category-selection"
            className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Link>
        </motion.div>

        {/* Progress Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between text-sm text-white/70 mb-2">
            <span>Step 3 of 3</span>
            <span>100%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <motion.div
              initial={{ width: "67%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="bg-primary h-2 rounded-full"
            />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Card className="glass-card p-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center mb-8"
            >
              <h1 className="text-2xl font-bold text-white mb-2">Social Media Details</h1>
              <p className="text-white/70">Connect your social media accounts to get started</p>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-6"
            >
              {accounts.map((account, index) => (
                <div key={account.platform} className="space-y-2">
                  <label className="text-sm font-medium text-white/90">{account.platform}</label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                        {getPlatformIcon(account.platform)}
                      </div>
                      <Input
                        type="text"
                        placeholder={`@your${account.platform.toLowerCase()}handle`}
                        value={account.username}
                        onChange={(e) => handleUsernameChange(index, e.target.value)}
                        className="pl-12 h-12 bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500 rounded-xl focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <Button
                      onClick={() => handleVerify(index)}
                      disabled={!account.username || account.verified}
                      className={`h-12 px-4 rounded-xl font-medium transition-all duration-300 ${
                        account.verified ? "bg-green-500 text-white" : "bg-primary hover:bg-primary/90 text-white"
                      }`}
                    >
                      {account.verified ? <Check className="w-4 h-4" /> : "Verify"}
                    </Button>
                  </div>
                  {account.verified && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-green-400 flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      Verified • {account.followers.toLocaleString()} followers
                    </motion.div>
                  )}
                </div>
              ))}

              {/* Complete Button */}
              <Button
                onClick={handleComplete}
                disabled={!hasVerifiedAccount}
                className="w-full bg-primary hover:bg-primary/90 text-white py-4 h-12 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg disabled:opacity-50"
              >
                Complete Setup
              </Button>

              <p className="text-xs text-white/60 text-center">
                You can skip this step and add accounts later from your profile
              </p>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
