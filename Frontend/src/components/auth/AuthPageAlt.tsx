import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, Briefcase, Eye, EyeOff, ArrowRight, Shield, Zap, BarChart3 } from 'lucide-react';

interface AuthPageAltProps {
  onLogin: (email: string, password: string, role: 'Admin' | 'Employee') => void;
}

export function AuthPageAlt({ onLogin }: AuthPageAltProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    department: '',
    role: 'Employee' as 'Admin' | 'Employee',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(formData.email, formData.password, formData.role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-purple-50 to-pink-50 flex items-center justify-center p-6">
      {/* Background Decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-400/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-400/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-6xl relative z-10"
      >
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Form Side */}
            <div className="p-8 lg:p-12">
              {/* Logo */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">TaskFlow Pro</h1>
                  <p className="text-xs text-gray-500 font-medium">Enterprise Edition</p>
                </div>
              </div>

              {/* Tab Switcher */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => setIsLogin(true)}
                  className={`pb-3 font-bold text-lg transition-all relative ${
                    isLogin ? 'text-indigo-600' : 'text-gray-400'
                  }`}
                >
                  Sign In
                  {isLogin && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"
                    />
                  )}
                </button>
                <button
                  onClick={() => setIsLogin(false)}
                  className={`pb-3 font-bold text-lg transition-all relative ${
                    !isLogin ? 'text-indigo-600' : 'text-gray-400'
                  }`}
                >
                  Sign Up
                  {!isLogin && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"
                    />
                  )}
                </button>
              </div>

              {/* Welcome Text */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {isLogin ? 'Welcome back!' : 'Get started today'}
                </h2>
                <p className="text-gray-600">
                  {isLogin
                    ? 'Sign in to access your workspace'
                    : 'Create your account in seconds'}
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <AnimatePresence mode="wait">
                  {!isLogin && (
                    <motion.div
                      key="signup-fields"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-5"
                    >
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Full Name
                        </label>
                        <div className="relative group">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                          <input
                            type="text"
                            required={!isLogin}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-indigo-600 transition-colors text-sm"
                            placeholder="John Doe"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Department
                        </label>
                        <div className="relative group">
                          <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                          <select
                            required={!isLogin}
                            value={formData.department}
                            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                            className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-indigo-600 transition-colors bg-white text-sm appearance-none"
                          >
                            <option value="">Select your department</option>
                            <option value="Engineering">Engineering</option>
                            <option value="Design">Design</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Sales">Sales</option>
                            <option value="HR">Human Resources</option>
                          </select>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-indigo-600 transition-colors text-sm"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full pl-12 pr-12 py-4 rounded-xl border-2 border-gray-200 focus:outline-none focus:border-indigo-600 transition-colors text-sm"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Role Selection */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    I am a...
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, role: 'Employee' })}
                      className={`px-4 py-4 rounded-xl border-2 font-bold text-sm transition-all ${
                        formData.role === 'Employee'
                          ? 'border-blue-900 bg-blue-900 text-white shadow-lg scale-105'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:scale-105'
                      }`}
                    >
                      Team Member
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, role: 'Admin' })}
                      className={`px-4 py-4 rounded-xl border-2 font-bold text-sm transition-all ${
                        formData.role === 'Admin'
                          ? 'border-blue-900 bg-blue-900 text-white shadow-lg scale-105'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:scale-105'
                      }`}
                    >
                      Administrator
                    </button>
                  </div>
                </div>

                {isLogin && (
                  <div className="flex items-center justify-between pt-2">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-900 border-gray-300 rounded focus:ring-blue-900"
                      />
                      <span className="ml-2 text-sm text-gray-600 font-medium">Keep me signed in</span>
                    </label>
                    <button
                      type="button"
                      className="text-sm text-blue-900 hover:text-blue-700 font-bold"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-xl font-bold text-sm shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 group mt-6"
                >
                  {isLogin ? 'Sign In to Dashboard' : 'Create My Account'}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </form>

              {/* Quick Login Buttons */}
              {isLogin && (
                <div className="mt-6">
                  <p className="text-xs text-gray-500 text-center mb-3 font-semibold uppercase tracking-wider">
                    Quick Access
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setFormData({ ...formData, email: 'admin@company.com', password: 'admin123', role: 'Admin' });
                      }}
                      className="flex-1 px-4 py-3 bg-blue-50 text-blue-900 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors border border-blue-200"
                    >
                      Admin Demo
                    </button>
                    <button
                      onClick={() => {
                        setFormData({ ...formData, email: 'employee@company.com', password: 'emp123', role: 'Employee' });
                      }}
                      className="flex-1 px-4 py-3 bg-emerald-50 text-emerald-900 rounded-lg text-xs font-bold hover:bg-emerald-100 transition-colors border border-emerald-200"
                    >
                      Employee Demo
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Info Side */}
            <div className="hidden lg:flex bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-12 flex-col justify-between relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle at 2px 2px, white 1.5px, transparent 0)',
                  backgroundSize: '40px 40px'
                }} />
              </div>

              {/* Animated Background */}
              <div className="absolute inset-0">
                <div className="absolute top-20 right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h2 className="text-5xl font-bold text-white mb-6 leading-tight drop-shadow-xl">
                  Everything you need to manage tasks efficiently
                </h2>
                <p className="text-white/95 text-xl font-medium leading-relaxed">
                  Trusted by thousands of teams worldwide to streamline their workflow and boost productivity.
                </p>
              </div>

              {/* Features */}
              <div className="relative z-10 space-y-6">
                {[
                  {
                    icon: Shield,
                    title: 'Enterprise Security',
                    description: 'Bank-level encryption and data protection',
                  },
                  {
                    icon: Zap,
                    title: 'Lightning Fast',
                    description: 'Optimized for speed and performance',
                  },
                  {
                    icon: BarChart3,
                    title: 'Advanced Analytics',
                    description: 'Real-time insights and reporting',
                  },
                ].map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.title} className="flex gap-4 group">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-2xl shadow-black/20 group-hover:scale-110 transition-transform">
                        <Icon className="w-7 h-7 text-indigo-600" strokeWidth={2.5} />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg mb-1 drop-shadow-lg">{feature.title}</h3>
                        <p className="text-white/90 text-sm font-medium">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          © 2025 TaskFlow Pro. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}
