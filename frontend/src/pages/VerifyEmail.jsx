
import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  Mail,
  ArrowRight,
  RefreshCw,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';

import api from '../services/api';

function VerifyEmail() {
  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState(location.state?.email || '');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [secondsLeft, setSecondsLeft] = useState(60);

  const inputRefs = useRef([]);

  // Countdown timer
  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  // Automatically focus the first OTP input
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  // Handle OTP input
  const handleChange = (value, index) => {
    const digit = value.replace(/\D/g, '').slice(-1);

    const updatedOTP = [...otp];
    updatedOTP[index] = digit;

    setOtp(updatedOTP);
    setError('');
    setSuccess('');

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace and arrow keys
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle pasting the complete OTP
  const handlePaste = (e) => {
    e.preventDefault();

    const pastedData = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, 6);

    if (!pastedData) return;

    const updatedOTP = [...otp];

    pastedData.split('').forEach((digit, index) => {
      updatedOTP[index] = digit;
    });

    setOtp(updatedOTP);

    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex]?.focus();

    setError('');
  };

  // Verify email
  const handleVerify = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    const enteredOTP = otp.join('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    if (enteredOTP.length !== 6) {
      setError('Please enter the complete 6-digit OTP.');
      return;
    }

    try {
      setLoading(true);

      const response = await api.post('/auth/verify-email', {
        email: email.trim(),
        otp: enteredOTP
      });

      setSuccess(response.data.message);

      navigate('/login', {
        replace: true,
        state: {
          message: 'Email verified successfully! You can now log in.'
        }
      });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Verification failed. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResend = async () => {
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    try {
      setResending(true);
      setError('');
      setSuccess('');

      const response = await api.post('/auth/resend-otp', {
        email: email.trim()
      });

      setSuccess(response.data.message);
      setOtp(['', '', '', '', '', '']);
      setSecondsLeft(60);

      inputRefs.current[0]?.focus();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to resend OTP. Please try again.'
      );

    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090B16] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-[#111426] border border-white/10 rounded-3xl p-7 sm:p-10 shadow-2xl shadow-black/40">

        {/* Logo */}
        <Link
          to="/login"
          className="text-2xl font-bold text-white tracking-tight"
        >
          User<span className="text-violet-400">Hub.</span>
        </Link>

        {/* Icon */}
        <div className="flex justify-center mt-9 mb-6">
          <div className="w-20 h-20 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
            <ShieldCheck size={42} className="text-violet-400" />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            Verify your email
          </h1>

          <p className="text-slate-400 mt-3 text-sm leading-relaxed">
            We've sent a 6-digit verification code to your email address.
            Enter it below to activate your account.
          </p>
        </div>

        {/* Email */}
        <div className="mb-6">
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#090B16] border border-slate-700 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-slate-500 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
            />
          </div>
        </div>

        {/* OTP form */}
        <form onSubmit={handleVerify}>

          <label className="block text-sm font-medium text-slate-300 mb-3">
            Verification Code
          </label>

          <div className="flex justify-between gap-2 mb-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? 'one-time-code' : 'off'}
                maxLength={1}
                value={digit}
                onChange={(e) =>
                  handleChange(e.target.value, index)
                }
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={handlePaste}
                aria-label={`OTP digit ${index + 1}`}
                className="w-full min-w-0 aspect-square max-w-14 text-center text-xl font-bold text-white bg-[#090B16] border border-slate-700 rounded-xl outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all"
              />
            ))}
          </div>

          {/* Error message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl px-4 py-3 text-sm mb-5">
              {error}
            </div>
          )}

          {/* Success message */}
          {success && (
            <div className="bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl px-4 py-3 text-sm mb-5 flex items-center gap-2">
              <CheckCircle2 size={18} />
              {success}
            </div>
          )}

          {/* Verify button */}
          <button
            type="submit"
            disabled={loading || otp.join('').length !== 6}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-violet-900/30 transition-all"
          >
            {loading ? 'Verifying...' : 'Verify Email'}
            {!loading && <ArrowRight size={19} />}
          </button>

        </form>

        {/* Resend section */}
        <div className="text-center mt-7">

          <p className="text-sm text-slate-400">
            Didn't receive the code?
          </p>

          <button
            type="button"
            onClick={handleResend}
            disabled={secondsLeft > 0 || resending}
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300 disabled:text-slate-600 disabled:cursor-not-allowed"
          >
            <RefreshCw size={16} className={resending ? 'animate-spin' : ''} />

            {resending
              ? 'Sending...'
              : secondsLeft > 0
                ? `Resend OTP in ${secondsLeft}s`
                : 'Resend OTP'
            }
          </button>

        </div>

        {/* Back to login */}
        <div className="border-t border-white/10 mt-8 pt-6 text-center">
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
  );
}

export default VerifyEmail;
