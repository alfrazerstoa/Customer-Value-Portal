import { useState } from "react";
import { Loader2, Lock, Eye, EyeOff } from "lucide-react";

export default function PasswordGate({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError("Please enter the access password");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.success && data.token) {
        localStorage.setItem("portal_auth", data.token);
        onAuthenticated();
      } else {
        setError("Incorrect password. Please try again.");
        setPassword("");
      }
    } catch {
      setError("Unable to verify. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-100/60 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100/40 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-violet-950 via-purple-900 to-violet-800 px-6 py-8 text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
              <Lock className="w-7 h-7 text-white" aria-hidden="true" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight mb-1">Customer Value Portal</h1>
            <p className="text-xs text-white/80">Enter your access password to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Hidden username for password manager compatibility */}
            <input type="text" name="username" autoComplete="username" className="hidden" aria-hidden="true" readOnly defaultValue="portal-user" tabIndex={-1} />
            <div>
              <label htmlFor="portal-password" className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                Access Password
              </label>
              <div className="relative">
                <input
                  id="portal-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); }}
                  placeholder="Enter password"
                  autoFocus
                  autoComplete="current-password"
                  className="w-full px-4 py-3 pr-10 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-400/50 transition-all"
                  data-testid="input-portal-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-gray-700 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  data-testid="button-toggle-password"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
                </button>
              </div>
              {error && (
                <p role="alert" className="mt-2 text-xs text-red-600 font-medium" data-testid="text-password-error">{error}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-pink-600 hover:bg-pink-700 disabled:opacity-50 text-white font-semibold rounded-lg transition-all shadow-md text-sm flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2"
              data-testid="button-portal-login"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Verifying...</span>
                </>
              ) : (
                "Access Portal"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-[11px] text-gray-500 mt-5">
          Contact your Customer Success Manager if you need access credentials.
        </p>
      </div>
    </div>
  );
}
