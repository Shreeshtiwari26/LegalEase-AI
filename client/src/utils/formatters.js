export const formatDate = (dateStr) => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const truncate = (text, length = 120) => {
  if (!text) return "";
  return text.length > length ? `${text.slice(0, length)}...` : text;
};

export const riskColor = (level) => {
  const map = {
    Low: { text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/30", ring: "#10b981" },
    Medium: { text: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/30", ring: "#f59e0b" },
    High: { text: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/30", ring: "#f97316" },
    Critical: { text: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/30", ring: "#ef4444" },
  };
  return map[level] || map.Low;
};

export const severityColor = (severity) => {
  const map = {
    low: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    medium: "text-amber-400 bg-amber-500/10 border-amber-500/30",
    high: "text-orange-400 bg-orange-500/10 border-orange-500/30",
    critical: "text-red-400 bg-red-500/10 border-red-500/30",
  };
  return map[severity] || map.low;
};

export const getInitials = (name = "") =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
