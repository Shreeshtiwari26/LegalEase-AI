import React from "react";
import { motion } from "framer-motion";

const UploadProgress = ({ progress = 0 }) => (
  <div className="w-full">
    <div className="mb-1.5 flex justify-between text-xs text-slate-400">
      <span>Uploading...</span>
      <span>{progress}%</span>
    </div>
    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-border">
      <motion.div
        className="h-full rounded-full bg-brand-600"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ ease: "easeOut" }}
      />
    </div>
  </div>
);

export default UploadProgress;
