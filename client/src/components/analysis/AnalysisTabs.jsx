import React, { useState } from "react";

const AnalysisTabs = ({ tabs }) => {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2 border-b border-surface-border pb-3">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActive(i)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              active === i
                ? "bg-brand-600/15 text-brand-400"
                : "text-slate-400 hover:bg-surface-card hover:text-slate-200"
            }`}
          >
            {tab.label}
            {typeof tab.count === "number" && (
              <span className="ml-1.5 text-xs text-slate-500">({tab.count})</span>
            )}
          </button>
        ))}
      </div>
      <div className="animate-fade-in">{tabs[active]?.content}</div>
    </div>
  );
};

export default AnalysisTabs;
