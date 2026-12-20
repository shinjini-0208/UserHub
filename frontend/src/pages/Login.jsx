

import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

import api from '../services/api';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { checkAuth } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [success, setSuccess] = useState(
    location.state?.message || ''
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setError('');
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  setError('');
  setSuccess('');

  try {
    setLoading(true);

    const response = await api.post('/auth/login', {
      email: formData.email.trim(),
      password: formData.password
    });

    // Fetch authenticated user details and update AuthContext
    await checkAuth();

    // Navigate to dashboard
    navigate('/dashboard', { replace: true });

  } catch (err) {
    const message = err.response?.data?.message;

    if (
      err.response?.status === 403 &&
      err.response?.data?.code === 'EMAIL_NOT_VERIFIED'
    ) {
      setError('Please verify your email before logging in.');
    } else {
      setError(
        message || 'Unable to log in. Please try again.'
      );
    }

  } finally {
    setLoading(false);
  }
};

  const inputClass =
    "w-full bg-[#11152A] border border-slate-700/70 rounded-xl py-3.5 pl-12 pr-12 text-white placeholder:text-slate-500 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all";

  return (
    <div className="min-h-screen bg-[#090B16] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-6xl bg-[#111426] border border-white/10 rounded-3xl shadow-2xl shadow-black/40 overflow-hidden grid md:grid-cols-2">

        {/* Left section */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-[#17143D] via-[#241B58] to-[#11152A] p-12 text-white relative overflow-hidden">

          <div className="absolute w-80 h-80 bg-violet-500/20 rounded-full blur-3xl -top-20 -right-20" />

          <div className="relative z-10">
            <h1 className="text-3xl font-bold tracking-tight">
              User<span className="text-violet-400">Hub.</span>
            </h1>

            <p className="mt-3 text-slate-300">
              Your secure space to manage everything.
            </p>
          </div>

          <div className="relative z-10 space-y-7">

            <div className="w-16 h-16 rounded-2xl bg-violet-500/20 border border-violet-400/30 flex items-center justify-center">
              <ShieldCheck size={34} className="text-violet-300" />
            </div>

            <div>
              <h2 className="text-4xl font-bold leading-tight">
                Welcome back.
                <br />
                <span className="text-violet-300">
                  Your space awaits.
                </span>
              </h2>

              <p className="text-slate-300 mt-5 text-lg leading-relaxed">
                Sign in to access your personalised workspace
                and continue where you left off.
              </p>
            </div>

            <div className="flex items-center gap-3 text-sm text-violet-200">
              <Sparkles size={18} />
              Secure. Simple. Seamless.
            </div>

          </div>

          <p className="relative z-10 text-sm text-slate-400">
            © 2026 UserHub. All rights reserved.
          </p>

        </div>

        {/* Right section */}
        <div className="p-7 sm:p-12 flex items-center">

          <div className="max-w-md w-full mx-auto">

            {/* Heading */}
            <div className="mb-9">

              <p className="text-sm font-semibold tracking-widest text-violet-400">
                WELCOME BACK
              </p>

              <h2 className="text-3xl font-bold text-white mt-3">
                Sign in to UserHub
              </h2>

              <p className="text-slate-400 mt-2">
                Enter your credentials to access your account.
              </p>

            </div>

            {/* Success message */}
            {success && (
              <div className="bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl px-4 py-3 text-sm mb-6">
                {success}
              </div>
            )}

            {/* Error message */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl px-4 py-3 text-sm mb-6">
                {error}
                {error.includes('verify your email') && (
                  <Link
                    to="/verify-email"
                    className="block mt-2 underline font-semibold"
                  >
                    Verify your email
                  </Link>
                )}
              </div>
            )}

            {/* Login form */}
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Email */}
              <div>

                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Email Address
                </label>

                <div className="relative">

                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    className={inputClass}
                  />

                </div>
              </div>

              {/* Password */}
              <div>

                <div className="flex items-center justify-between mb-2">

                  <label className="block text-sm font-medium text-slate-300">
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-sm text-violet-400 hover:text-violet-300 font-medium"
                  >
                    Forgot password?
                  </Link>

                </div>

                <div className="relative">

                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    autoComplete="current-password"
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-400"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword
                      ? <EyeOff size={19} />
                      : <Eye size={19} />
                    }
                  </button>

                </div>
              </div>

              {/* Login button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-violet-900/30 transition-all duration-300 hover:-translate-y-0.5"
              >

                {loading ? 'Signing in...' : 'Sign In'}

                {!loading && <ArrowRight size={19} />}

              </button>

            </form>

            {/* Registration link */}
            <p className="text-center text-sm text-slate-400 mt-9">

              Don't have an account?{' '}

              <Link
                to="/register"
                className="text-violet-400 font-semibold hover:text-violet-300"
              >
                Create account
              </Link>

            </p>

            <p className="text-center text-xs text-slate-600 mt-8">
              Protected by UserHub secure authentication.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
