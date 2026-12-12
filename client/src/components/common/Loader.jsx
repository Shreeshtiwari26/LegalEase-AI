import React from "react";
import { motion } from "framer-motion";
import { Scale } from "lucide-react";

const Loader = ({ label = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center gap-4 py-16">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
      className="rounded-2xl bg-brand-600/20 p-4"
    >
      <Scale className="h-8 w-8 text-brand-400" />
    </motion.div>
    <p className="text-sm text-slate-400">{label}</p>
  </div>
);

export default Loader;
