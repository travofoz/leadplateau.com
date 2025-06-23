"use client";
import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let direction = 1; // 1 for forward, -1 for reverse

    const handleTimeUpdate = () => {
      if (direction === 1 && video.currentTime >= video.duration - 0.1) {
        // Reached end, start playing backwards
        direction = -1;
        video.playbackRate = -1;
      } else if (direction === -1 && video.currentTime <= 0.1) {
        // Reached beginning, start playing forwards
        direction = 1;
        video.playbackRate = 1;
      }
    };

    const handleEnded = () => {
      if (direction === 1) {
        // Natural end, reverse
        direction = -1;
        video.currentTime = video.duration;
        video.playbackRate = -1;
        video.play();
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    // Set initial playback rate
    video.playbackRate = 1;

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          loop={false}
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
          poster="/pexels-kindelmedia-7527858.jpg"
        >
          <source src="/hero-video-hq.mp4" type="video/mp4" />
          <source src="/hero-video-optimized.mp4" type="video/mp4" media="(max-width: 1200px)" />
          <source src="/hero-video-tiny.mp4" type="video/mp4" media="(max-width: 768px)" />
        </video>
        
        {/* Video overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30 dark:bg-black/30"></div>
        
        {/* Light mode overlay for better contrast */}
        <div className="absolute inset-0 bg-white/40 dark:bg-transparent"></div>
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-background/40 via-secondary/20 to-accent/30"></div>
      </div>
      
      {/* Animated background elements for extra depth */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -left-10 w-72 h-72 bg-primary/5 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute -bottom-8 -right-8 w-72 h-72 bg-accent/10 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-secondary/5 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Main headline */}
          <div className="space-y-4">
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white drop-shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Reach the{" "}
              <span className="text-orange-400 font-black drop-shadow-lg [text-shadow:2px_2px_4px_rgba(0,0,0,0.8)]">
                Lead Plateau
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl sm:text-2xl lg:text-3xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Premium lead generation that delivers qualified prospects across every channel
            </motion.p>
          </div>

          {/* Services grid */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[
              { icon: "📋", label: "Form Collection", desc: "High-converting landing pages" },
              { icon: "📞", label: "Inbound Calls", desc: "Live call transfers" },
              { icon: "💬", label: "SMS Traffic", desc: "Text-based campaigns" },
              { icon: "📧", label: "Email Marketing", desc: "Targeted campaigns" },
              { icon: "🔄", label: "RTB Calls", desc: "Real-time bidding" },
              { icon: "🎯", label: "PPC Traffic", desc: "Pay-per-click advertising" },
              { icon: "📱", label: "Social Traffic", desc: "Social media leads" },
              { icon: "🚀", label: "Hybrid Campaigns", desc: "Multi-channel approach" }
            ].map((service, index) => (
              <motion.div
                key={service.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              >
                <Card className="p-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-white/20 bg-black/30 backdrop-blur-md hover:bg-black/40">
                  <CardContent className="p-0 text-center space-y-2">
                    <div className="text-2xl">{service.icon}</div>
                    <div className="font-semibold text-sm text-white">{service.label}</div>
                    <div className="text-xs text-white/70">{service.desc}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Value proposition */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Scale Beyond Your Current Limits
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When organic growth hits a plateau, we bridge the gap with premium lead generation 
                across all channels. Our multi-touch approach delivers qualified prospects ready to convert, 
                helping you break through revenue ceilings and achieve sustainable growth.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact">
                <Button size="lg" className="text-lg px-8 py-6">
                  Start Generating Leads
                </Button>
              </Link>
              <Link href="/opportunity">
                <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                  View Opportunities
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Trust indicators */}
          <motion.div 
            className="pt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <Card className="bg-black/40 backdrop-blur-lg border-white/10 shadow-2xl">
              <CardContent className="p-6">
                <p className="text-sm text-white/80 mb-4 font-medium">Trusted by businesses across industries</p>
                <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 text-white/90 font-medium">
                  <span className="flex items-center gap-2">
                    <span className="text-orange-400">✓</span>
                    <span>TCPA Compliant</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-orange-400">✓</span>
                    <span>Real-time Delivery</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-orange-400">✓</span>
                    <span>Quality Guaranteed</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-orange-400">✓</span>
                    <span>24/7 Support</span>
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}