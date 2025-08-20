"use client"

import type React from "react"
import { motion } from "framer-motion"
import { Home, Briefcase, Search, User, Bell, Sparkles } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import AutoSliderBanner from "@/components/auto-slider-banner"

const navigationItems = [
  { name: "Home", href: "/app", icon: Home },
  { name: "Campaigns", href: "/app/campaigns", icon: Briefcase },
  { name: "Search", href: "/app/search", icon: Search },
  { name: "Profile", href: "/app/profile", icon: User },
]

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#673191] to-[#320081] pb-20">
      {/* Top Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-40 bg-white/10 backdrop-blur-lg border-b border-white/20"
      >
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center"
            >
              <Sparkles className="w-4 h-4 text-white" />
            </motion.div>
            <span className="text-white font-semibold">Influencer Hub</span>
          </motion.div>

          {/* Right Icons */}
          <div className="flex items-center gap-3">
            <Link href="/app/notifications">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors animate-pulse-glow"
              >
                <Bell className="w-5 h-5 text-white" />
              </motion.button>
            </Link>
            <Link href="/app/profile">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center"
              >
                <User className="w-4 h-4 text-white" />
              </motion.div>
            </Link>
          </div>
        </div>
      </motion.header>

      {pathname === "/app" && <AutoSliderBanner />}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Bottom Navigation */}
      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-white/15 backdrop-blur-xl border-t border-white/30 shadow-2xl"
      >
        <div className="flex items-center justify-around px-4 py-3">
          {navigationItems.map((item, index) => {
            const isActive = pathname === item.href
            const Icon = item.icon

            return (
              <Link key={item.name} href={item.href} className="relative">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all duration-300 ${
                    isActive ? "bg-gradient-to-br from-primary/30 to-secondary/30 shadow-lg" : "hover:bg-white/10"
                  }`}
                >
                  <div className="relative">
                    <motion.div animate={isActive ? { rotate: [0, 10, -10, 0] } : {}} transition={{ duration: 0.5 }}>
                      <Icon
                        className={`w-6 h-6 transition-all duration-300 ${
                          isActive ? "text-white drop-shadow-lg" : "text-white/70"
                        }`}
                      />
                    </motion.div>
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute -inset-2 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl blur-sm"
                        initial={false}
                        transition={{ type: "spring", bounce: 0.3, duration: 0.8 }}
                      />
                    )}
                  </div>
                  <motion.span
                    animate={isActive ? { scale: 1.05 } : { scale: 1 }}
                    className={`text-xs font-semibold transition-all duration-300 ${
                      isActive ? "text-white drop-shadow-sm" : "text-white/70"
                    }`}
                  >
                    {item.name}
                  </motion.span>
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-br from-primary to-secondary rounded-full animate-pulse-glow"
                    />
                  )}
                </motion.div>
              </Link>
            )
          })}
        </div>
      </motion.nav>
    </div>
  )
}
