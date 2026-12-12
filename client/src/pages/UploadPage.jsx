import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FileUp, ClipboardPaste, ArrowRight } from "lucide-react";
import MainLayout from "../components/layout/MainLayout.jsx";
import Card from "../components/common/Card.jsx";
import Button from "../components/common/Button.jsx";
import Dropzone from "../components/upload/Dropzone.jsx";
import UploadProgress from "../components/upload/UploadProgress.jsx";
import * as documentService from "../services/documentService.js";

const UploadPage = () => {
  const [mode, setMode] = useState("paste");
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [pastedText, setPastedText] = useState("");
  const [progress, setProgress] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      let data;
      if (mode === "file") {
        if (!file) {
          toast.error("Please select a file first");
          setSubmitting(false);
          return;
        }
        const res = await documentService.uploadDocument(file, title, setProgress);
        data = res.data;
      } else {
        if (pastedText.trim().length < 20) {
          toast.error("Please paste at least a few sentences");
          setSubmitting(false);
          return;
        }
        const res = await documentService.pasteText(title, pastedText);
        data = res.data;
      }
      toast.success("Document submitted for analysis!");
      navigate(`/analysis/${data.document._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed");
    } finally {
      setSubmitting(false);
      setProgress(0);
    }
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-white">Analyze a Document</h1>
          <p className="mt-1 text-slate-400">Upload a file or paste text to get an instant AI breakdown.</p>
        </div>

        <Card>
          <div className="mb-6 flex gap-2 rounded-xl bg-surface-border/40 p-1">
            <button
              onClick={() => setMode("file")}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition-all ${
                mode === "file" ? "bg-brand-600 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <FileUp className="h-4 w-4" /> Upload File
            </button>
            <button
              onClick={() => setMode("paste")}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition-all ${
                mode === "paste" ? "bg-brand-600 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <ClipboardPaste className="h-4 w-4" /> Paste Text
            </button>
          </div>

          <div className="mb-5">
            <label className="mb-1.5 block text-sm font-medium text-slate-300">Document Title (optional)</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Apartment Lease Agreement"
              className="input-field"
            />
          </div>

          {mode === "file" ? (
            <Dropzone file={file} onFileSelect={setFile} onClear={() => setFile(null)} />
          ) : (
            <textarea
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              rows={10}
              placeholder="Paste your contract, lease, or agreement text here..."
              className="input-field resize-none"
            />
          )}

          {submitting && mode === "file" && progress > 0 && (
            <div className="mt-4">
              <UploadProgress progress={progress} />
            </div>
          )}

          <Button onClick={handleSubmit} loading={submitting} className="mt-6 w-full" icon={ArrowRight}>
            Analyze Document
          </Button>
          <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
            For information only, not legal advice. Consult a qualified lawyer before making legal decisions.
          </p>
        </Card>
      </div>
    </MainLayout>
  );
};

export default UploadPage;
