export function Card({
  children,
  className = "",
  hover = false,
  padding = "p-6",
}) {
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200/80 shadow-xs ${
        hover
          ? "hover:shadow-md hover:border-emerald-200 transition-all duration-200"
          : ""
      } ${padding} ${className}`}
    >
      {children}
    </div>
  );
}

const BADGE_STYLES = {
  Upcoming: "bg-sky-50 text-sky-700 border-sky-200",
  Live: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Completed: "bg-slate-100 text-slate-700 border-slate-200",
  Qualified: "bg-emerald-100 text-emerald-800 border-emerald-300",
  "Not Qualified": "bg-rose-50 text-rose-700 border-rose-200",
  Published: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Draft: "bg-amber-50 text-amber-800 border-amber-200",
  "Individual Only": "bg-emerald-50 text-emerald-800 border-emerald-200",
  "Phase 1 UI": "bg-amber-50 text-amber-800 border-amber-200",
};

export function StatusBadge({ status, className = "" }) {
  const style =
    BADGE_STYLES[status] || "bg-slate-100 text-slate-700 border-slate-200";
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${style} ${className}`}
    >
      {status === "Live" && (
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
      )}
      {status}
    </span>
  );
}
