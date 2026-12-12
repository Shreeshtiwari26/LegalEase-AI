import React, { useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { UploadCloud, FileText, X } from "lucide-react";
import toast from "react-hot-toast";

const ACCEPTED = [".pdf", ".docx", ".txt"];
const MAX_FILE_SIZE = 15 * 1024 * 1024;

const Dropzone = ({ file, onFileSelect, onClear }) => {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFiles = useCallback(
    (files) => {
      const selected = files[0];
      if (!selected) return;
      const ext = "." + selected.name.split(".").pop().toLowerCase();
      if (!ACCEPTED.includes(ext)) {
        toast.error("Please choose a PDF, DOCX, or TXT file.");
        return;
      }
      if (selected.size > MAX_FILE_SIZE) {
        toast.error("This file is larger than the 15 MB limit.");
        return;
      }
      onFileSelect(selected);
    },
    [onFileSelect]
  );

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  if (file) {
    return (
      <div className="flex items-center justify-between rounded-2xl border border-brand-500/30 bg-brand-600/5 p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-brand-600/20 p-3">
            <FileText className="h-6 w-6 text-brand-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-100">{file.name}</p>
            <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
          </div>
        </div>
        <button onClick={onClear} className="rounded-lg p-2 text-slate-400 hover:bg-surface-border hover:text-red-400">
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <motion.div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-12 text-center transition-all ${
        dragging ? "border-brand-500 bg-brand-600/10" : "border-surface-border hover:border-brand-500/50 hover:bg-surface-card/50"
      }`}
    >
      <div className="rounded-2xl bg-brand-600/15 p-4">
        <UploadCloud className="h-8 w-8 text-brand-400" />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-200">
          Drag & drop your document, or <span className="text-brand-400">browse</span>
        </p>
        <p className="mt-1 text-xs text-slate-500">Supports PDF, DOCX, and TXT — up to 15MB</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED.join(",")}
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </motion.div>
  );
};

export default Dropzone;
