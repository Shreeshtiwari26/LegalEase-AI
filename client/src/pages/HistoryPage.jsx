import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Upload, ChevronLeft, ChevronRight } from "lucide-react";
import MainLayout from "../components/layout/MainLayout.jsx";
import Loader from "../components/common/Loader.jsx";
import EmptyState from "../components/common/EmptyState.jsx";
import DocumentCard from "../components/history/DocumentCard.jsx";
import SearchBar from "../components/history/SearchBar.jsx";
import useDocuments from "../hooks/useDocuments.js";

const HistoryPage = () => {
  const { documents, pagination, loading, fetchDocuments, removeDocument } = useDocuments();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const load = useCallback(() => {
    fetchDocuments({ search, page, limit: 9 });
  }, [fetchDocuments, search, page]);

  useEffect(() => {
    const timeout = setTimeout(load, 300);
    return () => clearTimeout(timeout);
  }, [load]);

  useEffect(() => setPage(1), [search]);

  return (
    <MainLayout>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">Document History</h1>
            <p className="mt-1 text-slate-400">All your analyzed documents in one place.</p>
          </div>
          <Link to="/upload" className="btn-primary">
            <Upload className="h-4 w-4" /> New Document
          </Link>
        </div>

        <div className="mb-6 max-w-md">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        {loading ? (
          <Loader label="Loading documents..." />
        ) : documents.length === 0 ? (
          <EmptyState
            title={search ? "No matching documents" : "No documents yet"}
            description={search ? "Try a different search term." : "Upload your first document to get started."}
          />
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {documents.map((doc) => (
                <DocumentCard key={doc._id} doc={doc} onDelete={removeDocument} />
              ))}
            </div>

            {pagination.pages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-3">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="btn-secondary px-3 py-2 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-sm text-slate-400">Page {pagination.page} of {pagination.pages}</span>
                <button
                  onClick={() => setPage((p) => Math.min(pagination.pages, p + 1))}
                  disabled={page === pagination.pages}
                  className="btn-secondary px-3 py-2 disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </MainLayout>
  );
};

export default HistoryPage;
