import React from "react";
import { Calendar } from "lucide-react";

const Timeline = ({ dates = [] }) => {
  if (!dates.length) return <p className="text-sm text-slate-500">No important dates were found in this document.</p>;

  return (
    <div className="relative space-y-6 border-l-2 border-surface-border pl-6">
      {dates.map((d, i) => (
        <div key={i} className="relative">
          <div className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full bg-brand-600/20 ring-4 ring-surface">
            <Calendar className="h-3 w-3 text-brand-400" />
          </div>
          <p className="text-sm font-semibold text-slate-100">{d.label}</p>
          <p className="text-xs font-medium text-brand-400">{d.date}</p>
          <p className="mt-1 text-sm text-slate-400">{d.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
