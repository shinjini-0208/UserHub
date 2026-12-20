
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  KeyRound
} from 'lucide-react';

import api from '../services/api';

function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Extract reset token from email URL
  const token = searchParams.get('token');

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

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

    if (!token) {
      setError('Invalid or missing password reset token.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    try {
      setLoading(true);

      await api.post('/auth/reset-password', {
        token,
        password: formData.password,
        confirmPassword: formData.confirmPassword
      });

      setSuccess(true);

      // Redirect after showing success
      setTimeout(() => {
        navigate('/login', {
          replace: true,
          state: {
            message: 'Password reset successfully! Please log in with your new password.'
          }
        });
      }, 1800);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to reset password. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-[#090B16] border border-slate-700/70 rounded-xl py-3.5 pl-12 pr-12 text-white placeholder:text-slate-500 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all";

  return (
    <div className="min-h-screen bg-[#090B16] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-5xl bg-[#111426] border border-white/10 rounded-3xl shadow-2xl shadow-black/40 overflow-hidden grid md:grid-cols-2">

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
                Secure your account.
                <br />
                <span className="text-violet-300">
                  Start fresh.
                </span>
              </h2>

              <p className="text-slate-300 mt-5 text-lg leading-relaxed">
                Create a new password and get back to
                your secure UserHub workspace.
              </p>
            </div>

            <div className="flex items-center gap-3 text-sm text-violet-200">
              <KeyRound size={18} />
              Your security comes first.
            </div>

          </div>

          <p className="relative z-10 text-sm text-slate-400">
            © 2026 UserHub. All rights reserved.
          </p>

        </div>

        {/* Right section */}
        <div className="p-7 sm:p-12 flex items-center">

          <div className="max-w-md w-full mx-auto">

            <div className="w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-8">
              <Lock size={30} className="text-violet-400" />
            </div>

            <div className="mb-8">

              <p className="text-sm font-semibold tracking-widest text-violet-400">
                ACCOUNT RECOVERY
              </p>

              <h2 className="text-3xl font-bold text-white mt-3">
                Create new password
              </h2>

              <p className="text-slate-400 mt-3 leading-relaxed">
                Choose a strong password that you
                haven't used before.
              </p>

            </div>

            {!token ? (

              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-5">

                <AlertCircle className="text-red-400 mb-3" size={25} />

                <p className="text-red-400 font-semibold">
                  Invalid reset link
                </p>

                <p className="text-sm text-slate-400 mt-2">
                  The password reset token is missing.
                  Please request a new reset link.
                </p>

                <Link
                  to="/forgot-password"
                  className="inline-block mt-5 text-violet-400 font-semibold text-sm hover:text-violet-300"
                >
                  Request another link
                </Link>

              </div>

            ) : success ? (

              <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-5">

                <CheckCircle2 size={30} className="text-green-400 mb-3" />

                <h3 className="text-green-400 font-semibold text-lg">
                  Password reset successful!
                </h3>

                <p className="text-sm text-slate-300 mt-2">
                  Your password has been updated.
                  Redirecting you to login...
                </p>

              </div>

            ) : (

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* New password */}
                <div>

                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    New Password
                  </label>

                  <div className="relative">

                    <Lock
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                    />

                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      placeholder="Enter new password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      className={inputClass}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-400"
                    >
                      {showPassword
                        ? <EyeOff size={19} />
                        : <Eye size={19} />
                      }
                    </button>

                  </div>

                </div>

                {/* Confirm password */}
                <div>

                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Confirm New Password
                  </label>

                  <div className="relative">

                    <Lock
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                    />

                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      placeholder="Confirm new password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      className={inputClass}
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-400"
                    >
                      {showConfirmPassword
                        ? <EyeOff size={19} />
                        : <Eye size={19} />
                      }
                    </button>

                  </div>

                </div>

                {/* Password requirements */}
                <div className="bg-[#090B16] border border-white/5 rounded-xl p-4">

                  <p className="text-xs font-semibold text-slate-300 mb-2">
                    PASSWORD REQUIREMENTS
                  </p>

                  <ul className="text-xs text-slate-500 space-y-1">
                    <li>• At least 8 characters</li>
                    <li>• At least one uppercase letter</li>
                    <li>• At least one lowercase letter</li>
                    <li>• At least one number</li>
                  </ul>

                </div>

                {/* Error */}
                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl px-4 py-3 text-sm">
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-violet-900/30 transition-all duration-300"
                >
                  {loading ? 'Updating Password...' : 'Reset Password'}
                  {!loading && <ArrowRight size={19} />}
                </button>

              </form>

            )}

            <div className="border-t border-white/10 mt-9 pt-6 text-center">

              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition"
              >
                <ArrowLeft size={16} />
                Back to Login
              </Link>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default ResetPassword;
