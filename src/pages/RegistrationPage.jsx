import { useState } from "react";
import { AlertCircle } from "lucide-react";
import { apiRequest } from "../lib/api";
import Button from "../components/ui/Button";
import { Card, StatusBadge } from "../components/ui/Card";
import { Input, Select } from "../components/ui/FormControls";

const YEAR_OPTIONS = [
  { value: "", label: "Select year of study" },
  { value: "1st Year", label: "1st Year" },
  { value: "2nd Year", label: "2nd Year" },
  { value: "3rd Year", label: "3rd Year" },
  { value: "4th Year", label: "4th Year" },
  { value: "Postgraduate", label: "Postgraduate (PG)" },
];

export default function RegistrationPage({
  onNavigate,
  onAuthSuccess,
  registrationStats,
}) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    department: "",
    year: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    if (apiError) setApiError("");
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(form.phone.trim())) {
      next.phone = "Enter a valid 10–15 digit phone number.";
    }
    if (!form.college.trim()) {
      next.college = "College name is required.";
    }
    if (!form.department.trim()) {
      next.department = "Department is required.";
    }
    if (!form.year) {
      next.year = "Please select your year of study.";
    }
    if (form.password.length < 8) {
      next.password = "Password must be at least 8 characters.";
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = "Passwords do not match.";
    }
    if (!form.acceptedTerms) {
      next.acceptedTerms =
        "You must accept the individual participation terms & conditions.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setApiError("");
    try {
      const data = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          college: form.college,
          department: form.department,
          year: form.year,
          password: form.password,
        }),
      });
      onAuthSuccess(data);
    } catch (err) {
      setApiError(err.message || "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-slate-50 py-12 sm:py-16 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <StatusBadge status="Individual Only" />
          <h1 className="font-display font-extrabold text-3xl text-slate-950 tracking-tight">
            Student Registration
          </h1>
          <p className="text-sm text-slate-600">
            Register individually for Round 1 (50 Python &amp; Java MCQs) on{" "}
            <strong>Sunday, 3 January 2027</strong>.
          </p>
          {registrationStats && (
            <p className="text-xs font-semibold text-emerald-700">
              {registrationStats.registrationOpen
                ? `${registrationStats.seatsRemaining} of ${registrationStats.maxParticipants} seats remaining`
                : `Registration Closed (${registrationStats.registeredCount}/${registrationStats.maxParticipants} seats filled)`}
            </p>
          )}
        </div>

        {apiError && (
          <div className="flex items-start gap-2.5 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-800">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
            <span>{apiError}</span>
          </div>
        )}

        <Card padding="p-6 sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                id="reg-name"
                label="Full Name"
                placeholder="e.g., Priya Sharma"
                value={form.fullName}
                onChange={(e) => update("fullName", e.target.value)}
                error={errors.fullName}
              />
              <Input
                id="reg-email"
                type="email"
                label="Email Address"
                placeholder="you@college.edu"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                error={errors.email}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                id="reg-phone"
                type="tel"
                label="Phone Number"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                error={errors.phone}
              />
              <Input
                id="reg-college"
                label="College Name"
                placeholder="Full name of your institution"
                value={form.college}
                onChange={(e) => update("college", e.target.value)}
                error={errors.college}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                id="reg-dept"
                label="Department"
                placeholder="e.g., Computer Science"
                value={form.department}
                onChange={(e) => update("department", e.target.value)}
                error={errors.department}
              />
              <Select
                id="reg-year"
                label="Year of Study"
                options={YEAR_OPTIONS}
                value={form.year}
                onChange={(e) => update("year", e.target.value)}
                error={errors.year}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                id="reg-pass"
                type="password"
                label="Password"
                placeholder="Minimum 8 characters"
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                error={errors.password}
              />
              <Input
                id="reg-confirm"
                type="password"
                label="Confirm Password"
                placeholder="Re-enter password"
                value={form.confirmPassword}
                onChange={(e) => update("confirmPassword", e.target.value)}
                error={errors.confirmPassword}
              />
            </div>

            <div className="space-y-1.5">
              <label className="flex items-start gap-2.5 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.acceptedTerms}
                  onChange={(e) => update("acceptedTerms", e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span>
                  I confirm that I am a current college student participating{" "}
                  <strong>individually</strong> and accept the competition rules
                  and terms.
                </span>
              </label>
              {errors.acceptedTerms && (
                <p className="text-xs font-medium text-rose-600">
                  {errors.acceptedTerms}
                </p>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={
                submitting ||
                (registrationStats && !registrationStats.registrationOpen)
              }
            >
              {registrationStats && !registrationStats.registrationOpen
                ? "Registration Full (150/150)"
                : submitting
                ? "Creating Account..."
                : "Create Individual Account"}
            </Button>

            <p className="text-center text-sm text-slate-600">
              Already registered?{" "}
              <button
                type="button"
                onClick={() => onNavigate("login")}
                className="font-semibold text-emerald-700 hover:underline cursor-pointer"
              >
                Login here
              </button>
            </p>
          </form>
        </Card>
      </div>
    </main>
  );
}
