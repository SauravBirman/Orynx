import { useState } from "react";
import { register } from "../services/authService";
import Button from "../../../shared/components/Button";
import Input from "../../../shared/components/Input";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, Heart, UserPlus, Building2, Stethoscope, User } from "lucide-react";

type RoleType = "PATIENT" | "DOCTOR" | "HOSPITAL_ADMIN";

const RegisterPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<RoleType>("PATIENT");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
  await register({ email, password, role });
  // After registering, redirect to login but include a `next` param so
  // after first successful login the user is forwarded to complete details
  const next = encodeURIComponent("/complete-details");
  navigate(`/login?next=${next}&role=${role}&email=${encodeURIComponent(email)}`);
    } catch (err: any) {
      setError(err?.response?.data || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    {
      value: "PATIENT" as RoleType,
      label: "Patient",
      icon: <User size={20} />,
      desc: "Book appointments & view records",
      color: "from-violet-500 to-purple-600",
    },
    {
      value: "DOCTOR" as RoleType,
      label: "Doctor",
      icon: <Stethoscope size={20} />,
      desc: "Manage patients & appointments",
      color: "from-emerald-500 to-teal-600",
    },
    {
      value: "HOSPITAL_ADMIN" as RoleType,
      label: "Hospital Admin",
      icon: <Building2 size={20} />,
      desc: "Full hospital management",
      color: "from-cyan-500 to-blue-600",
    },
  ];

  return (
    <div className="min-h-screen flex bg-dark-950">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-mesh pointer-events-none" />

      {/* LEFT PANEL - Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-3/5 relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent-600 via-accent-700 to-dark-900" />
        
        {/* Animated Circles */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent-400/20 rounded-full blur-3xl animate-pulse-slow delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-healthcare-teal/10 rounded-full blur-3xl" />
        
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
            Join Our
            <br />
            <span className="text-primary-300">Healthcare Platform</span>
          </h1>

          <p className="text-lg text-white/70 mb-12 max-w-md">
            Create an account to access powerful healthcare management tools.
            Whether you're a patient, doctor, or administrator.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            {[
              { value: "10K+", label: "Patients" },
              { value: "500+", label: "Doctors" },
              { value: "50+", label: "Hospitals" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL - Register Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative overflow-y-auto">
        <div className="w-full max-w-md animate-fade-in-up py-8">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500 to-primary-500 flex items-center justify-center">
              <Heart size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold text-white">HealthCare</span>
          </div>

          {/* Form Card */}
          <div className="bg-dark-800/50 backdrop-blur-xl rounded-3xl p-8 border border-dark-700/50 shadow-2xl">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">
                Create Account
              </h2>
              <p className="text-dark-400">
                Fill in your details to get started
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-5">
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
                placeholder="Create a password"
                icon={Lock}
                required
              />

              {/* Role Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-dark-300">
                  Select Your Role
                </label>
                <div className="grid gap-3">
                  {roles.map((r) => (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => setRole(r.value)}
                      className={`
                        flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left
                        ${
                          role === r.value
                            ? "border-primary-500 bg-primary-500/10"
                            : "border-dark-700 bg-dark-800/30 hover:border-dark-600"
                        }
                      `}
                    >
                      <div
                        className={`
                          w-10 h-10 rounded-lg flex items-center justify-center
                          ${role === r.value ? `bg-gradient-to-br ${r.color} text-white` : "bg-dark-700 text-dark-400"}
                        `}
                      >
                        {r.icon}
                      </div>
                      <div className="flex-1">
                        <div className={`font-medium ${role === r.value ? "text-white" : "text-dark-300"}`}>
                          {r.label}
                        </div>
                        <div className="text-xs text-dark-500">{r.desc}</div>
                      </div>
                      {role === r.value && (
                        <div className="w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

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
                icon={UserPlus}
                iconPosition="left"
              >
                Create Account
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-dark-700/50 text-center">
              <p className="text-dark-400 text-sm">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
                >
                  Sign in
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

export default RegisterPage;
