
import { useState, type FormEvent } from "react";
import { apiRequest } from "../api/client";

interface LoginPageProps {
  onLogin: (token: string) => void;
}

type LoginResponse = {
  status: string;
  data: {
    token: string;
  };
};

function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"error" | "info">("error");

  const showMessage = (
    text: string,
    type: "error" | "info" = "error"
  ) => {
    setMessage(text);
    setMessageType(type);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isRegistering && name.trim().length < 2) {
      showMessage("Please enter your name (at least 2 characters).");
      return;
    }

    if (!email.trim() || !password.trim()) {
      showMessage("Please enter both your email and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showMessage("Please enter a valid email address.");
      return;
    }

    if (isRegistering && (password.length < 8 || password.length > 72)) {
      showMessage("Password must be between 8 and 72 characters.");
      return;
    }

    try {
      const result = await apiRequest<LoginResponse>(
        isRegistering ? "/auth/register" : "/auth/login",
        {
          method: "POST",
          body: isRegistering
            ? { name: name.trim(), email, password }
            : { email, password },
        }
      );

      onLogin(result.data.token);
    } catch (error) {
      showMessage(
        error instanceof Error
          ? error.message
          : isRegistering
            ? "Unable to create your account."
            : "Unable to sign in."
      );
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-white overflow-x-hidden font-sans">

      {/* LEFT PANEL - Desktop */}
      <section className="hidden lg:flex lg:w-1/2 min-h-screen bg-[#172B4D] text-white flex-col justify-between p-10 xl:p-14 2xl:p-16 relative overflow-hidden">

        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute -bottom-40 -left-32 w-96 h-96 rounded-full bg-[#0F766E]/20" />

        <div className="relative z-10">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#0F766E] flex items-center justify-center">
                <img
                src="/src/assets/gemini-svg.svg"
                alt="Resilio Logo"
                className="w-11 h-11 object-contain"
                />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight">Resilio</h1>
              <p className="text-xs text-slate-300 tracking-wide">
                CAREER & FINANCIAL RESILIENCE
              </p>
            </div>
          </div>

          {/* Main Message */}
          <div className="mt-16 xl:mt-24 max-w-xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#5EEAD4] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#5EEAD4]" />
              Your future, more resilient
            </span>

            <h2 className="text-4xl xl:text-5xl 2xl:text-[54px] leading-tight font-bold tracking-tight">
              Navigate career shifts with financial clarity.
            </h2>

            <p className="mt-6 text-base xl:text-lg text-slate-300 leading-relaxed max-w-lg">
              Understand your career risks, measure your financial runway,
              and discover opportunities to build a more resilient future.
            </p>
          </div>

          {/* Executive Snapshot */}
          <div className="mt-12 bg-white rounded-2xl p-6 xl:p-7 text-[#172B4D] shadow-xl max-w-lg">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                  Executive Snapshot
                </p>
                <h3 className="text-lg font-bold mt-1">Your Resilience Overview</h3>
              </div>

              <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-3 py-2 rounded-full">
                ● On Track
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-50 rounded-xl p-3">
                <p className="text-xs text-slate-500">Resilience</p>
                <p className="text-2xl font-bold mt-2">76<span className="text-sm text-slate-400">/100</span></p>
                <div className="h-1.5 bg-slate-200 rounded-full mt-3 overflow-hidden">
                  <div className="h-full w-[76%] bg-[#0F766E] rounded-full" />
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-3">
                <p className="text-xs text-slate-500">Runway</p>
                <p className="text-2xl font-bold mt-2">8.4<span className="text-sm text-slate-400"> mo</span></p>
                <p className="text-xs text-emerald-600 mt-3">Financial buffer</p>
              </div>

              <div className="bg-slate-50 rounded-xl p-3">
                <p className="text-xs text-slate-500">Role Match</p>
                <p className="text-2xl font-bold mt-2">85<span className="text-sm text-slate-400">%</span></p>
                <p className="text-xs text-emerald-600 mt-3">Strong alignment</p>
              </div>
            </div>
          </div>
        </div>

        {/* Left Footer */}
        <div className="relative z-10 flex flex-wrap gap-6 text-xs text-slate-300 mt-10">
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Private, encrypted workspace
          </span>

          <span>IDR Native Planning</span>
        </div>
      </section>

      {/* RIGHT PANEL */}
      <section className="w-full lg:w-1/2 min-h-screen flex flex-col bg-white">

        {/* Top Navigation */}
        <header className="flex items-center justify-between px-5 sm:px-8 lg:px-10 py-5 border-b border-slate-100">

          {/* Mobile Brand */}
          <div className="flex lg:hidden items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-[#0F766E] flex items-center justify-center">
                <img
                src="/src/assets/gemini-svg.svg"
                alt="Resilio Logo"
                className="w-11 h-11 object-contain"
                />
            </div>
            <span className="text-xl font-bold text-[#172B4D]">Resilio</span>
          </div>

          <div className="hidden lg:block" />

          <button
            type="button"
            onClick={() => showMessage("Demo login is not connected. Please sign in with an account.", "info")}
            className="text-xs sm:text-sm font-semibold text-[#0F766E] hover:text-[#00504A] transition cursor-pointer"
          >
            Preview Demo Workspace →
          </button>
        </header>

        {/* Login Form Area */}
        <div className="flex-1 flex items-center justify-center px-5 sm:px-8 py-10 sm:py-14">

          <div className="w-full max-w-[420px]">

            <div className="mb-8">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0F766E] mb-3">
                {isRegistering ? "Create Your Account" : "Welcome Back"}
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#172B4D] tracking-tight">
                {isRegistering ? "Create your account" : "Sign in to your account"}
              </h2>

              <p className="text-sm sm:text-base text-slate-500 mt-3 leading-relaxed">
                Access your personalized career and financial resilience dashboard.
              </p>
            </div>

            {/* Feedback */}
            {message && (
              <div
                className={`mb-5 p-3 rounded-lg text-sm ${
                  messageType === "error"
                    ? "bg-red-50 text-red-700 border border-red-100"
                    : "bg-blue-50 text-blue-700 border border-blue-100"
                }`}
              >
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              {isRegistering && (
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[#172B4D] mb-2">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-12 px-4 rounded-lg border border-slate-200 bg-white text-sm text-[#172B4D] outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
                  />
                </div>
              )}
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#172B4D] mb-2">
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full h-12 px-4 rounded-lg border border-slate-200 bg-white text-sm text-[#172B4D] outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="password" className="text-sm font-semibold text-[#172B4D]">
                    Password
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      showMessage(
                        "Password recovery is not available in this prototype.",
                        "info"
                      )
                    }
                    className="text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full h-12 px-4 pr-12 rounded-lg border border-slate-200 bg-white text-sm text-[#172B4D] outline-none transition focus:border-[#0F766E] focus:ring-2 focus:ring-[#0F766E]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                        <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 9 4 10 7-0.4 1.2-1.3 2.4-2.5 3.4M6.2 6.2C3.8 7.6 2.5 9.4 2 12c1 3 5 7 10 7 1.2 0 2.3-.2 3.3-.6" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center">
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 accent-[#0F766E] cursor-pointer"
                />

                <label htmlFor="remember" className="ml-2 text-sm text-slate-600 cursor-pointer">
                  Keep me signed in
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full h-12 rounded-lg bg-[#0F766E] hover:bg-[#00504A] text-white text-sm font-semibold transition shadow-sm cursor-pointer"
              >
                {isRegistering ? "Create Account →" : "Sign In to Dashboard →"}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-7">
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-xs text-slate-400 whitespace-nowrap">
                Or continue with
              </span>
              <div className="flex-1 h-px bg-slate-200" />
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  showMessage("Google sign-in is not connected in this prototype.", "info")
                }
                className="h-11 border border-slate-200 rounded-lg flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              >
                <span className="font-bold text-base">G</span>
                Google
              </button>

              <button
                type="button"
                onClick={() =>
                  showMessage("LinkedIn sign-in is not connected in this prototype.", "info")
                }
                className="h-11 border border-slate-200 rounded-lg flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              >
                <span className="font-bold text-base text-[#0A66C2]">in</span>
                LinkedIn
              </button>
            </div>

            {/* Account mode toggle */}
            <p className="text-center text-sm text-slate-500 mt-8">
              {isRegistering ? "Already have an account? " : "Don't have an account? "}
              <button
                type="button"
                onClick={() => {
                  setIsRegistering((current) => !current);
                  setMessage("");
                }}
                className="font-semibold text-[#0F766E] hover:underline cursor-pointer"
              >
                {isRegistering ? "Sign in" : "Create account"}
              </button>
            </p>

          </div>
        </div>

        {/* Footer */}
        <footer className="px-5 sm:px-8 lg:px-10 py-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            © 2026 Resilio. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <button type="button" className="hover:text-slate-600 cursor-pointer">
              Privacy Policy
            </button>
            <button type="button" className="hover:text-slate-600 cursor-pointer">
              Terms of Service
            </button>
          </div>
        </footer>

      </section>
    </div>
  );
}

export default LoginPage;
