
import { useAuth } from '../context/AuthContext';
import {
  UserRound,
  Mail,
  ShieldCheck,
  CalendarDays,
  ArrowLeft
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const initials = user?.name
    ? user.name.charAt(0).toUpperCase()
    : 'U';

  return (
    <div className="min-h-screen bg-[#090B16] text-white p-6 md:p-10">

      {/* Header */}
      <div className="max-w-4xl mx-auto">

        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-10">
          <p className="text-violet-400 text-sm mb-2">
            ACCOUNT MANAGEMENT
          </p>
          <h1 className="text-3xl font-bold">
            My Profile
          </h1>
          <p className="text-gray-400 mt-2">
            View your personal information and account details.
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-[#111426] border border-white/10 rounded-2xl p-8">

          <div className="flex items-center gap-5 mb-10">

            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-3xl font-bold">
              {initials}
            </div>

            <div>
              <h2 className="text-2xl font-semibold">
                {user?.name || 'User'}
              </h2>

              <p className="text-gray-400">
                Registered User
              </p>

              <span className="inline-flex items-center gap-1 text-green-400 text-sm mt-2">
                <ShieldCheck size={16} />
                Verified Account
              </span>
            </div>

          </div>

          <div className="border-t border-white/10 pt-7">

            <h3 className="text-lg font-semibold mb-6">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Name */}
              <div className="bg-[#191D32] p-5 rounded-xl">
                <div className="flex items-center gap-3 text-gray-400 mb-3">
                  <UserRound size={18} />
                  <span className="text-sm">Full Name</span>
                </div>

                <p className="font-medium">
                  {user?.name || 'Not available'}
                </p>
              </div>

              {/* Email */}
              <div className="bg-[#191D32] p-5 rounded-xl">
                <div className="flex items-center gap-3 text-gray-400 mb-3">
                  <Mail size={18} />
                  <span className="text-sm">Email Address</span>
                </div>

                <p className="font-medium break-all">
                  {user?.email || 'Not available'}
                </p>
              </div>

              {/* Verification */}
              <div className="bg-[#191D32] p-5 rounded-xl">
                <div className="flex items-center gap-3 text-gray-400 mb-3">
                  <ShieldCheck size={18} />
                  <span className="text-sm">Email Verification</span>
                </div>

                <p className="font-medium text-green-400">
                  Verified
                </p>
              </div>

              {/* Account Type */}
              <div className="bg-[#191D32] p-5 rounded-xl">
                <div className="flex items-center gap-3 text-gray-400 mb-3">
                  <CalendarDays size={18} />
                  <span className="text-sm">Account Type</span>
                </div>

                <p className="font-medium">
                  Standard User
                </p>
              </div>

            </div>
          </div>

        </div>

        <p className="text-center text-gray-600 text-sm mt-8">
          UserHub · Secure Authentication Platform
        </p>

      </div>
    </div>
  );
};

export default Profile;
