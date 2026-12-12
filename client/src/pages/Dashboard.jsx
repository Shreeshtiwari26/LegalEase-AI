import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Upload, TrendingUp, ShieldAlert, ArrowRight } from "lucide-react";
import MainLayout from "../components/layout/MainLayout.jsx";
import Card from "../components/common/Card.jsx";
import Loader from "../components/common/Loader.jsx";
import EmptyState from "../components/common/EmptyState.jsx";
import DocumentCard from "../components/history/DocumentCard.jsx";
import useAuth from "../hooks/useAuth.js";
import useDocuments from "../hooks/useDocuments.js";
import * as documentService from "../services/documentService.js";

const Dashboard = () => {
  const { user } = useAuth();
  const { documents, loading, fetchDocuments, removeDocument } = useDocuments();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchDocuments({ limit: 6 });
    documentService.getStats().then(({ data }) => setStats(data.stats)).catch(() => {});
  }, [fetchDocuments]);

  const riskTotal = stats
    ? stats.riskBreakdown.High + stats.riskBreakdown.Critical
    : 0;

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">Welcome back, {user?.name?.split(" ")[0]}</h1>
            <p className="mt-1 text-slate-400">Here's an overview of your legal documents.</p>
          </div>
          <Link to="/upload" className="btn-primary">
            <Upload className="h-4 w-4" /> Analyze New Document
          </Link>
        </div>

        <div className="mb-10 grid gap-5 sm:grid-cols-3">
          <Card className="flex items-center gap-4">
            <div className="rounded-xl bg-brand-600/15 p-3">
              <FileText className="h-6 w-6 text-brand-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats?.total ?? "—"}</p>
              <p className="text-sm text-slate-500">Total Documents</p>
            </div>
          </Card>
          <Card className="flex items-center gap-4">
            <div className="rounded-xl bg-red-500/15 p-3">
              <ShieldAlert className="h-6 w-6 text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats ? riskTotal : "—"}</p>
              <p className="text-sm text-slate-500">High / Critical Risk</p>
            </div>
          </Card>
          <Card className="flex items-center gap-4">
            <div className="rounded-xl bg-emerald-500/15 p-3">
              <TrendingUp className="h-6 w-6 text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats?.recentCount ?? "—"}</p>
              <p className="text-sm text-slate-500">Analyzed This Month</p>
            </div>
          </Card>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-100">Recent Documents</h2>
          <Link to="/history" className="flex items-center gap-1 text-sm font-medium text-brand-400 hover:text-brand-300">
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <Loader label="Loading your documents..." />
        ) : documents.length === 0 ? (
          <EmptyState
            title="No documents yet"
            description="Upload your first legal document to get an instant AI-powered breakdown."
            action={
              <Link to="/upload" className="btn-primary mt-2">
                <Upload className="h-4 w-4" /> Upload Document
              </Link>
            }
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc) => (
              <DocumentCard key={doc._id} doc={doc} onDelete={removeDocument} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Dashboard;
