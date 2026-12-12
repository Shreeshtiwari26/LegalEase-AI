import React from "react";
import { AlertTriangle, Info } from "lucide-react";
import { severityColor } from "../../utils/formatters.js";

const ClauseCard = ({ clause, dangerous = false }) => (
  <div className={`rounded-xl border p-4 ${severityColor(clause.severity)}`}>
    <div className="mb-2 flex items-start justify-between gap-2">
      <div className="flex items-center gap-2">
        {dangerous ? <AlertTriangle className="h-4 w-4 shrink-0" /> : <Info className="h-4 w-4 shrink-0" />}
        <h4 className="font-semibold text-slate-100">{clause.title}</h4>
      </div>
      <span className="badge shrink-0 border border-current/30 text-[10px] uppercase">{clause.severity}</span>
    </div>
    {clause.text && <p className="mb-2 text-xs italic text-slate-400">"{clause.text}"</p>}
    <p className="text-sm text-slate-300">{clause.explanation}</p>
  </div>
);

export default ClauseCard;
