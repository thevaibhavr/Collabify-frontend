"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Download, Smartphone, Users, Star, Play, ArrowRight, Sparkles, Zap, Heart } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-white/5 backdrop-blur-3xl"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-primary/10 backdrop-blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="absolute top-1/4 right-1/4 w-32 h-32 rounded-full bg-secondary/10 backdrop-blur-2xl"
          />
          <motion.div
            animate={{
              x: [0, -80, 0],
              y: [0, 60, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="absolute bottom-1/3 left-1/3 w-24 h-24 rounded-full bg-primary/15 backdrop-blur-2xl"
          />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <motion.h1
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight"
            >
              Influence
              <br />
              <motion.span
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent bg-[length:200%_100%]"
              >
                Redefined
              </motion.span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Transform your passion into profit. Join the elite community of creators shaping the future.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <Link href="/signup">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(187, 150, 246, 0.3)",
                    "0 0 40px rgba(187, 150, 246, 0.6)",
                    "0 0 20px rgba(187, 150, 246, 0.3)",
                  ],
                }}
                transition={{
                  boxShadow: { duration: 2, repeat: Number.POSITIVE_INFINITY },
                  scale: { duration: 0.2 },
                }}
              >
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 text-lg px-12 py-6 rounded-full font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300"
                >
                  Join Now
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                  >
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </motion.div>
                </Button>
              </motion.div>
            </Link>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full font-semibold backdrop-blur-sm bg-transparent"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  <Play className="mr-2 w-5 h-5" />
                </motion.div>
                Watch Demo
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative max-w-4xl mx-auto"
          >
            <motion.div whileHover={{ scale: 1.02 }} className="glass-card p-8 rounded-3xl">
              <div className="grid grid-cols-3 gap-8 text-center">
                {[
                  { value: "10K+", label: "Active Creators", delay: 0 },
                  { value: "$2M+", label: "Earnings Generated", delay: 0.2 },
                  { value: "500+", label: "Brand Partners", delay: 0.4 },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 + stat.delay }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: index * 0.5 }}
                      className="text-3xl font-bold text-white mb-2"
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-white/70">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY }}
          className="absolute top-20 left-10 opacity-30"
        >
          <Star className="w-12 h-12 text-white" />
        </motion.div>
        <motion.div
          animate={{
            y: [20, -20, 20],
            rotate: [0, -10, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }}
          className="absolute bottom-20 right-10 opacity-30"
        >
          <Users className="w-16 h-16 text-white" />
        </motion.div>
        <motion.div
          animate={{
            x: [-10, 10, -10],
            y: [10, -10, 10],
            rotate: [0, 360, 0],
          }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
          className="absolute top-1/3 left-20 opacity-20"
        >
          <Sparkles className="w-8 h-8 text-white" />
        </motion.div>
        <motion.div
          animate={{
            x: [15, -15, 15],
            y: [-15, 15, -15],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY }}
          className="absolute bottom-1/3 right-20 opacity-25"
        >
          <Zap className="w-10 h-10 text-white" />
        </motion.div>
        <motion.div
          animate={{
            rotate: [0, -360, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
          className="absolute top-2/3 left-1/4 opacity-20"
        >
          <Heart className="w-6 h-6 text-white" />
        </motion.div>
      </section>

      {/* Download Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              animate={{ y: [-3, 3, -3] }}
              transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="text-5xl md:text-6xl font-bold text-white mb-6"
            >
              Get Started Today
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed"
            >
              Download our mobile app and unlock the full potential of your influence
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: "0 25px 50px rgba(187, 150, 246, 0.3)",
                }}
                transition={{ duration: 0.3 }}
              >
                <Card className="glass-card p-10 text-center group">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-8"
                  >
                    <Smartphone className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-4">Play Store</h3>
                  <p className="text-white/80 mb-8 text-lg leading-relaxed">
                    Access your dashboard, connect with brands, and manage campaigns on the go
                  </p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                      <Download className="w-5 h-5 mr-2" />
                      Download Now
                    </Button>
                  </motion.div>
                </Card>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                whileHover={{
                  scale: 1.05,
                  rotateY: -5,
                  boxShadow: "0 25px 50px rgba(243, 89, 210, 0.3)",
                }}
                transition={{ duration: 0.3 }}
              >
                <Card className="glass-card p-10 text-center group">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ duration: 0.3 }}
                    className="w-20 h-20 bg-gradient-to-br from-secondary to-primary rounded-2xl flex items-center justify-center mx-auto mb-8"
                  >
                    <Users className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-4">Elite Community</h3>
                  <p className="text-white/80 mb-8 text-lg leading-relaxed">
                    Join our exclusive network of top creators and unlock premium opportunities
                  </p>
                  <Link href="/signup">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button className="bg-secondary hover:bg-secondary/90 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                        Join Community
                        <motion.div
                          animate={{ x: [0, 3, 0] }}
                          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                        >
                          <ArrowRight className="ml-2 w-5 h-5" />
                        </motion.div>
                      </Button>
                    </motion.div>
                  </Link>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
