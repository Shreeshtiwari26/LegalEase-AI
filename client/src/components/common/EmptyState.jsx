import React from "react";
import { FileQuestion } from "lucide-react";

const EmptyState = ({ icon: Icon = FileQuestion, title, description, action }) => (
  <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-surface-border py-16 text-center">
    <div className="rounded-2xl bg-surface-card p-4">
      <Icon className="h-8 w-8 text-slate-500" />
    </div>
    <h3 className="text-lg font-semibold text-slate-200">{title}</h3>
    {description && <p className="max-w-sm text-sm text-slate-500">{description}</p>}
    {action}
  </div>
);

export default EmptyState;
