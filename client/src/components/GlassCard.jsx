import React from "react";

const GlassCard = ({ children, className = "" }) => (
  <div
    className={`glass-card p-6 rounded-xl shadow-lg ${className}`}
    style={{
      background: "rgba(255, 255, 255, 0.15)",
      boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
      backdropFilter: "blur(8px)",
      WebkitBackdropFilter: "blur(8px)",
      borderRadius: "16px",
      border: "1px solid rgba(255, 255, 255, 0.18)",
    }}
  >
    {children}
  </div>
);

export default GlassCard;
