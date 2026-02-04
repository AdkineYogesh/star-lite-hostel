import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, UserRole } from '../types';
import { INITIAL_USER } from '../constants';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('admin@hostel.com');
  const [password, setPassword] = useState('admin123');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [particles, setParticles] = useState<Array<{ x: number; y: number; size: number; speed: number }>>([]);

  // Create floating particles
  useEffect(() => {
    const particlesArray = Array.from({ length: 20 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      speed: Math.random() * 0.5 + 0.2
    }));
    setParticles(particlesArray);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    if (email === 'admin@hostel.com' && password === 'admin123') {
      // Success animation before login
      setTimeout(() => {
        onLogin(INITIAL_USER);
      }, 300);
    } else {
      setError('Invalid credentials. Use admin@hostel.com / admin123 for demo.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Background Hostel Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&q=80&w=1600")'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/80 to-gray-900/60"></div>
      </div>

      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle, index) => (
          <motion.div
            key={index}
            className="absolute rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: particle.size,
              height: particle.size,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.sin(index) * 25, 0],
            }}
            transition={{
              duration: 4 + particle.speed,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
        
        {/* Gradient Orbs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity 
          }}
          className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-gradient-to-r from-amber-600/10 to-yellow-500/10 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ 
            scale: [1.3, 1, 1.3],
            opacity: [0.3, 0.1, 0.3]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity 
          }}
          className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] bg-gradient-to-r from-orange-600/10 to-red-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative min-h-screen flex">
        {/* Left Side - Hostel Info & Welcome */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-900/30 via-transparent to-amber-800/20"></div>
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <motion.div 
              animate={{ 
                rotateY: [0, 360],
              }}
              transition={{ 
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="w-32 h-32 mb-8 relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 rounded-3xl blur-xl opacity-60"></div>
              <div className="relative w-full h-full bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl flex items-center justify-center border border-amber-700/50 shadow-2xl">
                <i className="fas fa-building text-5xl bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent"></i>
              </div>
            </motion.div>
            
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-7xl font-black tracking-tight bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent mb-6"
            >
              SHREE HOSTEL
            </motion.h1>
            
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-6"
            >
              <h2 className="text-4xl font-bold text-white mb-4">
                Welcome to Our Family
              </h2>
              <p className="text-amber-100/80 text-xl font-light leading-relaxed max-w-2xl">
                Experience premium accommodation with modern amenities, 
                secure environment, and a home away from home feeling.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mt-10">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-600/20 to-amber-500/20 rounded-xl flex items-center justify-center border border-amber-500/30">
                    <i className="fas fa-wifi text-amber-400 text-xl"></i>
                  </div>
                  <div>
                    <p className="text-white font-semibold">High-Speed WiFi</p>
                    <p className="text-amber-100/60 text-sm">24/7 Connectivity</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-600/20 to-amber-500/20 rounded-xl flex items-center justify-center border border-amber-500/30">
                    <i className="fas fa-shield-alt text-amber-400 text-xl"></i>
                  </div>
                  <div>
                    <p className="text-white font-semibold">24/7 Security</p>
                    <p className="text-amber-100/60 text-sm">CCTV & Guards</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-600/20 to-amber-500/20 rounded-xl flex items-center justify-center border border-amber-500/30">
                    <i className="fas fa-utensils text-amber-400 text-xl"></i>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Quality Food</p>
                    <p className="text-amber-100/60 text-sm">Hygiënic Kitchen</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-600/20 to-amber-500/20 rounded-xl flex items-center justify-center border border-amber-500/30">
                    <i className="fas fa-concierge-bell text-amber-400 text-xl"></i>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Room Service</p>
                    <p className="text-amber-100/60 text-sm">Daily Cleaning</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="relative z-10"
          >
            <div className="inline-flex items-center space-x-4 px-6 py-4 bg-gradient-to-r from-amber-900/30 to-amber-800/20 backdrop-blur-sm rounded-2xl border border-amber-700/30">
              <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-amber-100 text-lg">
                <i className="fas fa-phone-alt mr-3 text-amber-400"></i>
                Contact: +91 8010692531
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-12 relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md"
          >
            {/* Login Card */}
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-4xl border border-white/20 shadow-2xl shadow-amber-900/30 overflow-hidden"
            >
              {/* Animated Top Border */}
              <motion.div 
                animate={{ 
                  backgroundPosition: ['0% 0%', '100% 100%'] 
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-[length:200%_100%]"
              />

              <div className="p-10">
                <div className="mb-10">
                  <motion.h2 
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl font-bold text-white mb-2"
                  >
                    Admin Portal
                  </motion.h2>
                  <p className="text-amber-100/70">
                    Sign in to manage hostel operations
                  </p>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mb-6 p-4 bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-500/20 rounded-2xl"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                          <i className="fas fa-exclamation text-white text-sm"></i>
                        </div>
                        <p className="text-red-300 text-sm">{error}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <form className="space-y-8" onSubmit={handleSubmit}>
                  {/* Email Input */}
                  <motion.div 
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    whileFocus={{ scale: 1.01 }}
                    className="space-y-3"
                  >
                    <label className="block text-sm font-medium text-amber-100">
                      <i className="fas fa-envelope mr-2 text-amber-400"></i>
                      Email Address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        className="w-full px-5 py-4 bg-white/5 border border-white/10 text-white placeholder-amber-100/40 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-transparent transition-all backdrop-blur-sm"
                        placeholder="admin@hostel.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setError('');
                        }}
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <i className="fas fa-user text-amber-500/50"></i>
                      </div>
                    </div>
                  </motion.div>

                  {/* Password Input */}
                  <motion.div 
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    whileFocus={{ scale: 1.01 }}
                    className="space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <label className="block text-sm font-medium text-amber-100">
                        <i className="fas fa-lock mr-2 text-amber-400"></i>
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-sm text-amber-100/70 hover:text-amber-300 transition-colors"
                      >
                        {showPassword ? (
                          <>
                            <i className="fas fa-eye-slash mr-1"></i>
                            Hide
                          </>
                        ) : (
                          <>
                            <i className="fas fa-eye mr-1"></i>
                            Show
                          </>
                        )}
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        className="w-full px-5 py-4 bg-white/5 border border-white/10 text-white placeholder-amber-100/40 rounded-2xl focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-transparent transition-all backdrop-blur-sm"
                        placeholder="admin123"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setError('');
                        }}
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <i className="fas fa-key text-amber-500/50"></i>
                      </div>
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-5 px-4 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white font-bold rounded-2xl shadow-xl shadow-amber-500/20 hover:shadow-2xl hover:shadow-amber-500/30 focus:outline-none focus:ring-2 focus:ring-amber-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all relative overflow-hidden group"
                  >
                    {/* Button Shine Effect */}
                    <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                    
                    {isLoading ? (
                      <div className="flex items-center justify-center space-x-3">
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        />
                        <span>Authenticating...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center space-x-3">
                        <span>Sign In to Dashboard</span>
                        <motion.i 
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="fas fa-arrow-right"
                        ></motion.i>
                      </div>
                    )}
                  </motion.button>
                </form>

                Demo Credentials
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="mt-10 pt-8 border-t border-amber-500/20"
                >
                  {/* <div className="text-center">
                    <p className="text-amber-100/70 text-sm mb-4">
                      <i className="fas fa-info-circle mr-2"></i>
                      Demo Credentials
                    </p>
                    <div className="space-y-3">
                      <div className="px-4 py-3 bg-gradient-to-r from-amber-900/20 to-amber-800/20 rounded-xl border border-amber-700/30">
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-envelope text-amber-400"></i>
                          <code className="text-amber-200 text-sm">admin@hostel.com</code>
                        </div>
                      </div>
                      <div className="px-4 py-3 bg-gradient-to-r from-amber-900/20 to-amber-800/20 rounded-xl border border-amber-700/30">
                        <div className="flex items-center space-x-3">
                          <i className="fas fa-key text-amber-400"></i>
                          <code className="text-amber-200 text-sm">admin123</code>
                        </div>
                      </div>
                    </div>
                  </div> */}
                </motion.div>
              </div>
            </motion.div>

            {/* Security Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="mt-8 text-center"
            >
              <div className="inline-flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-amber-900/30 to-amber-800/20 backdrop-blur-sm rounded-2xl border border-amber-700/30">
                <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-amber-100 text-sm">
                  <i className="fas fa-shield-alt mr-2 text-green-400"></i>
                  Secure SSL Encrypted Connection
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-10 left-10 opacity-20">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="w-40 h-40 border-2 border-amber-500/20 rounded-full"
        ></motion.div>
      </div>
      
      <div className="absolute top-10 right-10 opacity-20">
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1.2, 1, 1.2]
          }}
          transition={{ 
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="w-32 h-32 border-2 border-orange-500/20 rounded-full"
        ></motion.div>
      </div>

      {/* Mobile View Hostel Name */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="lg:hidden absolute top-8 left-0 right-0 text-center z-20"
      >
        <h1 className="text-3xl font-black bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
          SHREE HOSTEL
        </h1>
      </motion.div>
    </div>
  );
};

export default Login;