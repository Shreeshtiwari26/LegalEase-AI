import React from "react";
import { motion } from "framer-motion";

const Card = ({ children, className = "", hover = false, ...props }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className={`glass-card p-6 ${hover ? "transition-all hover:border-brand-500/40 hover:shadow-glow" : ""} ${className}`}
    {...props}
  >
    {children}
  </motion.div>
);

export default Card;
