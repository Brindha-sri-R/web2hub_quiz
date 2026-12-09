import { useState } from "react";
import { LogOut, Menu, X } from "lucide-react";
import BrandLogo from "../ui/BrandLogo";
import Button from "../ui/Button";

const NAV_LINKS = [
  { route: "landing", label: "Home" },
  { route: "competition", label: "Competition" },
  { route: "leaderboard", label: "Leaderboard" },
  { route: "dashboard", label: "Student Portal" },
  { route: "admin", label: "Admin" },
];

export default function Navbar({ currentRoute, user, onNavigate, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (route) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <BrandLogo onClick={() => go("landing")} />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = currentRoute === link.route;
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => go(link.route)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop Auth CTAs */}
        <div className="hidden md:flex items-center gap-2.5">
          {user ? (
            <>
              <span className="text-xs font-semibold text-slate-600 px-2">
                {user.fullName}
              </span>
              <Button variant="secondary" size="sm" onClick={onLogout}>
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => go("login")}>
                Login
              </Button>
              <Button variant="primary" size="sm" onClick={() => go("register")}>
                Register Now
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => {
            const active = currentRoute === link.route;
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => go(link.route)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
                  active
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2">
            {user ? (
              <Button
                variant="secondary"
                size="sm"
                className="col-span-2"
                onClick={() => {
                  setMobileOpen(false);
                  onLogout();
                }}
              >
                Logout ({user.fullName})
              </Button>
            ) : (
              <>
                <Button variant="secondary" size="sm" onClick={() => go("login")}>
                  Login
                </Button>
                <Button variant="primary" size="sm" onClick={() => go("register")}>
                  Register
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
