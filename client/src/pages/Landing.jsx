import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, FileText, MessageSquare, ShieldCheck } from "lucide-react";
import MainLayout from "../components/layout/MainLayout.jsx";

const reviewOutcomes = [
  { icon: FileText, label: "Clear summary", detail: "Know what the document says." },
  { icon: ShieldCheck, label: "Risk review", detail: "Spot terms worth a closer look." },
  { icon: MessageSquare, label: "Ask questions", detail: "Get answers in plain language." },
];

const Landing = () => (
  <MainLayout>
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.16),transparent_65%)]" />

      <div className="mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 text-sm font-medium text-brand-400"
        >
          AI-powered legal document review
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
        >
          Understand your legal documents before you sign.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg"
        >
          Upload a contract, agreement, or offer letter. LegalEase gives you a concise summary,
          highlights important terms, and helps you prepare better questions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link to="/register" className="btn-primary px-6 py-3 text-base">
            Review a document <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/login" className="btn-secondary px-6 py-3 text-base">
            Sign in
          </Link>
        </motion.div>

        <p className="mt-5 text-xs text-slate-500">Supports PDF, DOCX, and TXT. Informational review only, not legal advice.</p>
      </div>
    </section>

    <section className="border-y border-surface-border bg-surface/30 px-4 py-7 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-3 sm:gap-0">
        {reviewOutcomes.map(({ icon: Icon, label, detail }, index) => (
          <div
            key={label}
            className={`flex items-center gap-3 px-3 sm:px-6 ${index > 0 ? "sm:border-l sm:border-surface-border" : ""}`}
          >
            <Icon className="h-5 w-5 shrink-0 text-brand-400" />
            <div className="text-left">
              <p className="text-sm font-semibold text-slate-200">{label}</p>
              <p className="mt-0.5 text-xs text-slate-500">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  </MainLayout>
);

export default Landing;
