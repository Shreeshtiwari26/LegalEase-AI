import React from "react";
import { motion } from "framer-motion";
import { riskColor } from "../../utils/formatters.js";

const RiskGauge = ({ score = 0, level = "Low" }) => {
  const colors = riskColor(level);
  const radius = 70;
  const circumference = Math.PI * radius; // half circle
  const progress = Math.min(100, Math.max(0, score)) / 100;
  const offset = circumference - progress * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <svg width="180" height="100" viewBox="0 0 180 100">
          <path
            d="M 20 90 A 70 70 0 0 1 160 90"
            fill="none"
            stroke="#1f2437"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <motion.path
            d="M 20 90 A 70 70 0 0 1 160 90"
            fill="none"
            stroke={colors.ring}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
          <span className="text-3xl font-extrabold text-white">{score}</span>
          <span className="text-xs text-slate-500">/ 100</span>
        </div>
      </div>
      <span className={`badge mt-2 border ${colors.bg} ${colors.text} ${colors.border}`}>
        {level} Risk
      </span>
    </div>
  );
};

export default RiskGauge;
