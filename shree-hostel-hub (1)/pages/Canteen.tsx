import React, { useState, useEffect } from 'react';

interface CanteenProps {
  onNavigate: (page: string) => void;
}

const Canteen: React.FC<CanteenProps> = ({ onNavigate }) => {
  const [activeDay, setActiveDay] = useState('Monday');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const mealTimings = [
    { type: 'Breakfast', time: '07:30 - 09:00', icon: 'fa-bread-slice', color: 'bg-gradient-to-r from-orange-500 to-amber-500' },
    { type: 'Lunch', time: '12:30 - 14:30', icon: 'fa-utensils', color: 'bg-gradient-to-r from-blue-600 to-cyan-600' },
    { type: 'Snacks', time: '17:00 - 18:00', icon: 'fa-mug-hot', color: 'bg-gradient-to-r from-purple-500 to-pink-500' },
    { type: 'Dinner', time: '20:00 - 21:30', icon: 'fa-bowl-food', color: 'bg-gradient-to-r from-slate-800 to-gray-900' },
  ];

  const menu = {
    Monday: { breakfast: 'Poha & Tea', lunch: 'Dal Tadka, Jeera Rice, Roti', dinner: 'Mix Veg, Paratha, Salad' },
    Tuesday: { breakfast: 'Idli Sambar', lunch: 'Chole Bhature, Veg Pulao', dinner: 'Baingan Bharta, Roti, Dal' },
    Wednesday: { breakfast: 'Aloo Paratha', lunch: 'Kadai Paneer, Rice, Roti', dinner: 'Egg Curry / Paneer, Rice' },
    Thursday: { breakfast: 'Upma & Coffee', lunch: 'Rajma Chawal, Roti', dinner: 'Methi Matar Malai, Roti' },
    Friday: { breakfast: 'Misal Pav', lunch: 'Veg Biryani, Raita', dinner: 'Dal Makhani, Kulcha' },
    Saturday: { breakfast: 'Bread Pakora', lunch: 'Aloo Gobhi, Rice, Dal', dinner: 'Special Chinese Veg' },
    Sunday: { breakfast: 'Dosa & Chutney', lunch: 'Special Veg Thali', dinner: 'Gulab Jamun & Light Dinner' },
  };

  const hygieneFeatures = [
    { title: "Daily Deep Cleaning", desc: "Every corner is sanitized three times a day using industry-grade cleaning agents.", icon: "fa-sparkles" },
    { title: "Professional Staff", desc: "Our chefs and servers follow strict glove and hairnet protocols at all times.", icon: "fa-user-tie" },
    { title: "Fresh Sourcing", desc: "Vegetables and dairy are sourced daily from local organic vendors for maximum nutrition.", icon: "fa-leaf" },
    { title: "ISO Certified", desc: "Our kitchen maintains A+ hygiene ratings and undergoes regular safety audits.", icon: "fa-certificate" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-orange-100/40 to-amber-100/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/4 -left-20 w-60 h-60 bg-gradient-to-r from-blue-100/30 to-cyan-100/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-40 h-40 bg-gradient-to-r from-purple-100/30 to-pink-100/20 rounded-full blur-3xl"></div>
      </div>

      {/* Visual Hero Section with Parallax Effect */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/70 to-transparent z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1600"
            alt="Hostel Dining Hall"
            className="w-full h-full object-cover transform scale-105 animate-zoomIn"
          />
        </div>

        {/* Floating food icons */}
        <div className="absolute top-10 left-10 w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center animate-float">
          <i className="fas fa-burger text-white/80 text-2xl"></i>
        </div>
        <div className="absolute top-32 right-20 w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center animate-float-delayed">
          <i className="fas fa-pizza-slice text-white/80 text-xl"></i>
        </div>
        <div className="absolute bottom-32 left-1/4 w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center animate-float">
          <i className="fas fa-mug-hot text-white/80 text-2xl"></i>
        </div>

        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full text-xs font-bold uppercase tracking-widest mb-6 animate-slideIn">
              <i className="fas fa-utensils"></i>
              <span>Dining & Nutrition</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight animate-fadeIn">
              A Taste of Home in Every <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Meal.</span>
            </h1>
            <p className="text-xl text-slate-200/90 mb-10 max-w-xl animate-fadeInDelay">
              Clean, hygienic, and affordable student dining designed for healthy living and great community interactions.
            </p>
            <div className="flex flex-wrap gap-4 animate-fadeInDelay2">
              <button
                onClick={() => {
                  const el = document.getElementById('menu-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl relative overflow-hidden"
              >
                <span className="relative z-10">View Weekly Menu</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-white -z-0"></div>
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500 -z-10"></div>
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="group px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/30 rounded-2xl font-bold hover:scale-105 transition-all duration-300 relative overflow-hidden"
              >
                <span className="relative z-10">Contact Manager</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Summary with Glass Morphism */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {mealTimings.map((meal, idx) => (
            <div
              key={idx}
              className={`bg-white/80 backdrop-blur-lg p-6 rounded-3xl shadow-2xl border border-white/20 hover:scale-105 transition-all duration-500 animate-slideUp delay-${idx * 100} group cursor-pointer`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-14 h-14 ${meal.color} text-white rounded-2xl flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <i className={`fas ${meal.icon}`}></i>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{meal.type}</p>
                  <p className="text-lg font-bold text-slate-800">{meal.time}</p>
                </div>
                <i className="fas fa-chevron-right text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all"></i>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

        {/* Weekly Menu Section */}
        <section id="menu-section" className="mb-32 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-2 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">Weekly Menu Highlights</h2>
              <p className="text-slate-600">Explore our diverse and nutritious menu rotation.</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg p-1.5">
              <div className="flex flex-wrap gap-1">
                {Object.keys(menu).map(day => (
                  <button
                    key={day}
                    onClick={() => setActiveDay(day)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 relative overflow-hidden ${activeDay === day
                      ? 'text-white shadow-lg'
                      : 'text-slate-600 hover:text-slate-900'
                      }`}
                  >
                    {activeDay === day && (
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 -z-10"></div>
                    )}
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-gradient-to-br from-white to-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] animate-slideInRight delay-100">
              <div className="relative">
                <div className="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full animate-pulse"></div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-50 to-amber-50 text-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <i className="fas fa-sun text-lg"></i>
                  </div>
                  <h4 className="text-xl font-bold text-slate-800">Breakfast</h4>
                </div>
              </div>
              <p className="text-slate-700 text-lg leading-relaxed mb-6 min-h-[4rem]">{(menu as any)[activeDay].breakfast}</p>
              <div className="pt-6 border-t border-slate-100 text-sm text-slate-500 font-medium flex items-center justify-between">
                <span>Includes Tea/Coffee & Milk</span>
                <i className="fas fa-arrow-right text-slate-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all"></i>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-blue-50/50 to-white p-8 rounded-[2.5rem] border border-blue-100 shadow-xl shadow-blue-500/10 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-[1.02] animate-slideInRight delay-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <span className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg text-xs font-extrabold uppercase tracking-widest animate-pulse">
                  Main Meal
                </span>
              </div>
              <div className="relative">
                <div className="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse"></div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-cyan-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <i className="fas fa-bowl-rice text-lg"></i>
                  </div>
                  <h4 className="text-xl font-bold text-slate-800">Lunch</h4>
                </div>
              </div>
              <p className="text-slate-700 text-lg leading-relaxed mb-6 min-h-[4rem]">{(menu as any)[activeDay].lunch}</p>
              <div className="pt-6 border-t border-blue-100 text-sm text-slate-500 font-medium flex items-center justify-between">
                <span>Unlimited Dal, Rice & Chapatis</span>
                <i className="fas fa-arrow-right text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all"></i>
              </div>
            </div>

            <div className="group bg-gradient-to-br from-purple-50/50 to-white p-8 rounded-[2.5rem] border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] animate-slideInRight delay-300">
              <div className="relative">
                <div className="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-50 to-pink-50 text-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <i className="fas fa-moon text-lg"></i>
                  </div>
                  <h4 className="text-xl font-bold text-slate-800">Dinner</h4>
                </div>
              </div>
              <p className="text-slate-700 text-lg leading-relaxed mb-6 min-h-[4rem]">{(menu as any)[activeDay].dinner}</p>
              <div className="pt-6 border-t border-slate-100 text-sm text-slate-500 font-medium flex items-center justify-between">
                <span>Healthy balanced portions</span>
                <i className="fas fa-arrow-right text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all"></i>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery & Atmosphere Section */}
        <section className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="group overflow-hidden rounded-3xl shadow-2xl transform hover:-translate-y-1 transition-all duration-500">
                  <img
                    src="public/images/canteen/meal1.webp"
                    alt="Fresh Meals"
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                </div>
                <div className="group overflow-hidden rounded-3xl shadow-2xl transform hover:-translate-y-1 transition-all duration-500">
                  <img
                    src="public/images/canteen/dining1.jpg"
                    alt="Dining Hall Space"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                </div>
              </div>
              <div className="space-y-6 pt-12">
                <div className="group overflow-hidden rounded-3xl shadow-2xl transform hover:-translate-y-1 transition-all duration-500">
                  <img
                    src="public/images/canteen/students.webp"
                    alt="Students Dining"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                </div>
                <div className="group overflow-hidden rounded-3xl shadow-2xl transform hover:-translate-y-1 transition-all duration-500">
                  <img
                    src="public/images/canteen/clean.webp"
                    alt="Clean Canteen"
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-slate-900 mb-6 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                Excellence in Every Aspect
              </h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                We believe that good food is the foundation of a successful student life. Our canteen offers
                a realistic home-away-from-home experience with natural lighting, modern Indian interiors,
                and a clean environment where students can truly relax while they eat.
              </p>
              <div className="space-y-8">
                {hygieneFeatures.map((f, i) => (
                  <div
                    key={i}
                    className="group flex space-x-6 bg-white/50 backdrop-blur-sm p-4 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 cursor-pointer"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-sm border border-blue-100 flex items-center justify-center text-blue-600 text-2xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      <i className={`fas ${f.icon}`}></i>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-800 mb-2 text-lg">{f.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed group-hover:text-slate-600 transition-colors">{f.desc}</p>
                    </div>
                    <i className="fas fa-chevron-right text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all self-center"></i>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Canteen Rules CTA with Glow Effect */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-900/80 to-slate-900 rounded-[3.5rem] p-12 md:p-20 text-center relative overflow-hidden group animate-fadeIn">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 via-cyan-600/20 to-purple-600/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-[3.5rem] blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-700"></div>

          {/* Animated floating elements */}
          <div className="absolute top-10 left-10 w-8 h-8 border-2 border-white/20 rounded-full animate-spin-slow"></div>
          <div className="absolute bottom-10 right-10 w-6 h-6 border-2 border-white/20 rounded-full animate-spin-slow-reverse"></div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Canteen <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Guidelines</span>
            </h2>
            <p className="text-slate-300/90 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
              To maintain our high standards of hygiene and service, we request all students
              to follow the dining hall protocols.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button
                onClick={() => onNavigate('facility-rules')}
                className="group px-12 py-5 bg-gradient-to-r from-white to-slate-100 text-slate-900 rounded-2xl font-bold hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-3xl relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <i className="fas fa-clipboard-list"></i>
                  View Canteen Rules
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="group px-12 py-5 bg-white/10 backdrop-blur-md text-white rounded-2xl font-bold hover:scale-105 transition-all duration-300 border border-white/30 hover:border-white/50 relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <i className="fas fa-flag"></i>
                  Report an Issue
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add these animations to your global CSS or Tailwind config */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes zoomIn {
          from { transform: scale(1); }
          to { transform: scale(1.05); }
        }
        @keyframes slideIn {
          from { transform: translateX(-20px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(20px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 5s ease-in-out infinite 1s;
        }
        .animate-zoomIn {
          animation: zoomIn 20s ease-out forwards;
        }
        .animate-slideIn {
          animation: slideIn 1s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.6s ease-out;
        }
        .animate-slideInRight {
          animation: slideInRight 0.6s ease-out;
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }
        .animate-fadeInDelay {
          animation: fadeIn 1s ease-out 0.3s both;
        }
        .animate-fadeInDelay2 {
          animation: fadeIn 1s ease-out 0.6s both;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 25s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Canteen;