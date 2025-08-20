"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  X,
  ChevronDown,
  Camera,
  Music,
  Gamepad2,
  Utensils,
  Plane,
  Dumbbell,
  Palette,
  BookOpen,
  Shirt,
  Heart,
  Car,
  Home,
} from "lucide-react"
import Link from "next/link"

const allCategories = [
  { id: "lifestyle", name: "Lifestyle", icon: Heart },
  { id: "fashion", name: "Fashion", icon: Shirt },
  { id: "beauty", name: "Beauty", icon: Palette },
  { id: "fitness", name: "Fitness", icon: Dumbbell },
  { id: "food", name: "Food & Cooking", icon: Utensils },
  { id: "travel", name: "Travel", icon: Plane },
  { id: "tech", name: "Technology", icon: Camera },
  { id: "gaming", name: "Gaming", icon: Gamepad2 },
  { id: "music", name: "Music", icon: Music },
  { id: "education", name: "Education", icon: BookOpen },
  { id: "automotive", name: "Automotive", icon: Car },
  { id: "home", name: "Home & Garden", icon: Home },
]

const suggestedCategories = [
  { id: "lifestyle", name: "Lifestyle", icon: Heart },
  { id: "fashion", name: "Fashion", icon: Shirt },
  { id: "beauty", name: "Beauty", icon: Palette },
  { id: "fitness", name: "Fitness", icon: Dumbbell },
  { id: "food", name: "Food & Cooking", icon: Utensils },
  { id: "travel", name: "Travel", icon: Plane },
]

export default function CategorySelectionPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [showDropdown, setShowDropdown] = useState(false)

  const handleCategoryToggle = (categoryId: string) => {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(selectedCategories.filter((id) => id !== categoryId))
    } else if (selectedCategories.length < 5) {
      setSelectedCategories([...selectedCategories, categoryId])
    }
  }

  const handleFinish = () => {
    if (selectedCategories.length > 0) {
      window.location.href = "/social-media-details"
    }
  }

  const getSelectedCategoryNames = () => {
    return selectedCategories.map((id) => allCategories.find((cat) => cat.id === id)?.name).filter(Boolean)
  }

  const availableCategories = allCategories.filter((cat) => !selectedCategories.includes(cat.id))

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <Link
            href="/personal-details"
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
              <h1 className="text-2xl font-bold text-white mb-2">Help us Know You Better</h1>
              <p className="text-white/80">Select up to 5 categories that interest you</p>
            </motion.div>

            {/* Progress Bar */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-8"
            >
              <div className="flex justify-between text-xs text-white/60 mb-2">
                <span>Step 3 of 3</span>
                <span>100%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, delay: 0.6 }}
                  className="bg-secondary h-2 rounded-full"
                />
              </div>
            </motion.div>

            {/* Category Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mb-6"
            >
              <label className="text-sm font-medium text-white/90 mb-2 block">Browse All Categories</label>
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  disabled={selectedCategories.length >= 5}
                  className="w-full p-3 h-12 bg-white/95 border border-white/20 rounded-xl text-left text-gray-800 flex items-center justify-between hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="text-gray-600">
                    {selectedCategories.length >= 5 ? "Maximum categories selected" : "Select categories..."}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-600 transition-transform ${showDropdown ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {showDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white/95 border border-white/20 rounded-xl shadow-lg z-10 max-h-48 overflow-y-auto"
                    >
                      {availableCategories.map((category) => {
                        const IconComponent = category.icon
                        return (
                          <button
                            key={category.id}
                            onClick={() => {
                              handleCategoryToggle(category.id)
                              if (selectedCategories.length >= 4) {
                                setShowDropdown(false)
                              }
                            }}
                            className="w-full p-3 text-left hover:bg-gray-100 flex items-center gap-3 text-gray-800 transition-colors"
                          >
                            <IconComponent className="w-4 h-4" />
                            {category.name}
                          </button>
                        )
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Suggested Categories */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mb-6"
            >
              <label className="text-sm font-medium text-white/90 mb-3 block">Suggested for You</label>
              <div className="grid grid-cols-2 gap-3">
                {suggestedCategories.map((category) => {
                  const IconComponent = category.icon
                  const isSelected = selectedCategories.includes(category.id)
                  const isDisabled = !isSelected && selectedCategories.length >= 5

                  return (
                    <motion.button
                      key={category.id}
                      whileHover={!isDisabled ? { scale: 1.02 } : {}}
                      whileTap={!isDisabled ? { scale: 0.98 } : {}}
                      onClick={() => !isDisabled && handleCategoryToggle(category.id)}
                      disabled={isDisabled}
                      className={`p-3 rounded-lg border-2 transition-all duration-300 flex items-center gap-2 text-sm font-medium ${
                        isSelected
                          ? "border-secondary bg-secondary/20 text-white"
                          : isDisabled
                            ? "border-white/10 bg-white/5 text-white/40 cursor-not-allowed"
                            : "border-white/20 bg-white/5 text-white/80 hover:border-white/40 hover:bg-white/10"
                      }`}
                    >
                      {isSelected ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      <IconComponent className="w-4 h-4" />
                      <span className="truncate">{category.name}</span>
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>

            {/* Selected Categories */}
            <AnimatePresence>
              {selectedCategories.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mb-6"
                >
                  <label className="text-sm font-medium text-white/90 mb-3 block">
                    Selected Categories ({selectedCategories.length}/5)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {selectedCategories.map((categoryId, index) => {
                      const category = allCategories.find((cat) => cat.id === categoryId)
                      if (!category) return null
                      const IconComponent = category.icon

                      return (
                        <motion.div
                          key={categoryId}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.2, delay: index * 0.1 }}
                          className="flex items-center gap-2 bg-secondary/20 border border-secondary/40 text-white px-3 py-2 rounded-full text-sm"
                        >
                          <IconComponent className="w-3 h-3" />
                          {category.name}
                          <button
                            onClick={() => handleCategoryToggle(categoryId)}
                            className="hover:bg-white/20 rounded-full p-0.5 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </motion.div>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Finish Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
            >
              <Button
                onClick={handleFinish}
                disabled={selectedCategories.length === 0}
                className="w-full bg-primary hover:bg-primary/90 text-white py-4 h-12 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next Step
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
