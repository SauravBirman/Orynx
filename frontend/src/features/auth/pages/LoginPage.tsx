import { useState } from "react";
import { login as loginApi } from "../services/authService";
import Button from "../../../shared/components/Button";
import Input from "../../../shared/components/Input";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Heart, ArrowRight, Shield, Clock, Users } from "lucide-react";
import { useAuth } from "../../../shared/hooks/useAuth";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await loginApi({ email, password });

      // Update auth context (this also saves to localStorage)
      authLogin(res.token);

      // If the URL contains a `next` query param (used after registration),
      // forward the user there (preserve role/email if present). Otherwise
      // navigate to the role-based dashboard as before.
      const search = new URLSearchParams(window.location.search);
      const next = search.get("next");
      const qRole = search.get("role");
      const qEmail = search.get("email");

      if (next) {
        // rebuild any role/email query params if present
        const url = new URL(next, window.location.origin);
        if (qRole) url.searchParams.set("role", qRole);
        if (qEmail) url.searchParams.set("email", qEmail);

        // navigate to the `next` page
        navigate(url.pathname + url.search, { replace: true });
        return;
      }

      // fallback: redirect based on role
      if (res.role === "HOSPITAL_ADMIN") {
        navigate("/hospital/dashboard", { replace: true });
      } else if (res.role === "DOCTOR") {
        navigate("/doctor/dashboard", { replace: true });
      } else if (res.role === "PATIENT") {
        navigate("/patient/dashboard", { replace: true });
      }

    } catch (err: any) {
      console.error("Login error:", err);
      const msg = err?.response?.data || err?.message || "Invalid credentials";
      setError(String(msg));
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: <Shield size={24} />, title: "Secure", desc: "Enterprise-grade security" },
    { icon: <Clock size={24} />, title: "24/7 Access", desc: "Available anytime, anywhere" },
    { icon: <Users size={24} />, title: "Multi-Role", desc: "Doctors, patients & admins" },
  ];

  return (
    <div className="min-h-screen flex bg-dark-950">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-mesh pointer-events-none" />

      {/* LEFT PANEL - Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-3/5 relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-dark-900" />
        
        {/* Animated Circles */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl animate-pulse-slow delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-healthcare-cyan/10 rounded-full blur-3xl" />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center p-12 xl:p-20">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <Heart size={24} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-white">HealthCare</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl xl:text-5xl font-bold text-white mb-6 leading-tight">
            Healthcare Management
            <br />
            <span className="text-accent-400">Made Simple</span>
          </h1>

          <p className="text-lg text-white/70 mb-12 max-w-md">
            A modern, secure platform for hospitals, doctors, and patients.
            Streamline your healthcare operations today.
          </p>

          {/* Feature Cards */}
          <div className="grid gap-4">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm text-white/60">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
        <div className="w-full max-w-md animate-fade-in-up">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Heart size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold text-white">HealthCare</span>
          </div>

          {/* Form Card */}
          <div className="bg-dark-800/50 backdrop-blur-xl rounded-3xl p-8 border border-dark-700/50 shadow-2xl">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">
                Welcome back
              </h2>
              <p className="text-dark-400">
                Sign in to access your dashboard
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                icon={Mail}
                required
              />

              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                icon={Lock}
                required
              />

              {error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
                  <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {error}
                </div>
              )}

              <Button
                type="submit"
                loading={loading}
                fullWidth
                icon={ArrowRight}
                iconPosition="right"
              >
                Sign In
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-dark-700/50 text-center">
              <p className="text-dark-400 text-sm">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
                >
                  Create account
                </Link>
              </p>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-dark-500 text-xs mt-8">
            © 2026 HealthCare Management System. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
