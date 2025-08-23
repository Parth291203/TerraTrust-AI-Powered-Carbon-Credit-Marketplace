import React from "react";
import { motion } from "framer-motion";

const FarmerMotion = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, type: "spring", bounce: 0.4 }}
  >
    {children}
  </motion.div>
);

export default FarmerMotion;
