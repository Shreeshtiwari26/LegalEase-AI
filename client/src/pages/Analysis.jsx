import React, { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Download, ArrowLeft, ShieldAlert, ListChecks, Calendar, DollarSign,
  ClipboardList, Handshake, Lightbulb, MessageSquare, Loader2,
} from "lucide-react";
import MainLayout from "../components/layout/MainLayout.jsx";
import Card from "../components/common/Card.jsx";
import Loader from "../components/common/Loader.jsx";
import Button from "../components/common/Button.jsx";
import RiskGauge from "../components/analysis/RiskGauge.jsx";
import ClauseCard from "../components/analysis/ClauseCard.jsx";
import Timeline from "../components/analysis/Timeline.jsx";
import MoneyList from "../components/analysis/MoneyList.jsx";
import AnalysisTabs from "../components/analysis/AnalysisTabs.jsx";
import ChatWindow from "../components/chat/ChatWindow.jsx";
import * as documentService from "../services/documentService.js";

const Analysis = () => {
  const { id } = useParams();
  const [doc, setDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  const fetchDoc = useCallback(async () => {
    try {
      const { data } = await documentService.getDocumentById(id);
      setDoc(data.document);
      return data.document;
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load document");
      return null;
    }
  }, [id]);

  useEffect(() => {
    let interval;
    (async () => {
      const d = await fetchDoc();
      setLoading(false);
      if (d && d.status === "processing") {
        interval = setInterval(async () => {
          const updated = await fetchDoc();
          if (updated && updated.status !== "processing") {
            clearInterval(interval);
          }
        }, 3000);
      }
    })();
    return () => interval && clearInterval(interval);
  }, [fetchDoc]);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const res = await documentService.downloadReport(id);
      const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${doc.title.replace(/[^a-z0-9]/gi, "_")}_report.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      toast.error("Failed to download report");
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <Loader label="Loading document..." />
      </MainLayout>
    );
  }

  if (!doc) {
    return (
      <MainLayout>
        <div className="py-20 text-center text-slate-400">Document not found.</div>
      </MainLayout>
    );
  }

  if (doc.status === "processing") {
    return (
      <MainLayout>
        <div className="mx-auto max-w-2xl px-4 py-24 text-center">
          <Loader2 className="mx-auto mb-4 h-10 w-10 animate-spin text-brand-400" />
          <h2 className="text-xl font-semibold text-slate-100">Analyzing "{doc.title}"</h2>
          <p className="mt-2 text-slate-500">Gemini AI is reading through your document. This usually takes 15-30 seconds.</p>
        </div>
      </MainLayout>
    );
  }

  if (doc.status === "failed") {
    return (
      <MainLayout>
        <div className="mx-auto max-w-2xl px-4 py-24 text-center">
          <ShieldAlert className="mx-auto mb-4 h-10 w-10 text-red-400" />
          <h2 className="text-xl font-semibold text-slate-100">Analysis Failed</h2>
          <p className="mt-2 text-slate-500">{doc.errorMessage || "Something went wrong analyzing this document. Please try uploading it again."}</p>
          <Link to="/upload" className="btn-primary mt-6 inline-flex">Try Again</Link>
        </div>
      </MainLayout>
    );
  }

  const tabs = [
    {
      label: "Dangerous Clauses",
      count: doc.dangerousClauses?.length || 0,
      content: doc.dangerousClauses?.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {doc.dangerousClauses.map((c, i) => <ClauseCard key={i} clause={c} dangerous />)}
        </div>
      ) : (
        <p className="text-sm text-slate-500">No dangerous clauses were detected.</p>
      ),
    },
    {
      label: "Important Clauses",
      count: doc.importantClauses?.length || 0,
      content: doc.importantClauses?.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {doc.importantClauses.map((c, i) => <ClauseCard key={i} clause={c} />)}
        </div>
      ) : (
        <p className="text-sm text-slate-500">No additional important clauses were detected.</p>
      ),
    },
    {
      label: "Dates",
      count: doc.importantDates?.length || 0,
      content: <Timeline dates={doc.importantDates} />,
    },
    {
      label: "Money",
      count: doc.moneyDetails?.length || 0,
      content: <MoneyList items={doc.moneyDetails} />,
    },
    {
      label: "Responsibilities",
      count: doc.responsibilities?.length || 0,
      content: doc.responsibilities?.length ? (
        <ul className="space-y-2">
          {doc.responsibilities.map((r, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
              <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" /> {r}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-500">No specific responsibilities were identified.</p>
      ),
    },
    {
      label: "Negotiation Tips",
      count: doc.negotiationTips?.length || 0,
      content: doc.negotiationTips?.length ? (
        <ul className="space-y-2">
          {doc.negotiationTips.map((t, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
              <Handshake className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" /> {t}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-500">No negotiation tips available.</p>
      ),
    },
  ];

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Link to="/history" className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200">
          <ArrowLeft className="h-4 w-4" /> Back to History
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <h1 className="text-2xl font-bold text-white">{doc.title}</h1>
            <p className="mt-1 text-sm text-slate-500">{doc.fileName} · {new Date(doc.createdAt).toLocaleDateString()}</p>
          </div>
          <Button onClick={handleDownload} loading={downloading} icon={Download} variant="secondary">
            Download Report
          </Button>
        </div>

        <div className="mb-8 grid gap-6 lg:grid-cols-3">
          <Card className="flex flex-col items-center justify-center lg:col-span-1">
            <RiskGauge score={doc.riskScore} level={doc.riskLevel} />
          </Card>
          <Card className="lg:col-span-2">
            <div className="mb-2 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-brand-400" />
              <h3 className="font-semibold text-slate-100">Plain English Summary</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">{doc.summary}</p>
            {doc.overallAdvice && (
              <div className="mt-4 rounded-xl border border-brand-500/20 bg-brand-600/5 p-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-400">Overall Advice</p>
                <p className="text-sm text-slate-300">{doc.overallAdvice}</p>
              </div>
            )}
          </Card>
        </div>

        <Card className="mb-8">
          <AnalysisTabs tabs={tabs} />
        </Card>

        <div className="mb-2 flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-brand-400" />
          <h3 className="font-semibold text-slate-100">Document Chat</h3>
        </div>
        <ChatWindow documentId={id} initialHistory={doc.chatHistory} />
      </div>
    </MainLayout>
  );
};

export default Analysis;
