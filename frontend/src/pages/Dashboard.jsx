
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  UserRound,
  Settings,
  ShieldCheck,
  LogOut,
  Mail,
  CalendarDays,
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = '/login';
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const firstName = user?.name?.split(' ')[0] || 'User';
  const initial = user?.name?.charAt(0).toUpperCase() || 'U';

  const accountCards = [
    {
      title: 'Account Status',
      value: 'Active',
      description: 'Your account is active',
      icon: ShieldCheck,
      color: 'text-violet-400'
    },
    {
      title: 'Email Verification',
      value: 'Verified',
      description: 'Email successfully verified',
      icon: Mail,
      color: 'text-green-400'
    },
    {
      title: 'Account Security',
      value: 'Protected',
      description: 'Authentication enabled',
      icon: CheckCircle2,
      color: 'text-blue-400'
    }
  ];

  return (
    <div className="min-h-screen bg-[#090B16] text-white flex">

      {/* Sidebar */}
      <aside className="w-56 shrink-0 border-r border-white/10 px-4 py-6 hidden md:flex flex-col">

        <h1 className="text-xl font-bold mb-10 px-2">
          User<span className="text-violet-400">Hub.</span>
        </h1>

        <p className="text-[10px] tracking-widest text-gray-500 uppercase mb-3 px-2">
          Workspace
        </p>

        <nav className="space-y-1.5">

          <a
            href="/dashboard"
            className="flex items-center gap-3 bg-violet-600/20 text-violet-300 px-3 py-2.5 rounded-lg text-sm"
          >
            <LayoutDashboard size={17} />
            Dashboard
          </a>

          <a
            href="/profile"
            className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded-lg text-sm transition"
          >
            <UserRound size={17} />
            My Profile
          </a>

          <a
            href="/settings"
            className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-3 py-2.5 rounded-lg text-sm transition"
          >
            <Settings size={17} />
            Settings
          </a>

        </nav>

        {/* Sidebar bottom */}
        <div className="mt-auto border-t border-white/10 pt-4">

          <div className="flex items-center gap-3 px-2 mb-5">
            <div className="w-9 h-9 rounded-full bg-violet-600 flex items-center justify-center text-sm font-semibold">
              {initial}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-medium truncate">
                {user?.name || 'User'}
              </p>
              <p className="text-[11px] text-gray-500">
                Standard User
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-red-400 hover:bg-red-500/10 px-3 py-2.5 rounded-lg text-sm w-full transition"
          >
            <LogOut size={17} />
            Logout
          </button>

        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 px-5 py-6 md:px-8 md:py-7">

        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <header className="flex justify-between items-center mb-7">

            <div>
              <p className="text-gray-500 text-xs mb-1">
                Overview
              </p>

              <h2 className="text-2xl font-bold">
                Dashboard
              </h2>
            </div>

            <div className="flex items-center gap-3">

              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium">
                  {user?.name || 'User'}
                </p>
                <p className="text-[11px] text-gray-500">
                  My Account
                </p>
              </div>

              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-sm font-semibold">
                {initial}
              </div>

            </div>
          </header>

          {/* Welcome Section */}
          <section className="relative overflow-hidden bg-gradient-to-r from-violet-700 to-indigo-600 rounded-xl p-6 mb-5">

            <div className="relative z-10">
              <p className="text-violet-100 text-xs mb-2">
                Welcome back 👋
              </p>

              <h2 className="text-2xl font-bold mb-2">
                Hello, {firstName}!
              </h2>

              <p className="text-violet-100 text-sm max-w-lg">
                Your account is ready. Manage your profile
                and account security from your dashboard.
              </p>
            </div>

            <div className="absolute -right-8 -bottom-16 w-48 h-48 rounded-full bg-white/10" />
            <div className="absolute right-20 -top-12 w-28 h-28 rounded-full bg-white/5" />

          </section>

          {/* Overview Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">

            {accountCards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="bg-[#111426] border border-white/10 p-5 rounded-xl hover:border-violet-500/30 transition"
                >
                  <div className="flex justify-between items-center mb-4">

                    <p className="text-gray-400 text-xs">
                      {card.title}
                    </p>

                    <Icon size={19} className={card.color} />

                  </div>

                  <h3 className="text-xl font-semibold mb-1">
                    {card.value}
                  </h3>

                  <p className="text-[11px] text-gray-500">
                    {card.description}
                  </p>

                </div>
              );
            })}

          </section>

          {/* Profile Information */}
          <section className="bg-[#111426] border border-white/10 rounded-xl p-5">

            <div className="flex justify-between items-center mb-5">

              <div>
                <h3 className="text-base font-semibold">
                  Profile Information
                </h3>

                <p className="text-gray-500 text-xs mt-1">
                  Your registered account details
                </p>
              </div>

              <UserRound size={19} className="text-violet-400" />

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

              {/* Name */}
              <div className="bg-[#191D32] p-4 rounded-lg">

                <div className="flex items-center gap-2 text-gray-400 mb-2">
                  <UserRound size={15} />
                  <span className="text-xs">Full Name</span>
                </div>

                <p className="text-sm font-medium">
                  {user?.name || 'Not available'}
                </p>

              </div>

              {/* Email */}
              <div className="bg-[#191D32] p-4 rounded-lg">

                <div className="flex items-center gap-2 text-gray-400 mb-2">
                  <Mail size={15} />
                  <span className="text-xs">Email Address</span>
                </div>

                <p className="text-sm font-medium break-all">
                  {user?.email || 'Not available'}
                </p>

              </div>

              {/* Verification */}
              <div className="bg-[#191D32] p-4 rounded-lg">

                <div className="flex items-center gap-2 text-gray-400 mb-2">
                  <ShieldCheck size={15} />
                  <span className="text-xs">Verification Status</span>
                </div>

                <p className="text-sm font-medium text-green-400">
                  Verified
                </p>

              </div>

              {/* Account Type */}
              <div className="bg-[#191D32] p-4 rounded-lg">

                <div className="flex items-center gap-2 text-gray-400 mb-2">
                  <CalendarDays size={15} />
                  <span className="text-xs">Account Type</span>
                </div>

                <p className="text-sm font-medium">
                  Registered User
                </p>

              </div>

            </div>

          </section>

          {/* Security Note */}
          <div className="mt-5 flex items-center justify-between bg-violet-500/5 border border-violet-500/10 rounded-xl px-4 py-3">

            <div className="flex items-center gap-3">
              <ShieldCheck size={18} className="text-violet-400 shrink-0" />

              <p className="text-xs text-gray-400">
                Your account is protected with secure authentication.
              </p>
            </div>

            <ArrowUpRight size={16} className="text-gray-500 shrink-0" />

          </div>

          {/* Footer */}
          <footer className="text-center text-gray-600 text-[11px] mt-7">
            © 2026 UserHub. Secure Authentication Platform.
          </footer>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;
