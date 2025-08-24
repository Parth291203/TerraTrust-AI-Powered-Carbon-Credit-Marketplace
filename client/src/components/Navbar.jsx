import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FaChevronDown } from "react-icons/fa";
import WalletDisplay from "./WalletDisplay";

const Navbar = () => {
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mainNavItems = [
    { to: "/", label: "Home", icon: "🏠" },
    { to: "/dashboard", label: "Dashboard", icon: "📊" },
    { to: "/tokenize", label: "Tokenize", icon: "🪙" },
    { to: "/wallet", label: "Wallet", icon: "👛" },
    { to: "/marketplace", label: "Marketplace", icon: "🏪" },
    { to: "/lending", label: "Lending", icon: "💰" }
  ];

  const advancedFeatures = [
    { to: "/satellite", label: "Satellite Monitor", icon: "🛰️", description: "Real-time environmental tracking" },
    { to: "/ai-prediction", label: "AI Predictions", icon: "🤖", description: "ML-powered forecasts" },
    { to: "/gamification", label: "Eco Gaming", icon: "🏆", description: "Gamified rewards system" },
    { to: "/footprint", label: "Carbon Calculator", icon: "📊", description: "Calculate your impact" }
  ];

  const isAdvancedFeatureActive = advancedFeatures.some(item => location.pathname === item.to);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Main Navbar */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2' : 'py-3'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className={`relative flex justify-between items-center transition-all duration-300 ${
              scrolled ? 'py-3 px-4' : 'py-4 px-6'
            } rounded-2xl`}
            style={{
              background: scrolled 
                ? "rgba(15, 23, 42, 0.98)" 
                : "rgba(15, 23, 42, 0.95)",
              backdropFilter: "blur(25px)",
              WebkitBackdropFilter: "blur(25px)",
              border: "1px solid rgba(34, 197, 94, 0.2)",
              boxShadow: scrolled 
                ? "0 8px 40px rgba(0, 0, 0, 0.3), 0 0 20px rgba(34, 197, 94, 0.1)"
                : "0 4px 30px rgba(0, 0, 0, 0.2), 0 0 15px rgba(34, 197, 94, 0.15)",
            }}
          >
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link to="/" className="flex items-center space-x-3" onClick={closeMobileMenu}>
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">T</span>
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-br from-green-400 to-teal-600 rounded-xl opacity-20 animate-pulse"></div>
                </div>
                <div className="hidden sm:block">
                  <span className="text-xl font-bold bg-gradient-to-r from-green-400 via-emerald-500 to-teal-400 bg-clip-text text-transparent">
                    TerraTrust
                  </span>
                  <div className="text-xs text-gray-400 font-medium tracking-wide">
                    Carbon Solutions
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {mainNavItems.map((item, index) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Link
                    to={item.to}
                    className={`group relative px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 flex items-center space-x-2 ${
                      location.pathname === item.to
                        ? "text-white bg-gradient-to-r from-green-500/30 to-emerald-500/30 shadow-lg shadow-green-500/20"
                        : "text-gray-300 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span className="text-lg group-hover:scale-110 transition-transform duration-200">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                    {location.pathname === item.to && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl border border-green-400/30"
                        layoutId="activeTab"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
              
              {/* Advanced Features Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setShowDropdown(true)}
                onMouseLeave={() => setShowDropdown(false)}
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className={`group relative px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 flex items-center space-x-2 ${
                    isAdvancedFeatureActive
                      ? "text-white bg-gradient-to-r from-purple-500/30 to-pink-500/30 shadow-lg shadow-purple-500/20"
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <span className="text-lg group-hover:scale-110 transition-transform duration-200">⚡</span>
                  <span>Advanced</span>
                  <FaChevronDown 
                    className={`text-xs transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`}
                  />
                  {isAdvancedFeatureActive && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-400/30"
                      layoutId="activeAdvanced"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
                
                <AnimatePresence>
                  {showDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full right-0 mt-2 w-72 rounded-2xl overflow-hidden shadow-2xl"
                      style={{
                        background: "rgba(15, 23, 42, 0.98)",
                        backdropFilter: "blur(25px)",
                        WebkitBackdropFilter: "blur(25px)",
                        border: "1px solid rgba(168, 85, 247, 0.3)",
                        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4), 0 0 30px rgba(168, 85, 247, 0.2)",
                      }}
                    >
                      <div className="p-2">
                        {advancedFeatures.map((item, index) => (
                          <motion.div
                            key={item.to}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <Link
                              to={item.to}
                              className={`group flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 ${
                                location.pathname === item.to
                                  ? "bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-white border-l-2 border-purple-400"
                                  : "text-gray-300 hover:text-white hover:bg-white/5"
                              }`}
                            >
                              <div className="text-2xl group-hover:scale-110 transition-transform duration-200">
                                {item.icon}
                              </div>
                              <div className="flex-1">
                                <div className="font-medium">{item.label}</div>
                                <div className="text-xs text-gray-400">{item.description}</div>
                              </div>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Wallet Display - Desktop */}
            <div className="hidden lg:block">
              <WalletDisplay compact={true} />
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <HiX className="w-6 h-6" />
              ) : (
                <HiMenuAlt3 className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={closeMobileMenu}
            />
            
            {/* Mobile Menu */}
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[90vw] z-50 lg:hidden"
              style={{
                background: "rgba(15, 23, 42, 0.98)",
                backdropFilter: "blur(25px)",
                WebkitBackdropFilter: "blur(25px)",
                borderLeft: "1px solid rgba(34, 197, 94, 0.3)",
                boxShadow: "-10px 0 50px rgba(0, 0, 0, 0.3)",
              }}
            >
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-teal-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">T</span>
                    </div>
                    <span className="text-lg font-bold bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
                      TerraTrust
                    </span>
                  </div>
                  <button
                    onClick={closeMobileMenu}
                    className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <HiX className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Navigation */}
                <div className="flex-1 overflow-y-auto p-6 space-y-2">
                  {/* Main Items */}
                  {mainNavItems.map((item, index) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        to={item.to}
                        onClick={closeMobileMenu}
                        className={`flex items-center space-x-3 p-4 rounded-xl transition-all duration-200 ${
                          location.pathname === item.to
                            ? "bg-gradient-to-r from-green-500/30 to-emerald-500/30 text-white border border-green-400/30"
                            : "text-gray-300 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <span className="text-xl">{item.icon}</span>
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    </motion.div>
                  ))}

                  {/* Advanced Features Section */}
                  <div className="pt-6">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-4">
                      Advanced Features
                    </div>
                    {advancedFeatures.map((item, index) => (
                      <motion.div
                        key={item.to}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (mainNavItems.length + index) * 0.1 }}
                      >
                        <Link
                          to={item.to}
                          onClick={closeMobileMenu}
                          className={`flex items-center space-x-3 p-4 rounded-xl transition-all duration-200 ${
                            location.pathname === item.to
                              ? "bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-white border border-purple-400/30"
                              : "text-gray-300 hover:text-white hover:bg-white/5"
                          }`}
                        >
                          <span className="text-xl">{item.icon}</span>
                          <div>
                            <div className="font-medium">{item.label}</div>
                            <div className="text-xs text-gray-400">{item.description}</div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;