
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  KeyRound
} from 'lucide-react';

import api from '../services/api';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess(false);

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    try {
      setLoading(true);

      await api.post('/auth/forgot-password', {
        email: email.trim()
      });

      // Backend deliberately gives a generic response
      // to avoid revealing whether an email is registered.
      setSuccess(true);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to process your request. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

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
              <KeyRound size={34} className="text-violet-300" />
            </div>

            <div>
              <h2 className="text-4xl font-bold leading-tight">
                Forgot your password?
                <br />
                <span className="text-violet-300">
                  We've got you.
                </span>
              </h2>

              <p className="text-slate-300 mt-5 text-lg leading-relaxed">
                Don't worry. Follow a few simple steps
                to securely regain access to your account.
              </p>
            </div>

            <div className="flex items-center gap-3 text-sm text-violet-200">
              <ShieldCheck size={18} />
              Your account security matters.
            </div>

          </div>

          <p className="relative z-10 text-sm text-slate-400">
            © 2026 UserHub. All rights reserved.
          </p>

        </div>

        {/* Right section */}
        <div className="p-7 sm:p-12 flex items-center">

          <div className="max-w-md w-full mx-auto">

            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-8">
              <Mail size={30} className="text-violet-400" />
            </div>

            {/* Heading */}
            <div className="mb-8">

              <p className="text-sm font-semibold tracking-widest text-violet-400">
                ACCOUNT RECOVERY
              </p>

              <h2 className="text-3xl font-bold text-white mt-3">
                Reset your password
              </h2>

              <p className="text-slate-400 mt-3 leading-relaxed">
                Enter the email address associated with
                your account. We'll send you a secure
                password reset link.
              </p>

            </div>

            {/* Success state */}
            {success ? (

              <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-5">

                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle2 className="text-green-400" size={24} />

                  <h3 className="text-green-400 font-semibold">
                    Request submitted
                  </h3>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  If an eligible account exists, a password
                  reset link will be sent to your email.
                  Please check your inbox and spam folder.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSuccess(false);
                    setEmail('');
                  }}
                  className="mt-5 text-sm font-semibold text-violet-400 hover:text-violet-300"
                >
                  Try another email
                </button>

              </div>

            ) : (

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
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError('');
                      }}
                      required
                      autoComplete="email"
                      className="w-full bg-[#090B16] border border-slate-700/70 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-slate-500 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all"
                    />

                  </div>

                </div>

                {/* Error */}
                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl px-4 py-3 text-sm flex items-center gap-2">
                    <AlertCircle size={18} />
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-violet-900/30 transition-all duration-300"
                >

                  {loading ? 'Sending reset link...' : 'Send Reset Link'}

                  {!loading && <ArrowRight size={19} />}

                </button>

              </form>

            )}

            {/* Back to login */}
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

export default ForgotPassword;
