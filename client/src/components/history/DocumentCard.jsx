import React from "react";
import { Link } from "react-router-dom";
import { FileText, Trash2, Clock, Loader2, AlertCircle } from "lucide-react";
import Card from "../common/Card.jsx";
import { formatDate, riskColor } from "../../utils/formatters.js";

const statusConfig = {
  processing: { icon: Loader2, label: "Analyzing...", className: "text-brand-400 animate-spin" },
  failed: { icon: AlertCircle, label: "Analysis failed", className: "text-red-400" },
};

const DocumentCard = ({ doc, onDelete }) => {
  const colors = riskColor(doc.riskLevel);
  const status = statusConfig[doc.status];

  return (
    <Card hover className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div className="rounded-xl bg-brand-600/15 p-2.5">
          <FileText className="h-5 w-5 text-brand-400" />
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            onDelete(doc._id);
          }}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-red-500/10 hover:text-red-400"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <Link to={`/analysis/${doc._id}`} className="flex-1">
        <h3 className="mb-1 line-clamp-2 font-semibold text-slate-100">{doc.title}</h3>
        <p className="flex items-center gap-1.5 text-xs text-slate-500">
          <Clock className="h-3 w-3" /> {formatDate(doc.createdAt)}
        </p>
      </Link>

      <div className="flex items-center justify-between">
        {status ? (
          <span className={`flex items-center gap-1.5 text-xs ${status.className.split(" ")[0]}`}>
            <status.icon className={`h-3.5 w-3.5 ${status.icon === Loader2 ? "animate-spin" : ""}`} />
            {status.label}
          </span>
        ) : (
          <span className={`badge border ${colors.bg} ${colors.text} ${colors.border}`}>
            {doc.riskLevel} · {doc.riskScore}/100
          </span>
        )}
        <span className="rounded-full bg-surface-border px-2 py-0.5 text-[10px] uppercase text-slate-500">
          {doc.fileType}
        </span>
      </div>
    </Card>
  );
};

export default DocumentCard;
