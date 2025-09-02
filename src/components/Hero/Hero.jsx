import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden hero-bg pt-24 sm:pt-32">
      {/* Enhanced Background with Glassmorphism Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Main floating elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/6 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[32rem] h-[32rem] bg-blue-500/6 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-pink-500/6 rounded-full blur-3xl animate-pulse delay-500"></div>
        
        {/* Floating Visual Elements - Icons and Shapes */}
        <div className="absolute top-20 right-4 sm:right-20 w-12 sm:w-16 h-12 sm:h-16 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 flex items-center justify-center animate-pulse delay-300">
          <svg className="w-6 sm:w-8 h-6 sm:h-8 text-white/40" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
        
        <div className="hidden sm:block absolute top-1/3 left-4 sm:left-16 w-16 sm:w-20 h-16 sm:h-20 bg-white/8 backdrop-blur-sm rounded-2xl border border-white/15 flex items-center justify-center animate-pulse delay-700">
          <svg className="w-8 sm:w-10 h-8 sm:h-10 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
          </svg>
        </div>
        
        <div className="absolute bottom-32 right-4 sm:right-16 w-20 sm:w-24 h-10 sm:h-12 bg-white/6 backdrop-blur-sm rounded-xl border border-white/12 flex items-center justify-center animate-pulse delay-1200">
          <svg className="w-5 sm:w-6 h-5 sm:h-6 text-white/35" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 011-1h1a2 2 0 100-4H7a1 1 0 01-1-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"/>
          </svg>
        </div>
        
        <div className="hidden md:block absolute top-16 left-1/2 w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br from-purple-500/15 to-pink-500/15 backdrop-blur-sm rounded-full border border-white/15 flex items-center justify-center animate-pulse delay-900">
          <div className="w-5 sm:w-6 h-5 sm:h-6 bg-white/30 rounded-full"></div>
        </div>
        
        <div className="absolute bottom-20 left-4 sm:left-1/4 w-16 sm:w-18 h-16 sm:h-18 bg-gradient-to-tl from-blue-500/12 to-cyan-500/12 backdrop-blur-sm rounded-lg border border-white/12 flex items-center justify-center animate-pulse delay-1500">
          <svg className="w-6 sm:w-8 h-6 sm:h-8 text-white/25" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
          </svg>
        </div>
        
        {/* Floating Cards with Content */}
        <div className="hidden lg:block absolute top-24 right-1/3 w-28 sm:w-32 h-16 sm:h-20 bg-white/6 backdrop-blur-md rounded-2xl border border-white/15 p-2 sm:p-3 animate-pulse delay-1800">
          <div className="w-full h-1.5 sm:h-2 bg-white/25 rounded mb-1.5 sm:mb-2"></div>
          <div className="w-3/4 h-1.5 sm:h-2 bg-white/20 rounded mb-1"></div>
          <div className="w-1/2 h-1.5 sm:h-2 bg-white/15 rounded"></div>
        </div>
        
        <div className="hidden md:block absolute bottom-1/3 left-1/3 w-24 sm:w-28 h-14 sm:h-16 bg-white/5 backdrop-blur-md rounded-xl border border-white/12 p-2 animate-pulse delay-2200">
          <div className="flex items-center space-x-2">
            <div className="w-5 sm:w-6 h-5 sm:h-6 bg-white/25 rounded-full"></div>
            <div className="w-10 sm:w-12 h-1.5 sm:h-2 bg-white/20 rounded"></div>
          </div>
          <div className="w-full h-1 bg-white/15 rounded mt-1.5 sm:mt-2"></div>
        </div>
        
        {/* Abstract Geometric Shapes */}
        <div className="hidden sm:block absolute top-1/2 right-1/4 w-10 sm:w-12 h-20 sm:h-24 bg-gradient-to-b from-indigo-500/10 to-transparent backdrop-blur-sm rounded-full border border-white/10 animate-pulse delay-1000"></div>
        
        <div className="hidden md:block absolute bottom-1/4 left-1/2 w-16 sm:w-20 h-6 sm:h-8 bg-gradient-to-r from-violet-500/8 to-pink-500/8 backdrop-blur-sm rounded-full border border-white/10 animate-pulse delay-2500"></div>
        
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/5 via-transparent to-blue-900/5"></div>
        <div className="absolute inset-0 bg-gradient-to-tl from-pink-900/3 via-transparent to-cyan-900/3"></div>
      </div>

      {/* Main content */}
      <div className="text-center z-10 px-4 sm:px-6 max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ 
            scale: 1.02,
            filter: "brightness(1.1)",
            transition: { duration: 0.6, ease: "easeOut" }
          }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-4 sm:mb-6 gradient-text glow-text cursor-pointer hover:drop-shadow-2xl transition-all duration-700 ease-out"
        >
          Avinash Singh
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl soft-text mb-6 sm:mb-8 font-light px-2"
        >
          Freelance Video Editor & Content Creator
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
          className="flex justify-center"
        >
          <button
            onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
            className="glass-card hover:scale-105 transition-all duration-300 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-medium gradient-text border-gradient"
          >
            Explore My Work
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
