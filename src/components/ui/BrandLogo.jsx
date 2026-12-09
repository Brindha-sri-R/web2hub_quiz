import { WEB2HUB_URL } from "../../data/competitionData";

export default function BrandLogo({
  href,
  onClick,
  subtitle = "Inter-College Quiz",
  dark = false,
}) {
  const content = (
    <span className="inline-flex items-center gap-2.5 group">
      <img
        src="./web2hub-logo.png"
        alt="Web2Hub Technologies Logo"
        className="h-9 w-9 object-contain rounded-lg shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold text-xl tracking-tight ${
            dark ? "text-white" : "text-[#071B49]"
          }`}
        >
          Web2Hub<span className="text-emerald-600">.</span>
        </span>
        {subtitle && (
          <span
            className={`text-[10px] font-semibold tracking-wide uppercase mt-0.5 ${
              dark ? "text-emerald-400" : "text-emerald-700"
            }`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="text-left cursor-pointer focus:outline-none"
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href={href || WEB2HUB_URL}
      target={href ? undefined : "_blank"}
      rel={href ? undefined : "noopener noreferrer"}
      className="focus:outline-none"
    >
      {content}
    </a>
  );
}
