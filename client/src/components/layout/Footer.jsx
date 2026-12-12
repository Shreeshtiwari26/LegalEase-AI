import React from "react";
import { Scale } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-surface-border py-8">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
      <div className="flex items-center gap-2 text-slate-400">
        <Scale className="h-4 w-4" />
        <span className="text-sm">© {new Date().getFullYear()} LegalEase AI. All rights reserved.</span>
      </div>
      <p className="text-xs text-slate-600">AI-generated analysis is not a substitute for professional legal advice.</p>
    </div>
  </footer>
);

export default Footer;
