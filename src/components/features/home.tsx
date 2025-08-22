"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
//import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Sparkles, Zap, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center
      bg-gradient-to-br from-[#232d47] via-[#1a213a] to-[#0c1022] transition-colors duration-300 relative">
      {/* Theme Toggle */}
      {/* <div className="absolute top-6 right-6 z-50">
        { <ThemeToggle /> }
      </div> */}

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center py-16">
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.7, type: "spring" }}
        >
          <Sparkles className="w-16 h-16 text-white mb-4 drop-shadow-lg animate-bounce" />
        </motion.div>
        <motion.h1
          className="text-white text-5xl md:text-6xl font-extrabold tracking-wide mb-3 text-center drop-shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Genie!
        </motion.h1>
        <motion.h2
          className="text-blue-200 text-xl md:text-2xl font-semibold mb-4 text-center drop-shadow"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          Discover new horizons. Expand your mind. Reach new heights.
        </motion.h2>
        <motion.div
          className="flex gap-6 mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >

          <button className="px-4 py-2 bg-blue-700 text-white font-medium rounded-md shadow-sm hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 transition-colors">
            <a href="/chat">Start Now</a>
          </button>

          <Button
            variant="outline"
            size="lg"
            className="font-bold px-8 py-3 border-white text-white hover:bg-white/10"
            asChild
          >
            <a href="/login">Login</a>
          </Button>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl px-4">
        {[
          {
            icon: <MessageCircle className="w-6 h-6 text-blue-400" />,
            title: "Smart Chat",
            desc: "AI-powered conversations & instant answers.",
          },
          {
            icon: <Zap className="w-6 h-6 text-purple-400" />,
            title: "Productivity",
            desc: "Write, summarize, brainstorm, and create—faster.",
          },
          {
            icon: <Sparkles className="w-6 h-6 text-pink-400" />,
            title: "Personal Genie",
            desc: "Your assistant, always ready to help you grow.",
          },
        ].map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 + i * 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="glass-card hover:scale-105 transition-transform duration-300" > 

              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  {feature.icon}
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-blue-100">{feature.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      {/* Footer */}
      <footer className="w-full flex flex-col items-center py-8 mt-16 z-10">
        <div className="text-blue-200 text-sm">
          © {new Date().getFullYear()} Genie. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

