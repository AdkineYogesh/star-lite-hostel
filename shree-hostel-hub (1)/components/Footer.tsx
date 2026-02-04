import React, { useState, useEffect } from 'react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);
  const [logoPulse, setLogoPulse] = useState<boolean>(true);

  // Logo pulse animation
  useEffect(() => {
    const interval = setInterval(() => {
      setLogoPulse(prev => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Update time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const time = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
      });
      setCurrentTime(time);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-black text-slate-400 py-16 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Live status bar */}
        <div className="flex items-center justify-center mb-8 text-sm">
          <div className="flex items-center space-x-4 px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-full border border-slate-700/50">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Live</span>
            </div>
            <div className="w-px h-4 bg-slate-700"></div>
            <div className="flex items-center space-x-2">
              <i className="fas fa-clock text-cyan-400"></i>
              <span>{currentTime}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            {/* Animated Logo */}
            <div className="flex items-center space-x-2 mb-6 cursor-pointer group"
                 onClick={() => onNavigate('home')}>
              <div className="relative">
                <div 
                  className={`w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 
                    rounded-lg flex items-center justify-center text-white text-lg shadow-lg
                    transition-all duration-700 group-hover:rotate-[360deg] group-hover:scale-110
                    ${logoPulse ? 'animate-pulse' : ''}`}
                  style={{
                    boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)'
                  }}
                >
                  <i className="fas fa-hotel"></i>
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 
                  rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tighter text-white hidden sm:block">
                  STAR<span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    LITE
                  </span>
                </span>
                <span className="text-xs text-slate-500 mt-1 animate-pulse">
                  Digital Management System
                </span>
              </div>
            </div>

            <p className="max-w-sm mb-8 leading-relaxed bg-slate-800/20 backdrop-blur-sm p-4 rounded-lg 
              border border-slate-700/30 hover:border-slate-600/50 transition-all duration-300">
              Leading the way in digital hostel administration. Providing smart management solutions 
              for a better, safer, and more connected residential experience.
            </p>

            {/* Enhanced Social Icons */}
            <div className="flex space-x-4">
              {['instagram', 'whatsapp', 'twitter', 'youtube', 'linkedin'].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="relative group"
                  onMouseEnter={() => setHoveredSocial(platform)}
                  onMouseLeave={() => setHoveredSocial(null)}
                >
                  <div className={`w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center
                    transition-all duration-300 ${getSocialHoverClass(platform)}
                    ${hoveredSocial === platform ? 'scale-110 shadow-lg' : ''}`}
                    style={{
                      transform: hoveredSocial === platform ? 'translateY(-2px)' : 'none'
                    }}
                  >
                    <i className={`fab fa-${platform} ${getSocialIconClass(platform, hoveredSocial)}`}></i>
                  </div>
                  <div className={`absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-800 
                    text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 
                    transition-opacity duration-200 whitespace-nowrap pointer-events-none`}>
                    {platform.charAt(0).toUpperCase() + platform.slice(1)}
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2
                      w-2 h-2 bg-slate-800 rotate-45"></div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation with hover effects */}
          <div>
            <h4 className="text-white font-bold mb-6 flex items-center">
              <i className="fas fa-compass mr-2 text-cyan-400 animate-spin-slow"></i>
              Navigation
            </h4>
            <ul className="space-y-4 text-sm">
              {['home', 'projects', 'canteen', 'login'].map((page) => (
                <li key={page}>
                  <button 
                    onClick={() => onNavigate(page)}
                    className="flex items-center justify-between w-full text-left py-2 px-3 rounded-lg
                      hover:bg-slate-800/50 hover:text-white transition-all duration-300 group
                      hover:translate-x-2"
                  >
                    <span className="flex items-center">
                      <i className={`fas fa-${getPageIcon(page)} w-5 mr-3 text-slate-500 
                        group-hover:text-cyan-400 transition-colors`}></i>
                      {getPageLabel(page)}
                    </span>
                    <i className="fas fa-chevron-right text-xs opacity-0 -translate-x-2 
                      group-hover:opacity-100 group-hover:translate-x-0 transition-all"></i>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Help & Support with animations */}
          <div>
            <h4 className="text-white font-bold mb-6 flex items-center">
              <i className="fas fa-life-ring mr-2 text-purple-400 animate-bounce-slow"></i>
              Help & Support
            </h4>
            <ul className="space-y-4 text-sm">
              {['documentation', 'facility-rules', 'contact', 'complaints'].map((page) => (
                <li key={page}>
                  <button 
                    onClick={() => onNavigate(page)}
                    className="flex items-center justify-between w-full text-left py-2 px-3 rounded-lg
                      hover:bg-slate-800/50 hover:text-white transition-all duration-300 group"
                  >
                    <span className="flex items-center">
                      <i className={`fas fa-${getSupportIcon(page)} w-5 mr-3 text-slate-500 
                        group-hover:text-purple-400 transition-colors`}></i>
                      {getSupportLabel(page)}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full animate-pulse
                      ${getSupportStatusColor(page)}`}>
                      ●
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Animated bottom border */}
        <div className="relative pt-8">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent 
            via-slate-700 to-transparent"></div>
          <div className="flex flex-col md:flex-row justify-between items-center text-xs">
            <p className="mb-4 md:mb-0 animate-fade-in">
              © 2024 SHREE HOSTEL Management System. All rights reserved.
            </p>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full animate-pulse"></div>
              <p>Built for <span className="text-cyan-400 animate-pulse">Modern Living</span></p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Helper functions for icons and labels
const getPageIcon = (page: string): string => {
  const icons: { [key: string]: string } = {
    home: 'home',
    projects: 'cogs',
    canteen: 'utensils',
    login: 'lock'
  };
  return icons[page] || 'circle';
};

const getPageLabel = (page: string): string => {
  const labels: { [key: string]: string } = {
    home: 'Home',
    projects: 'Management Modules',
    canteen: 'Shree Canteen',
    login: 'Admin Portal'
  };
  return labels[page] || page;
};

const getSupportIcon = (page: string): string => {
  const icons: { [key: string]: string } = {
    documentation: 'book',
    'facility-rules': 'clipboard-list',
    contact: 'headset',
    complaints: 'exclamation-triangle'
  };
  return icons[page] || 'question-circle';
};

const getSupportLabel = (page: string): string => {
  const labels: { [key: string]: string } = {
    documentation: 'User Documentation',
    'facility-rules': 'Facility Rules',
    contact: 'Contact Office',
    complaints: 'Complaints Hub'
  };
  return labels[page] || page;
};

const getSupportStatusColor = (page: string): string => {
  const colors: { [key: string]: string } = {
    documentation: 'bg-green-500/20 text-green-400',
    'facility-rules': 'bg-yellow-500/20 text-yellow-400',
    contact: 'bg-blue-500/20 text-blue-400',
    complaints: 'bg-red-500/20 text-red-400'
  };
  return colors[page] || 'bg-gray-500/20 text-gray-400';
};

const getSocialHoverClass = (platform: string): string => {
  const classes: { [key: string]: string } = {
    instagram: 'hover:bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600',
    whatsapp: 'hover:bg-green-500',
    twitter: 'hover:bg-sky-500',
    youtube: 'hover:bg-red-600',
    linkedin: 'hover:bg-blue-600'
  };
  return classes[platform] || 'hover:bg-slate-700';
};

const getSocialIconClass = (platform: string, hovered: string | null): string => {
  const base = 'text-slate-400 transition-colors';
  return hovered === platform ? 'text-white' : base;
};

export default Footer;