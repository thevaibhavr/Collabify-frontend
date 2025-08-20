"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { User, Calendar, MapPin, ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function PersonalDetailsPage() {
  const [fullName, setFullName] = useState("")
  const [dateOfBirth, setDateOfBirth] = useState("")
  const [city, setCity] = useState("")
  const [gender, setGender] = useState("")

  const handleContinue = () => {
    if (fullName && dateOfBirth && city && gender) {
      window.location.href = "/category-selection"
    }
  }

  const isFormValid = fullName && dateOfBirth && city && gender

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <Link
            href="/signup"
            className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Link>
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
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">Personal Details</h1>
              <p className="text-white/80">Tell us a bit about yourself</p>
            </motion.div>

            {/* Progress Bar */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-8"
            >
              <div className="flex justify-between text-xs text-white/60 mb-2">
                <span>Step 2 of 3</span>
                <span>67%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "67%" }}
                  transition={{ duration: 1, delay: 0.6 }}
                  className="bg-secondary h-2 rounded-full"
                />
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="space-y-6"
            >
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/90">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <Input
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="pl-12 h-12 bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500 rounded-xl focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Date of Birth */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/90">Date of Birth</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <Input
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="pl-12 h-12 bg-white/95 border-white/20 text-gray-800 rounded-xl focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* City */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/90">City</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <Input
                    type="text"
                    placeholder="Enter your city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="pl-12 h-12 bg-white/95 border-white/20 text-gray-800 placeholder:text-gray-500 rounded-xl focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Gender Selection */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-white/90">Gender</label>
                <div className="grid grid-cols-3 gap-3">
                  {["Male", "Female", "Other"].map((option) => (
                    <motion.button
                      key={option}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setGender(option)}
                      className={`p-3 rounded-lg border-2 transition-all duration-300 font-medium ${
                        gender === option
                          ? "border-secondary bg-secondary/20 text-white"
                          : "border-white/20 bg-white/5 text-white/80 hover:border-white/40 hover:bg-white/10"
                      }`}
                    >
                      {option}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Continue Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <Button
                  onClick={handleContinue}
                  disabled={!isFormValid}
                  className="w-full bg-primary hover:bg-primary/90 text-white py-4 h-12 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
