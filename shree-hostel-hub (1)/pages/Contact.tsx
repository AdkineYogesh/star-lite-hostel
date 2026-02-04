import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Contact: React.FC = () => {
  const contacts = [
    {
      role: "Contact Office",
      name: "YOGESH ADKINE",
      phone: "7620511078",
      icon: "fa-building-columns",
      color: "from-blue-500 to-cyan-400",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50"
    },
    {
      role: "Room Contact",
      name: "KRUSHNA TARTE",
      phone: "9028065039",
      icon: "fa-bed",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50"
    },
    {
      role: "Guided By",
      name: "MUNJAJI KHAIRE PATIL",
      phone: "8668478912",
      icon: "fa-user-tie",
      color: "from-indigo-500 to-blue-600",
      bgColor: "bg-gradient-to-br from-indigo-50 to-blue-50"
    }
  ];

  const hostelDetails = [
    { title: "24/7 Security", description: "CCTV surveillance and professional security personnel on duty.", icon: "fa-shield-halved", delay: 0.1 },
    { title: "High-Speed Wi-Fi", description: "Seamless connectivity across all rooms and common areas.", icon: "fa-wifi", delay: 0.2 },
    { title: "Power Backup", description: "Continuous electricity with high-capacity generator support.", icon: "fa-bolt", delay: 0.3 },
    { title: "Pure Drinking Water", description: "RO purified water dispensers available on every floor.", icon: "fa-glass-water", delay: 0.4 },
    { title: "Laundry Service", description: "Professional washing and ironing facilities available.", icon: "fa-shirt", delay: 0.5 },
    { title: "Common Room", description: "Recreational area with LED TV and indoor games.", icon: "fa-tv", delay: 0.6 }
  ];

  const messDetails = [
    { title: "Hygiene First", description: "ISO certified kitchen practices and fresh ingredients daily.", icon: "fa-sparkles", delay: 0.1 },
    { title: "Balanced Diet", description: "Nutritious meal plans designed for students.", icon: "fa-apple-whole", delay: 0.2 },
    { title: "Monthly Menu", description: "Diverse menu that changes every month to avoid monotony.", icon: "fa-calendar-days", delay: 0.3 },
    { title: "Clean Dining Area", description: "Spacious and ventilated dining hall for 100+ residents.", icon: "fa-utensils", delay: 0.4 }
  ];

  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [contactsRef, contactsInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [hostelRef, hostelInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [messRef, messInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [supportRef, supportInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    // Add floating animation CSS
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
      }
      .animate-float {
        animation: float 6s ease-in-out infinite;
      }
      .gradient-text {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      .glass-effect {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
      }
      .hover-lift {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }
      .hover-lift:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Hero Section */}
      <motion.div 
        ref={heroRef}
        initial={{ opacity: 0, y: -20 }}
        animate={heroInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden py-24"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 via-transparent to-purple-50/50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold text-slate-900 mb-6"
            >
              Contact <span className="gradient-text">Office & Info</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-slate-600 leading-relaxed"
            >
              Reach out to our management team or explore the premium facilities available at SHREE HOSTEL.
            </motion.p>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        {/* Contact Cards */}
        <motion.div 
          ref={contactsRef}
          variants={containerVariants}
          initial="hidden"
          animate={contactsInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24"
        >
          {contacts.map((contact, idx) => (
            <motion.div 
              key={idx} 
              variants={cardVariants}
              whileHover="hover"
              className={`${contact.bgColor} p-8 rounded-3xl border border-white/50 shadow-lg hover-lift relative overflow-hidden group`}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${contact.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              <div className={`w-16 h-16 bg-gradient-to-br ${contact.color} text-white rounded-2xl flex items-center justify-center text-2xl mb-6 relative z-10 transform transition-transform duration-500 group-hover:rotate-12`}>
                <i className={`fas ${contact.icon}`}></i>
              </div>
              
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 relative z-10">
                {contact.role}
              </p>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-4 relative z-10 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-slate-900 group-hover:to-slate-700 transition-all duration-300">
                {contact.name}
              </h3>
              
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`tel:${contact.phone}`}
                className={`inline-flex items-center bg-gradient-to-r ${contact.color} text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300 relative z-10`}
              >
                <i className="fas fa-phone mr-3 text-sm"></i>
                {contact.phone}
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        {/* Hostel Information */}
        <motion.div 
          ref={hostelRef}
          initial={{ opacity: 0 }}
          animate={hostelInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <motion.div 
            initial={{ width: 0 }}
            animate={hostelInView ? { width: "100%" } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex items-center space-x-6 mb-12"
          >
            <div className="flex-shrink-0">
              <div className="w-4 h-12 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
            </div>
            <h2 className="text-4xl font-bold text-slate-900">Hostel Facilities</h2>
            <div className="flex-grow h-px bg-gradient-to-r from-slate-300 to-transparent"></div>
          </motion.div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={hostelInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {hostelDetails.map((detail, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                custom={detail.delay}
                whileHover={{ scale: 1.05 }}
                className="glass-effect p-8 rounded-3xl hover-lift group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-50 text-blue-500 rounded-2xl flex items-center justify-center text-2xl mb-6 transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
                  <i className={`fas ${detail.icon}`}></i>
                </div>
                <h4 className="font-bold text-slate-800 text-lg mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {detail.title}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {detail.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Mess Information */}
        <motion.div 
          ref={messRef}
          initial={{ opacity: 0 }}
          animate={messInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <motion.div 
            initial={{ width: 0 }}
            animate={messInView ? { width: "100%" } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex items-center space-x-6 mb-12"
          >
            <div className="flex-shrink-0">
              <div className="w-4 h-12 bg-gradient-to-b from-orange-500 to-red-500 rounded-full"></div>
            </div>
            <h2 className="text-4xl font-bold text-slate-900">Mess & Dining</h2>
            <div className="flex-grow h-px bg-gradient-to-r from-slate-300 to-transparent"></div>
          </motion.div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={messInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {messDetails.map((detail, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                custom={detail.delay}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover-lift relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-full flex items-center justify-center text-2xl mx-auto mb-8 transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
                    <i className={`fas ${detail.icon}`}></i>
                  </div>
                  <h4 className="font-bold text-slate-800 text-lg mb-4 text-center group-hover:text-orange-600 transition-colors duration-300">
                    {detail.title}
                  </h4>
                  <p className="text-sm text-slate-600 text-center leading-relaxed">
                    {detail.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Support Section */}
        <motion.div 
          ref={supportRef}
          initial={{ opacity: 0, y: 40 }}
          animate={supportInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mt-8 bg-gradient-to-br from-slate-900 to-gray-900 rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden"
        >
          {/* Animated background elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full -mr-20 -mt-20 blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full -ml-40 -mb-40 blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={supportInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative z-10"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">
              Need More <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Help?</span>
            </h2>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={supportInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-slate-300 mb-12 text-lg max-w-2xl mx-auto text-center leading-relaxed"
            >
              Our support desk is available from 9:00 AM to 6:00 PM for all resident queries. 
              Feel free to visit the office during working hours.
            </motion.p>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate={supportInView ? "visible" : "hidden"}
              className="flex flex-wrap justify-center gap-6 max-w-3xl mx-auto"
            >
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="glass-effect px-8 py-6 rounded-2xl flex items-center space-x-4 hover-lift"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <i className="fas fa-location-dot text-white"></i>
                </div>
                <div>
                  <p className="text-sm text-slate-300 mb-1">Address</p>
                  <p className="font-medium">Main Road, Student Hub Basmath</p>
                </div>
              </motion.div>
              
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="glass-effect px-8 py-6 rounded-2xl flex items-center space-x-4 hover-lift"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <i className="fas fa-envelope text-white"></i>
                </div>
                <div>
                  <p className="text-sm text-slate-300 mb-1">Email</p>
                  <p className="font-medium">support@shreehostel.com</p>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={supportInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-12 pt-8 border-t border-white/10 text-center"
            >
              <p className="text-slate-400 text-sm">
                Office Hours: Monday - Saturday, 9:00 AM - 6:00 PM
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;