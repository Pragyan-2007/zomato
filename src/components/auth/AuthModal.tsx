import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AuthModal: React.FC = () => {
  const {
    showAuthModal,
    authModalTab,
    login,
    signup,
    closeAuthModal,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<'login' | 'signup'>(authModalTab);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Keep internal tab synchronized with context initial request tab
  React.useEffect(() => {
    setActiveTab(authModalTab);
    setError('');
    setSuccess(false);
    setLoading(false);
  }, [authModalTab, showAuthModal]);

  if (!showAuthModal) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email) {
      setError('Please enter your email address.');
      setLoading(false);
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      setLoading(false);
      return;
    }

    if (activeTab === 'signup' && !name) {
      setError('Please enter your full name.');
      setLoading(false);
      return;
    }

    try {
      if (activeTab === 'login') {
        await login(email, password);
      } else {
        await signup(name, email, password);
      }
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setName('');
        setEmail('');
        setPassword('');
        setLoading(false);
      }, 1000);
    } catch (err: any) {
      console.error(err);
      let message = 'An error occurred during authentication.';
      if (err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
        message = 'Invalid email or password. Please try again.';
      } else if (err.code === 'auth/email-already-in-use') {
        message = 'This email address is already in use.';
      } else if (err.code === 'auth/weak-password') {
        message = 'The password is too weak.';
      } else if (err.message) {
        message = err.message;
      }
      setError(message);
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAuthModal}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Modal content container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-gray-100 z-50 p-6 flex flex-col"
        >
          {/* Close Button */}
          <button
            onClick={closeAuthModal}
            className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-700 cursor-pointer"
          >
            <X size={20} />
          </button>

          {/* Logo */}
          <div className="text-center mb-6">
            <h1 className="text-4xl font-black italic tracking-tighter text-brand-red select-none">
              zomato
            </h1>
            <p className="text-xs text-gray-500 font-medium mt-1">
              Food delivery, dining out and pure happiness
            </p>
          </div>

          {/* Tab Selection */}
          <div className="flex border-b border-gray-100 mb-6">
            <button
              onClick={() => {
                setActiveTab('login');
                setError('');
              }}
              className={`flex-1 pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === 'login'
                  ? 'border-brand-red text-brand-red font-black'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              Log In
            </button>
            <button
              onClick={() => {
                setActiveTab('signup');
                setError('');
              }}
              className={`flex-1 pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
                activeTab === 'signup'
                  ? 'border-brand-red text-brand-red font-black'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Alert messages */}
          {error && (
            <div className="mb-4 p-3 bg-rose-50 border border-red-100 text-brand-red text-xs font-semibold rounded-xl flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0 animate-pulse" />
              <span>{error}</span>
            </div>
          )}

          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 flex flex-col items-center justify-center text-center space-y-3"
            >
              <div className="text-brand-green">
                <CheckCircle size={48} className="animate-bounce" />
              </div>
              <h2 className="text-lg font-black text-gray-900">
                {activeTab === 'login' ? 'Welcome back!' : 'Account Created!'}
              </h2>
              <p className="text-xs text-gray-500 font-medium">
                {activeTab === 'login' ? 'Logging in securely...' : 'Signing up and logging in...'}
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {activeTab === 'signup' && (
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider">
                    Full Name
                  </label>
                  <div className="relative flex items-center">
                    <User size={16} className="absolute left-3 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs pl-10 pr-4 py-3 bg-gray-50/50 hover:bg-gray-50 border border-gray-150 focus:border-brand-red focus:bg-white rounded-xl outline-none transition-all text-gray-850"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail size={16} className="absolute left-3 text-gray-400" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs pl-10 pr-4 py-3 bg-gray-50/50 hover:bg-gray-50 border border-gray-150 focus:border-brand-red focus:bg-white rounded-xl outline-none transition-all text-gray-850"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider">
                  Password
                </label>
                <div className="relative flex items-center">
                  <Lock size={16} className="absolute left-3 text-gray-400" />
                  <input
                    type="password"
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full text-xs pl-10 pr-4 py-3 bg-gray-50/50 hover:bg-gray-50 border border-gray-150 focus:border-brand-red focus:bg-white rounded-xl outline-none transition-all text-gray-850"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-brand-red hover:bg-brand-red/90 text-white font-black text-sm rounded-xl shadow-lg shadow-red-500/10 active:scale-98 transition-all uppercase tracking-wider cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin inline-block"></span>
                    <span>Processing...</span>
                  </>
                ) : (
                  activeTab === 'login' ? 'Proceed securely' : 'Create free account'
                )}
              </button>

              <div className="text-center mt-4">
                <span className="text-[11px] text-gray-500">
                  {activeTab === 'login' ? "Don't have an account? " : 'Already have an account? '}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab(activeTab === 'login' ? 'signup' : 'login');
                      setError('');
                    }}
                    className="text-brand-red font-bold hover:underline cursor-pointer"
                  >
                    {activeTab === 'login' ? 'Create an account' : 'Log in here'}
                  </button>
                </span>
              </div>
            </form>
          )}

          {/* Bottom security assurance */}
          <div className="border-t border-gray-100 mt-6 pt-4 text-center text-[10px] text-gray-400 font-medium">
            By proceeding, you agree to Zomato's Terms of Service and Privacy Policy.
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
