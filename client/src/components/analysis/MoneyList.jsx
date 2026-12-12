import React from "react";
import { DollarSign } from "lucide-react";

const MoneyList = ({ items = [] }) => {
  if (!items.length) return <p className="text-sm text-slate-500">No monetary figures were found in this document.</p>;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((m, i) => (
        <div key={i} className="flex items-start gap-3 rounded-xl border border-surface-border bg-surface-card/50 p-4">
          <div className="rounded-lg bg-emerald-500/10 p-2">
            <DollarSign className="h-4 w-4 text-emerald-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-100">{m.label}</p>
            <p className="text-sm font-bold text-emerald-400">{m.amount}</p>
            <p className="mt-1 text-xs text-slate-500">{m.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MoneyList;
