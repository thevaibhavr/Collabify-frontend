"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Smartphone, Gift, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"
import { OTPModal } from "@/components/otp-modal"

export default function SignupPage() {
  const [mobile, setMobile] = useState("")
  const [referralCode, setReferralCode] = useState("")
  const [showOTP, setShowOTP] = useState(false)
  const [isVerified, setIsVerified] = useState(false)

  const handleSendOTP = () => {
    if (mobile.length >= 10) {
      setShowOTP(true)
    }
  }

  const handleOTPVerified = () => {
    setIsVerified(true)
    setShowOTP(false)
    // Redirect to personal details after animation
    setTimeout(() => {
      window.location.href = "/personal-details"
    }, 2000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isVerified ? (
            <motion.div
              key="signup-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="glass-card p-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-center mb-8"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <div className="text-2xl font-bold text-white">IH</div>
                  </div>
                  <h1 className="text-xl font-bold text-white">Influencer Hub</h1>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="text-center mb-8"
                >
                  <h2 className="text-2xl font-bold text-white mb-2">Hey Influencer! 😎</h2>
                  <p className="text-lg text-white/90 mb-2">Let's get you Signed Up</p>
                  <p className="text-sm text-white/70">We'll send you an OTP on your mobile number</p>
                </motion.div>

                {/* Form */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/90">Mobile Number</label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <Input
                        type="tel"
                        placeholder="Enter your mobile number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="pl-12 h-12 bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500 rounded-xl focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/90">Referral Code (Optional)</label>
                    <div className="relative">
                      <Gift className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <Input
                        type="text"
                        placeholder="Enter referral code"
                        value={referralCode}
                        onChange={(e) => setReferralCode(e.target.value)}
                        className="pl-12 h-12 bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500 rounded-xl focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  {/* Send OTP Button */}
                  <Button
                    onClick={handleSendOTP}
                    disabled={mobile.length < 10}
                    className="w-full bg-primary hover:bg-primary/90 text-white py-4 h-12 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg disabled:opacity-50"
                  >
                    Send OTP
                  </Button>

                  {/* Login Link */}
                  <div className="text-center">
                    <p className="text-white/80">
                      Already a user?{" "}
                      <Link
                        href="/login"
                        className="text-secondary hover:text-secondary/80 font-semibold transition-colors underline"
                      >
                        Login
                      </Link>
                    </p>
                  </div>
                </motion.div>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <Card className="glass-card p-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Check className="w-10 h-10 text-white" />
                </motion.div>
                <h2 className="text-2xl font-bold text-white mb-4">Welcome Aboard!</h2>
                <p className="text-white/80 mb-6">Your account has been verified successfully</p>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.5 }}
                  className="h-1 bg-secondary rounded-full mx-auto"
                />
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* OTP Modal */}
        <OTPModal isOpen={showOTP} onClose={() => setShowOTP(false)} onVerified={handleOTPVerified} mobile={mobile} />
      </div>
    </div>
  )
}
