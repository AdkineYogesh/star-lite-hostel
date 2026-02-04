import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ComplaintsProps {
  onNavigate: (page: string) => void;
}

const Complaints: React.FC<ComplaintsProps> = ({ onNavigate }) => {
  const [activeZone, setActiveZone] = useState('Conflict Zone');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const zones = [
    { 
      name: 'Conflict Zone', 
      icon: 'fa-user-group', 
      desc: 'Roommate disputes & personal conflicts.',
      gradient: 'from-purple-500 to-pink-500',
      color: 'purple'
    },
    { 
      name: 'Battleground', 
      icon: 'fa-swords', 
      desc: 'Major facility failures & urgent infrastructure fights.',
      gradient: 'from-red-500 to-orange-500',
      color: 'red'
    },
    { 
      name: 'Dispute Place', 
      icon: 'fa-scale-balanced', 
      desc: 'Fee disagreements & rule contentions.',
      gradient: 'from-blue-500 to-cyan-400',
      color: 'blue'
    },
    { 
      name: 'Argument Area', 
      icon: 'fa-comments', 
      desc: 'General feedback & messy discussions.',
      gradient: 'from-green-500 to-emerald-400',
      color: 'green'
    },
    { 
      name: 'Fight Spot', 
      icon: 'fa-hand-fist', 
      desc: 'Emergency security issues & immediate threats.',
      gradient: 'from-rose-600 to-red-500',
      color: 'rose'
    },
    { 
      name: 'Quarrel Zone', 
      icon: 'fa-person-booth', 
      desc: 'Minor room issues & daily quarrels.',
      gradient: 'from-amber-500 to-yellow-400',
      color: 'amber'
    },
    { 
      name: 'Clash Point', 
      icon: 'fa-bolt', 
      desc: 'Electrical & water supply clashes.',
      gradient: 'from-indigo-500 to-blue-400',
      color: 'indigo'
    },
    { 
      name: 'Contention Spot', 
      icon: 'fa-clipboard-list', 
      desc: 'Management & policy contentions.',
      gradient: 'from-violet-500 to-purple-400',
      color: 'violet'
    }
  ];

  const activeZoneData = zones.find(zone => zone.name === activeZone);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative py-24 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=1600')] opacity-10 bg-cover bg-center"></div>
        
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-red-500 to-pink-500 rounded-full blur-3xl opacity-20"
        ></motion.div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.span 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-block px-5 py-2 bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-400/30 text-red-300 rounded-full text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-sm"
          >
            Internal Resolution Hub
          </motion.span>
          
          <motion.h1 
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter"
          >
            <span className="bg-gradient-to-r from-red-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              RESOLUTION
            </span>{' '}
            <span className="text-white">CENTER</span>
          </motion.h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-2xl mx-auto text-lg text-slate-300 leading-relaxed mb-8"
          >
            Every conflict has a solution. Enter the correct zone to lodge your complaint and let the SHREE HOSTEL management settle the score fairly.
          </motion.p>
        </div>
      </motion.section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Zones Selection Sidebar */}
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4"
          >
            <div className="sticky top-8 space-y-4">
              <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-4 mb-6">Select Your Zone</h3>
                <div className="p-1 bg-gradient-to-br from-slate-100 to-white rounded-3xl shadow-lg">
                  {zones.map((zone) => (
                    <motion.button
                      key={zone.name}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => { setActiveZone(zone.name); setSubmitted(false); }}
                      className={`w-full flex items-center p-5 rounded-[1.4rem] transition-all duration-300 mb-2 text-left group relative overflow-hidden ${
                        activeZone === zone.name 
                        ? 'shadow-xl' 
                        : 'hover:shadow-lg'
                      }`}
                    >
                      {/* Background Gradient */}
                      {activeZone === zone.name && (
                        <motion.div 
                          layoutId="activeZoneBackground"
                          className={`absolute inset-0 bg-gradient-to-br ${zone.gradient} opacity-10`}
                          transition={{ type: "spring", bounce: 0.2 }}
                        />
                      )}
                      
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mr-4 relative z-10 transition-all duration-300 ${
                        activeZone === zone.name 
                        ? `bg-gradient-to-br ${zone.gradient} text-white shadow-lg` 
                        : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-600'
                      }`}>
                        <i className={`fas ${zone.icon} text-lg`}></i>
                      </div>
                      
                      <div className="relative z-10 flex-1">
                        <div className={`font-bold text-lg transition-colors ${
                          activeZone === zone.name 
                          ? `bg-gradient-to-r ${zone.gradient} bg-clip-text text-transparent` 
                          : 'text-slate-600 group-hover:text-slate-800'
                        }`}>
                          {zone.name}
                        </div>
                        <div className="text-xs text-slate-400 mt-1">{zone.desc}</div>
                      </div>
                      
                      {activeZone === zone.name && (
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-3 h-3 rounded-full bg-gradient-to-r from-red-500 to-pink-500 ml-2"
                        />
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>
              
              {/* Zone Stats */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-white/50 shadow-lg">
                <h4 className="font-bold text-slate-800 mb-4">Zone Activity</h4>
                <div className="space-y-4">
                  {zones.map(zone => (
                    <div key={zone.name} className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">{zone.name}</span>
                      <div className="flex items-center">
                        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.random() * 80 + 20}%` }}
                            transition={{ duration: 1, delay: Math.random() * 0.5 }}
                            className={`h-full bg-gradient-to-r ${zone.gradient} rounded-full`}
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-500 ml-2">
                          {Math.floor(Math.random() * 50 + 10)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Action Area */}
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-8"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl p-8 md:p-12 h-full"
                >
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.4 }}
                      className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 text-white rounded-full flex items-center justify-center text-3xl mb-8 shadow-xl shadow-green-500/30"
                    >
                      <i className="fas fa-check"></i>
                    </motion.div>
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">Case Logged Successfully</h2>
                    <p className="text-slate-500 max-w-md mb-10 text-lg">
                      Your issue in <span className="font-bold text-slate-800">{activeZone}</span> has been received. Our mediation team will review the evidence and contact you within 24 hours.
                    </p>
                    <div className="flex gap-4">
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSubmitted(false)}
                        className="px-8 py-4 bg-gradient-to-r from-slate-800 to-slate-900 text-white font-bold rounded-2xl shadow-lg"
                      >
                        Log Another Dispute
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onNavigate('contact')}
                        className="px-8 py-4 bg-gradient-to-r from-blue-50 to-white border border-slate-200 text-slate-800 font-bold rounded-2xl shadow-sm"
                      >
                        Track Status
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl p-8 md:p-12 h-full relative overflow-hidden"
                >
                  {/* Form Background Effect */}
                  {activeZoneData && (
                    <div className={`absolute inset-0 bg-gradient-to-br ${activeZoneData.gradient} opacity-[0.02] pointer-events-none`}></div>
                  )}
                  
                  <div className="relative">
                    <div className="mb-12">
                      <motion.div 
                        key={activeZone}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center px-5 py-2 rounded-full bg-gradient-to-r from-slate-100 to-white mb-4"
                      >
                        <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${activeZoneData?.gradient} mr-2`}></span>
                        <span className="text-sm font-bold text-slate-600">Active Zone</span>
                      </motion.div>
                      
                      <motion.h2 
                        key={`title-${activeZone}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-bold text-slate-900 mb-3"
                      >
                        {activeZone} Entry
                      </motion.h2>
                      
                      <motion.p 
                        key={`desc-${activeZone}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-500 text-lg"
                      >
                        Be concise and objective. Describe the dispute clearly for the warden.
                      </motion.p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-3">
                            <i className="fas fa-id-card mr-2 text-blue-500"></i>
                            Resident ID
                          </label>
                          <motion.input 
                            whileFocus={{ scale: 1.01 }}
                            type="text" 
                            placeholder="SH-0000" 
                            required
                            className="w-full px-5 py-4 bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all duration-300 shadow-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-slate-700 mb-3">
                            <i className="fas fa-door-closed mr-2 text-green-500"></i>
                            Room Number
                          </label>
                          <motion.input 
                            whileFocus={{ scale: 1.01 }}
                            type="text" 
                            placeholder="e.g. 204-B" 
                            required
                            className="w-full px-5 py-4 bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all duration-300 shadow-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3">
                          <i className="fas fa-bullhorn mr-2 text-red-500"></i>
                          Subject of Contention
                        </label>
                        <motion.input 
                          whileFocus={{ scale: 1.01 }}
                          type="text" 
                          placeholder="What is the fight about?" 
                          required
                          className="w-full px-5 py-4 bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400 transition-all duration-300 shadow-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-3">
                          <i className="fas fa-file-alt mr-2 text-purple-500"></i>
                          Detailed Narrative
                        </label>
                        <motion.textarea 
                          whileFocus={{ scale: 1.01 }}
                          rows={6}
                          placeholder="Provide all facts, witnesses, and specific details..."
                          required
                          className="w-full px-5 py-4 bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-400 transition-all duration-300 shadow-sm resize-none"
                        ></motion.textarea>
                      </div>

                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-6 bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl border border-red-100 flex items-start space-x-4 shadow-sm"
                      >
                        <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-xl flex items-center justify-center flex-shrink-0">
                          <i className="fas fa-triangle-exclamation"></i>
                        </div>
                        <div>
                          <h4 className="font-bold text-red-800 mb-1">Important Notice</h4>
                          <p className="text-sm text-red-700 leading-relaxed">
                            False complaints or malicious allegations will result in immediate disciplinary action under the <span className="font-semibold">Conduct & Discipline</span> policy.
                          </p>
                        </div>
                      </motion.div>

                      <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-5 bg-gradient-to-r ${activeZoneData?.gradient} text-white font-bold rounded-2xl shadow-xl shadow-${activeZoneData?.color}-500/30 hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-3`}
                      >
                        {isSubmitting ? (
                          <>
                            <motion.div 
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                            />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit to {activeZone}</span>
                            <i className="fas fa-paper-plane transform group-hover:translate-x-1 transition-transform"></i>
                          </>
                        )}
                      </motion.button>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Support CTA */}
        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 p-10 bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 rounded-[3rem] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&q=80&w=1600')] opacity-10 bg-cover bg-center"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-6 mb-8 md:mb-0">
              <motion.div 
                whileHover={{ rotate: 15 }}
                className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-600 text-white rounded-2xl flex items-center justify-center text-3xl shadow-xl"
              >
                <i className="fas fa-headset"></i>
              </motion.div>
              <div>
                <h4 className="text-2xl font-bold text-white mb-2">Need Immediate Mediation?</h4>
                <p className="text-slate-300">Visit the warden's office for 1-on-1 conflict resolution.</p>
              </div>
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('contact')}
              className="px-10 py-4 bg-gradient-to-r from-white to-slate-100 text-slate-900 font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              Talk to Office <i className="fas fa-arrow-right ml-2"></i>
            </motion.button>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Complaints;