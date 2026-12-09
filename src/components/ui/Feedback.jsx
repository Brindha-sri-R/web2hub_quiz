import { AnimatePresence, motion } from "framer-motion";
import { Inbox, Loader2, X } from "lucide-react";

export function Modal({ open, onClose, title, children, maxWidth = "max-w-md" }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18 }}
            className={`relative z-10 w-full ${maxWidth} rounded-2xl bg-white p-6 shadow-2xl border border-slate-200`}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="font-display font-bold text-lg text-slate-900">
                {title}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Table({ columns, rows, emptyTitle = "No records found", emptyDescription }) {
  if (!rows || rows.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50/80">
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-500 whitespace-nowrap"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {rows.map((row, rIdx) => (
            <tr
              key={row.id || rIdx}
              className="hover:bg-slate-50/70 transition-colors"
            >
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3.5 text-slate-700">
                  {col.render ? col.render(row, rIdx) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LoadingState({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-slate-500 gap-3">
      <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}

export function EmptyState({
  title = "Nothing here yet",
  description = "Records will appear here once available.",
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60">
      <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mb-3">
        <Inbox className="w-5 h-5" />
      </div>
      <p className="font-display font-bold text-slate-800">{title}</p>
      <p className="text-sm text-slate-500 mt-1 max-w-sm">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
