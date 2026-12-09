const VARIANTS = {
  primary:
    "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm shadow-emerald-600/15 border border-transparent",
  dark: "bg-slate-900 text-white hover:bg-slate-800 shadow-sm border border-transparent",
  secondary:
    "bg-white text-slate-800 hover:bg-slate-50 border border-slate-200 shadow-xs",
  ghost:
    "bg-transparent text-slate-700 hover:bg-slate-100 border border-transparent",
  danger:
    "bg-rose-600 text-white hover:bg-rose-700 shadow-sm border border-transparent",
};

const SIZES = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-sm sm:text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 cursor-pointer active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
