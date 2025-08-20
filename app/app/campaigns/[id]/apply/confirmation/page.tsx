"use client"

import { motion } from "framer-motion"
import { CheckCircle, Calendar, Bell, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function ApplicationConfirmationPage() {
  const params = useParams()
  const campaignId = params.id as string

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card className="glass-card p-8 text-center">
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", bounce: 0.5 }}
            className="flex justify-center mb-6"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
          </motion.div>

          {/* Success Message */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-6"
          >
            <h1 className="text-2xl font-bold text-white mb-3">Application Submitted!</h1>
            <p className="text-white/70 leading-relaxed">
              Your application has been successfully submitted. The brand will review your proposal and get back to you
              within 2-3 business days.
            </p>
          </motion.div>

          {/* Next Steps */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="space-y-4 mb-8"
          >
            <div className="flex items-start gap-3 text-left">
              <Bell className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-white font-semibold">Stay Notified</h3>
                <p className="text-white/70 text-sm">We'll send you updates about your application status</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-left">
              <Calendar className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-white font-semibold">Review Timeline</h3>
                <p className="text-white/70 text-sm">Brands typically respond within 2-3 business days</p>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="space-y-3"
          >
            <Link href="/app/campaigns/applications">
              <Button className="w-full bg-gradient-to-r from-primary to-secondary text-white font-semibold py-3 rounded-xl">
                View My Applications
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>

            <Link href="/app/campaigns">
              <Button
                variant="outline"
                className="w-full border-white/30 text-white hover:bg-white/10 bg-transparent py-3 rounded-xl"
              >
                Browse More Campaigns
              </Button>
            </Link>
          </motion.div>
        </Card>
      </motion.div>
    </div>
  )
}
