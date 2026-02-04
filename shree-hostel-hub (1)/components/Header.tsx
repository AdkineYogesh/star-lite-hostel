import React, { useState, useEffect } from 'react';
import { User, UserRole } from '../types';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  user: User | null;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, user, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoPulse, setLogoPulse] = useState(false);
  const [activeHover, setActiveHover] = useState<string | null>(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Logo pulse animation
  useEffect(() => {
    const interval = setInterval(() => {
      setLogoPulse(prev => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { label: 'Home', value: 'home', icon: 'fa-home' },
    { label: 'Admission', value: 'admission', icon: 'fa-user-plus' },
    { label: 'Rooms', value: 'rooms', icon: 'fa-bed' },
    { label: 'Updates', value: 'projects', icon: 'fa-bell' },
    { label: 'Canteen', value: 'canteen', icon: 'fa-utensils' },
    { label: 'Docs', value: 'documentation', icon: 'fa-file-alt' },
  ];

  const navBtnClass = (active: boolean, value: string) => `
    relative px-5 py-3 rounded-xl text-sm font-bold transition-all duration-500
    hover:shadow-[0_8px_25px_rgba(59,130,246,0.3)] hover:-translate-y-1
    group overflow-hidden
    ${active 
      ? 'text-blue-600 bg-gradient-to-r from-blue-50 to-white shadow-[0_8px_20px_rgba(59,130,246,0.25)] scale-105' 
      : 'text-slate-600 hover:text-blue-600 bg-white'
    }
  `;

  return (
    <header className={`
      sticky top-0 z-50 transition-all duration-500
      ${scrolled 
        ? 'bg-white/90 backdrop-blur-xl shadow-2xl shadow-blue-500/5 border-b border-blue-100/50' 
        : 'bg-white border-b border-slate-100'
      }
    `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo with enhanced effects */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => onNavigate('home')}
            onMouseEnter={() => setActiveHover('logo')}
            onMouseLeave={() => setActiveHover(null)}
          >
            <div className="relative">
              <div 
                className={`
                  w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 
                  rounded-2xl flex items-center justify-center text-white text-2xl 
                  shadow-xl shadow-blue-500/30 transition-all duration-700 
                  group-hover:rotate-[360deg] group-hover:scale-110
                  ${logoPulse ? 'animate-pulse-slow' : ''}
                `}
                style={{
                  boxShadow: activeHover === 'logo' 
                    ? '0 0 40px rgba(99, 102, 241, 0.5)' 
                    : '0 8px 20px rgba(99, 102, 241, 0.3)'
                }}
              >
                <i className="fas fa-hotel"></i>
                
              </div>
              
              {/* Outer glow effect */}
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 
                rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tighter text-slate-800 hidden sm:block">
                STAR <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  LITE
                </span>
              </span>
              <span className="text-xs text-slate-500 mt-1 opacity-0 group-hover:opacity-100 
                transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                Digital Management
              </span>
            </div>
          </div>

          {/* Desktop Navigation with enhanced effects */}
          <nav className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => onNavigate(link.value)}
                onMouseEnter={() => setActiveHover(link.value)}
                onMouseLeave={() => setActiveHover(null)}
                className={navBtnClass(currentPage === link.value, link.value)}
              >
                {/* Animated background effect */}
                <div className={`absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 
                  translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000`}></div>
                
                {/* Icon with animation */}
                <i className={`fas ${link.icon} mr-2 transition-all duration-300 
                  ${currentPage === link.value ? 'text-blue-500 scale-110' : 'text-slate-400'}
                  group-hover:text-blue-500 group-hover:scale-110`}></i>
                
                {link.label}
                
                {/* Active indicator */}
                {currentPage === link.value && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 
                    w-8 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full 
                    animate-pulse"></div>
                )}
              </button>
            ))}
            
            {/* Admin Button with special effect */}
            {user?.role === UserRole.ADMIN && (
              <button
                onClick={() => onNavigate('admin')}
                onMouseEnter={() => setActiveHover('admin')}
                onMouseLeave={() => setActiveHover(null)}
                className="relative px-5 py-3 rounded-xl text-sm font-bold transition-all duration-300 
                  hover:shadow-[0_8px_25px_rgba(168,85,247,0.3)] hover:-translate-y-1
                  bg-gradient-to-r from-purple-50 to-white text-purple-600 
                  hover:from-purple-100 hover:to-white group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/10 to-purple-500/0 
                  translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <i className="fas fa-crown mr-2 animate-spin-slow"></i>
                Admin
              </button>
            )}

            {/* User section with enhanced effects */}
            {user ? (
              <div className="flex items-center space-x-4 pl-6 border-l border-slate-100 ml-4">
                <div className="flex items-center space-x-3 p-2 pr-5 bg-gradient-to-r from-white to-slate-50 
                  rounded-2xl border border-slate-100 hover:shadow-xl hover:border-blue-200 
                  transition-all duration-300 group cursor-pointer"
                  onClick={() => onNavigate('profile')}>
                  
                  {/* Avatar with glow effect */}
                  <div className="relative">
                    <img 
                      src={user.avatar || 'https://picsum.photos/200'} 
                      className="w-10 h-10 rounded-xl border-2 border-white shadow-lg 
                        group-hover:scale-110 transition-transform duration-300" 
                      alt="User" 
                    />
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/30 to-purple-500/30 
                      rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Online indicator */}
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 
                      rounded-full border-2 border-white animate-pulse"></div>
                  </div>
                  
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-slate-800 tracking-tight">
                      {user.name}
                    </span>
                    <span className="text-xs text-slate-500 font-medium capitalize">
                      {user.role.toLowerCase()}
                    </span>
                  </div>
                </div>
                
                {/* Logout button with enhanced effect */}
                <button 
                  onClick={onLogout}
                  className="relative px-4 py-2 text-xs font-bold text-red-500 hover:text-red-600 
                    uppercase tracking-widest transition-all duration-300 group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/5 to-red-500/0 
                    translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                  <i className="fas fa-sign-out-alt mr-2"></i>
                  Logout
                </button>
              </div>
            ) : (
              // Sign In button with enhanced 3D effect
              <button
                onClick={() => onNavigate('login')}
                onMouseEnter={() => setActiveHover('login')}
                onMouseLeave={() => setActiveHover(null)}
                className="relative ml-6 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 
                  text-white rounded-2xl text-sm font-black shadow-xl shadow-blue-500/30
                  hover:shadow-2xl hover:shadow-blue-500/40 hover:-translate-y-0.5
                  active:scale-95 transition-all duration-300 group overflow-hidden"
              >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                  translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                
                {/* 3D effect border */}
                <div className="absolute inset-0 rounded-2xl border border-white/20"></div>
                
                <i className="fas fa-sign-in-alt mr-2 animate-bounce-slow"></i>
                SIGN IN
              </button>
            )}
          </nav>

          {/* Mobile menu button with enhanced animation */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`
                p-3 rounded-2xl transition-all duration-300 relative
                ${isMobileMenuOpen 
                  ? 'bg-blue-50 text-blue-600 rotate-90' 
                  : 'text-slate-600 hover:bg-slate-50'
                }
              `}
            >
              <i className={`
                fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars-staggered'} 
                text-xl transition-all duration-500
                ${isMobileMenuOpen ? 'rotate-180 scale-110' : ''}
              `}></i>
              
              {/* Pulse effect when menu is closed */}
              {!isMobileMenuOpen && (
                <div className="absolute inset-0 rounded-2xl border-2 border-blue-500/20 animate-ping opacity-0"></div>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className={`
          md:hidden bg-gradient-to-b from-white to-blue-50/30 border-t border-slate-100 
          py-6 px-4 space-y-2 shadow-2xl animate-in slide-in-from-top-4 duration-500
          backdrop-blur-xl
        `}>
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => {
                onNavigate(link.value);
                setIsMobileMenuOpen(false);
              }}
              className={`
                flex items-center w-full text-left px-6 py-5 text-lg font-bold rounded-2xl 
                transition-all duration-300 transform hover:scale-[1.02] group
                ${currentPage === link.value 
                  ? 'bg-gradient-to-r from-blue-50 to-white text-blue-600 translate-x-3 shadow-lg' 
                  : 'text-slate-600 hover:bg-white hover:shadow-md'
                }
              `}
            >
              {/* Animated icon */}
              <div className={`
                w-10 h-10 rounded-xl flex items-center justify-center mr-4
                transition-all duration-300
                ${currentPage === link.value 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                  : 'bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-500'
                }
              `}>
                <i className={`fas ${link.icon} ${currentPage === link.value ? 'scale-110' : ''}`}></i>
              </div>
              
              {link.label}
              
              {/* Chevron indicator */}
              <i className={`
                fas fa-chevron-right ml-auto text-sm transition-all duration-300
                ${currentPage === link.value 
                  ? 'text-blue-500 opacity-100' 
                  : 'text-slate-300 opacity-0 group-hover:opacity-100'
                }
              `}></i>
            </button>
          ))}
          
          {/* User section in mobile */}
          {user ? (
            <>
              {/* Profile info */}
              <div className="mt-6 px-6 py-5 bg-gradient-to-r from-slate-50 to-white rounded-2xl border border-slate-100">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img 
                      src={user.avatar || 'https://picsum.photos/200'} 
                      className="w-14 h-14 rounded-2xl border-2 border-white shadow-lg" 
                      alt="User" 
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <div className="text-lg font-black text-slate-800">{user.name}</div>
                    <div className="text-sm text-slate-500 font-medium capitalize">{user.role.toLowerCase()}</div>
                  </div>
                </div>
              </div>
              
              Logout button
              <button
                onClick={() => {
                  onLogout();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full px-6 py-5 text-lg font-bold text-red-500 hover:bg-red-50 
                  rounded-2xl transition-all duration-300 flex items-center group mt-4"
              >
                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center mr-4 
                  group-hover:bg-red-200 transition-colors">
                  <i className="fas fa-sign-out-alt text-red-500"></i>
                </div>
                Logout
                <i className="fas fa-chevron-right ml-auto text-red-300 group-hover:text-red-400"></i>
              </button>
            </>
          ) : (
            // Mobile Sign In button
            <button
              onClick={() => {
                onNavigate('login');
                setIsMobileMenuOpen(false);
              }}
              className="w-full px-6 py-5 mt-6 text-lg font-black text-white 
                bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl 
                shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40
                transition-all duration-300 active:scale-95 flex items-center justify-center"
            >
              <i className="fas fa-sign-in-alt mr-3 animate-bounce"></i>
              Sign In Now
            </button>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;



