import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { WalletProvider } from "./contexts/WalletContext";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Tokenize from "./pages/Tokenize";
import Wallet from "./pages/Wallet";
import Marketplace from "./components/Marketplace";
import LendingPool from "./components/LendingPool";
import SatelliteMonitoring from "./components/SatelliteMonitoring";
import AIPrediction from "./components/AIPrediction";
import Gamification from "./components/Gamification";
import FootprintCalculator from "./components/FootprintCalculator";
import Navbar from "./components/Navbar";

function App() {
  return (
    <WalletProvider>
      <Router>
        <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-gray-900 to-black overflow-x-hidden">
          <Navbar />
          <div className="pt-16 sm:pt-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/tokenize" element={<Tokenize />} />
              <Route path="/wallet" element={<Wallet />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/lending" element={<LendingPool />} />
              <Route path="/satellite" element={<SatelliteMonitoring />} />
              <Route path="/ai-prediction" element={<AIPrediction />} />
              <Route path="/gamification" element={<Gamification />} />
              <Route path="/footprint" element={<FootprintCalculator />} />
            </Routes>
          </div>
        </div>
      </Router>
    </WalletProvider>
  );
}

export default App;