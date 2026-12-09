import { useState } from "react";
import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { apiRequest } from "../lib/api";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Modal } from "../components/ui/Feedback";
import { Input } from "../components/ui/FormControls";

export default function LoginPage({ onNavigate, onAuthSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid registered email address.";
    }
    if (!password) {
      next.password = "Password is required.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    setApiError("");
    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      onAuthSuccess(data);
    } catch (err) {
      setApiError(err.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-slate-50 py-14 sm:py-20 px-4">
      <div className="max-w-md mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="font-display font-extrabold text-3xl text-slate-950 tracking-tight">
            Participant Login
          </h1>
          <p className="text-sm text-slate-600">
            Sign in to access your Student Dashboard, Round 1 &amp; Round 2
            status, and certificates.
          </p>
        </div>

        {apiError && (
          <div className="flex items-start gap-2.5 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-800">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
            <span>{apiError}</span>
          </div>
        )}

        <Card padding="p-6 sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <Input
              id="login-email"
              type="email"
              label="Email Address"
              placeholder="you@college.edu"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((p) => ({ ...p, email: "" }));
                if (apiError) setApiError("");
              }}
              error={errors.email}
            />

            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((p) => ({ ...p, password: "" }));
                if (apiError) setApiError("");
              }}
              error={errors.password}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              }
            />

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => {
                  setForgotSent(false);
                  setForgotOpen(true);
                }}
                className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In to Portal"}
            </Button>

            <p className="text-center text-sm text-slate-600">
              New to the competition?{" "}
              <button
                type="button"
                onClick={() => onNavigate("register")}
                className="font-semibold text-emerald-700 hover:underline cursor-pointer"
              >
                Register individually
              </button>
            </p>
          </form>
        </Card>
      </div>

      {/* Forgot Password Modal */}
      <Modal
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Password"
      >
        {forgotSent ? (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              If an account exists for <strong>{forgotEmail}</strong>, please
              contact the Web2Hub coordinator at{" "}
              <strong>web2hub.official@gmail.com</strong> for a password reset.
            </p>
            <Button
              variant="primary"
              className="w-full"
              onClick={() => setForgotOpen(false)}
            >
              Back to Login
            </Button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setForgotSent(true);
            }}
            className="space-y-4"
          >
            <Input
              id="forgot-email"
              type="email"
              label="Registered Email"
              placeholder="you@college.edu"
              required
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
            />
            <Button type="submit" variant="primary" className="w-full">
              Request Reset
            </Button>
          </form>
        )}
      </Modal>
    </main>
  );
}
