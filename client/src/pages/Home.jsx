import React from "react";
import { motion } from "framer-motion";

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-10 left-10 lg:top-20 lg:left-20 w-48 h-48 lg:w-72 lg:h-72 bg-emerald-400/10 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute bottom-10 right-10 lg:bottom-20 lg:right-20 w-64 h-64 lg:w-96 lg:h-96 bg-cyan-400/10 rounded-full"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="flex items-center justify-center min-h-screen px-4 py-8 relative z-10">
        <motion.div
          className="max-w-6xl w-full mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Glass morphism main card */}
          <motion.div
            className="glass-card p-6 sm:p-8 lg:p-12 rounded-3xl shadow-2xl backdrop-blur-xl border border-white/20 mb-8 lg:mb-16"
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
            style={{
              background: "rgba(255, 255, 255, 0.1)",
              boxShadow: "0 25px 45px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
            }}
          >
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 lg:mb-6 text-white"
              variants={itemVariants}
              style={{ textShadow: "0 4px 20px rgba(0, 0, 0, 0.3)" }}
            >
              Terra<span className="text-emerald-400">Trust</span>
            </motion.h1>
            
            <motion.h2
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold mb-4 lg:mb-8 text-emerald-100"
              variants={itemVariants}
            >
              AI-Verified Carbon Credit Marketplace
            </motion.h2>
            
            <motion.p
              className="text-base sm:text-lg lg:text-xl text-white/80 mb-6 lg:mb-8 leading-relaxed max-w-4xl mx-auto"
              variants={itemVariants}
            >
              Empowering farmers and businesses to tokenize, trade, and validate carbon credits using cutting-edge AI and blockchain technology. Join the green revolution today.
            </motion.p>

            {/* Action buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
              variants={itemVariants}
            >
              <motion.button
                className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.button>
              <motion.button
                className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-transparent border-2 border-white/30 hover:border-white/50 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-8 lg:mt-16 px-4"
            variants={containerVariants}
          >
            {[
              { icon: "🌱", title: "AI Validation", desc: "Advanced AI algorithms verify carbon credit authenticity" },
              { icon: "🔗", title: "Blockchain Security", desc: "Immutable blockchain technology ensures transparency" },
              { icon: "🌍", title: "Global Impact", desc: "Connect with farmers and businesses worldwide" }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="glass-card p-4 sm:p-6 rounded-2xl border border-white/20 max-w-sm mx-auto w-full"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                style={{
                  background: "rgba(255, 255, 255, 0.08)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{feature.icon}</div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm sm:text-base text-white/70">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;