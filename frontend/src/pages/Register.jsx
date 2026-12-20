
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

import api from '../services/api';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const navigate = useNavigate();

const [loading, setLoading] = useState(false);
const [error, setError] = useState('');
const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  setError('');
  setSuccess('');

  if (formData.password !== formData.confirmPassword) {
    setError('Passwords do not match!');
    return;
  }

  try {
    setLoading(true);

    const response = await api.post('/auth/register', {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      confirmPassword: formData.confirmPassword
    });

    setSuccess(response.data.message);

    // Redirect to email verification page
    navigate('/verify-email', {
      state: { email: formData.email }
    });

  } catch (err) {
    const message =
      err.response?.data?.message ||
      'Something went wrong. Please try again.';

    setError(message);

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
                One account.
                <br />
                <span className="text-violet-300">
                  Endless possibilities.
                </span>
              </h2>

              <p className="text-slate-300 mt-5 text-lg leading-relaxed">
                Create your account and experience a simpler,
                smarter and more secure digital workspace.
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
        <div className="p-7 sm:p-12">

          <div className="max-w-md mx-auto">

            <div className="mb-8">
              <p className="text-sm font-semibold tracking-widest text-violet-400">
                GET STARTED
              </p>

              <h2 className="text-3xl font-bold text-white mt-3">
                Create your account
              </h2>

              <p className="text-slate-400 mt-2">
                Join UserHub today. It only takes a minute.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
  <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm">
    {error}
  </div>
)}

{success && (
  <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-xl text-sm">
    {success}
  </div>
)}

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={19} />

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={19} />

                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Password
                </label>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={19} />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-400"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Confirm password */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Confirm Password
                </label>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={19} />

                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-violet-400"
                  >
                    {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
  type="submit"
  disabled={loading}
  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl shadow-lg transition-all duration-300"
>
  {loading ? 'Creating Account...' : 'Create Account'}
  {!loading && <ArrowRight size={19} />}
</button>

            </form>

            <p className="text-center text-sm text-slate-400 mt-8">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-violet-400 font-semibold hover:text-violet-300"
              >
                Sign in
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

export default Register;
