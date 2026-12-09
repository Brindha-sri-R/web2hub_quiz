export default function DashboardSidebar({
  title,
  subtitle,
  items,
  activeKey,
  onSelect,
  footer,
}) {
  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs lg:sticky lg:top-24">
        <div className="px-3 pb-3 mb-3 border-b border-slate-100">
          <p className="font-display font-bold text-sm text-slate-900">
            {title}
          </p>
          {subtitle && (
            <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
          )}
        </div>

        <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
          {items.map((item) => {
            const Icon = item.icon;
            const active = activeKey === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelect(item.key)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {Icon && <Icon className="w-4 h-4 shrink-0" />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {footer && (
          <div className="mt-4 pt-4 border-t border-slate-100">{footer}</div>
        )}
      </div>
    </aside>
  );
}
