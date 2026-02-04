import React, { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';


type FacilityRulesProps = {
  onNavigate: (page: string) => void;
};
const FacilityRules: React.FC<FacilityRulesProps> = ({ onNavigate }) => {

  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [controls, isInView]);

  const categories = [
    {
      title: "Timing & Curfew",
      icon: "fa-clock",
      bgColor: "bg-gradient-to-br from-blue-50 via-white to-cyan-50",
      borderColor: "border-blue-100",
      iconColor: "from-blue-500 to-cyan-500",
      rules: [
        "The main gate closes strictly at 9:30 PM daily.",
        "Residents must sign the register for any entry/exit after 8:00 PM.",
        "Silence hours are observed from 11:00 PM to 6:00 AM.",
        "Late-night permissions must be obtained 24 hours in advance."
      ]
    },
    {
      title: "Mess & Dining",
      icon: "fa-utensils",
      bgColor: "bg-gradient-to-br from-amber-50 via-white to-orange-50",
      borderColor: "border-amber-100",
      iconColor: "from-amber-500 to-orange-500",
      rules: [
        "Food is served only during specified timings: Breakfast (7:30-9:00), Lunch (12:30-2:00), Dinner (8:00-9:30).",
        "Outside food is allowed but mess fees are mandatory for all residents.",
        "Taking utensils or food to rooms is strictly prohibited.",
        "Wasting food is discouraged and may attract a fine if persistent."
      ]
    },
    {
      title: "Cleanliness & Maintenance",
      icon: "fa-broom",
      bgColor: "bg-gradient-to-br from-emerald-50 via-white to-teal-50",
      borderColor: "border-emerald-100",
      iconColor: "from-emerald-500 to-teal-500",
      rules: [
        "Rooms must be kept tidy. Surprise inspections are conducted weekly.",
        "Disposal of waste should only be in designated bins.",
        "Modification of room structure or painting walls is not permitted.",
        "Damages to furniture or fixtures will be charged to the resident."
      ]
    },
    {
      title: "Safety & Security",
      icon: "fa-shield-alt",
      bgColor: "bg-gradient-to-br from-rose-50 via-white to-pink-50",
      borderColor: "border-rose-100",
      iconColor: "from-rose-500 to-pink-500",
      rules: [
        "Authorized electrical appliances only. No heaters or heavy-duty irons allowed.",
        "Valuables should be kept locked. Management is not responsible for loss.",
        "Possession of inflammable materials or weapons is grounds for expulsion.",
        "Sharing room keys or entry codes with outsiders is a violation."
      ]
    },
    {
      title: "Visitor Policy",
      icon: "fa-users",
      bgColor: "bg-gradient-to-br from-violet-50 via-white to-purple-50",
      borderColor: "border-violet-100",
      iconColor: "from-violet-500 to-purple-500",
      rules: [
        "Visitors are allowed only in the common lounge area.",
        "Visitor timings: 10:00 AM to 6:00 PM.",
        "Opposite gender visitors are not allowed in residential corridors.",
        "Overnight stay for guests is only permitted with warden's written approval."
      ]
    },
    {
      title: "Conduct & Discipline",
      icon: "fa-gavel",
      bgColor: "bg-gradient-to-br from-slate-50 via-white to-gray-100",
      borderColor: "border-slate-200",
      iconColor: "from-slate-700 to-slate-900",
      rules: [
        "Consumption of alcohol, smoking, or illegal substances is strictly forbidden.",
        "Ragging or harassment of any kind is a zero-tolerance offense.",
        "Respectful behavior towards staff and fellow residents is expected.",
        "Non-payment of dues beyond 10 days will result in late fees."
      ]
    }
  ];

  const ruleItemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={containerRef}>
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: -30 },
            visible: { 
              opacity: 1, 
              y: 0,
              transition: { duration: 0.8, type: "spring" }
            }
          }}
        >
          <div className="inline-block mb-6">
            <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-sm font-semibold rounded-full shadow-lg shadow-blue-500/30">
              Hostel Guidelines
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8">
            Facility <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Rules</span> & <span className="bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">Regulations</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            To ensure a harmonious and safe living environment for everyone, all residents of <span className="font-semibold text-blue-600">SHREE HOSTEL</span> are required to adhere to the following guidelines.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <div 
              key={idx} 
              className={`${cat.bgColor} p-8 rounded-[2.5rem] border ${cat.borderColor} shadow-lg hover:shadow-2xl transition-all duration-500`}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${cat.iconColor} rounded-2xl flex items-center justify-center text-2xl text-white mb-8 shadow-lg`}>
                <i className={`fas ${cat.icon}`}></i>
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-8">
                {cat.title}
              </h3>
              
              <ul className="space-y-5">
                {cat.rules.map((rule, rIdx) => (
                  <motion.li 
                    key={rIdx} 
                    className="flex items-start text-slate-700 text-sm leading-relaxed"
                    variants={ruleItemVariants}
                    initial="hidden"
                    animate={controls}
                    transition={{ delay: idx * 0.2 + rIdx * 0.1 }}
                  >
                    <span className={`w-2 h-2 bg-gradient-to-r ${cat.iconColor} rounded-full mt-2 mr-3 flex-shrink-0`}></span>
                    <span>{rule}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>


        {/* Contact Support */}{/* Room Reservation CTA */}

      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-slate-900 via-blue-900/90 to-slate-900 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden group">
          {/* Animated background */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-shimmer"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-shimmer-delayed"></div>
          </div>

          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 rounded-[4rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-700 -z-10"></div>

         
                   <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 group-hover:scale-105 transition-transform duration-500">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">move in?</span>
            </h2>

            <p className="text-slate-300/90 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
              Admission is open for the upcoming semester. Secure your preferred sharing type (2 or 3 sharing) before slots fill up.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <button
                onClick={() => onNavigate('admission')}
                className="group/btn w-full sm:w-auto px-12 py-5 bg-gradient-to-r from-white to-slate-100 text-slate-900 rounded-2xl font-bold hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-3xl relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <i className="fas fa-graduation-cap"></i>
                  Apply for Admission
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 opacity-0 group-hover/btn:opacity-10 transition-opacity duration-500"></div>
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="group/btn w-full sm:w-auto px-12 py-5 bg-white/10 backdrop-blur-md text-white border border-white/30 rounded-2xl font-bold hover:bg-white/20 hover:scale-105 transition-all duration-300 relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <i className="fas fa-headset"></i>
                  Talk to Warden
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"></div>
              </button>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 opacity-50 text-white/80 text-xs font-bold uppercase tracking-widest">
              <span className="flex items-center gap-2">
                <i className="fas fa-shield-alt animate-pulse"></i>
                24/7 Support
              </span>
              <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
              <span className="flex items-center gap-2">
                <i className="fas fa-lock"></i>
                Secure Lockers
              </span>
              <span className="w-1 h-1 bg-cyan-500 rounded-full"></span>
              <span className="flex items-center gap-2">
                <i className="fas fa-broom"></i>
                Daily Cleaning
              </span>
            </div>
          </div>
        </div>
      </section>


        <motion.div 
          className="mt-24"
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 rounded-[3rem] p-10 md:p-16 text-white shadow-2xl shadow-blue-900/30">
            <motion.h2 
              className="text-4xl font-bold mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={controls}
              transition={{ delay: 0.7 }}
            >
              Compliance is <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Key</span>
            </motion.h2>
            
            <motion.p 
              className="text-blue-100/90 text-lg mb-10 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={controls}
              transition={{ delay: 0.8 }}
            >
              These rules are designed for your comfort and security. Failure to comply may lead to disciplinary action, including fines or suspension from the hostel.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={controls}
              transition={{ delay: 0.9 }}
            >
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
                  <i className="fas fa-info-circle text-cyan-300"></i>
                  <span className="text-blue-100">Last updated: June 2024</span>
                </div>
                <div className="flex items-center space-x-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
                  <i className="fas fa-file-contract text-cyan-300"></i>
                  <span className="text-blue-100">Signed agreement required</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Help Button */}
        <motion.button
          className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-full shadow-2xl shadow-blue-500/50 flex items-center justify-center text-xl hover:scale-110 transition-transform duration-300 z-50"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <i className="fas fa-question"></i>
        </motion.button>
      </div>
    </div>
  );
};

export default FacilityRules;