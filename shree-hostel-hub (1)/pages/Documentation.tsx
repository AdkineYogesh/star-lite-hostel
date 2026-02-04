
import React, { useState, useEffect } from 'react';


type DocumentationProps = {
  onNavigate: (page: string) => void;
};

const Documentation: React.FC<DocumentationProps> = ({ onNavigate }) => {


  const [activeSection, setActiveSection] = useState('introduction');
  const [isVisible, setIsVisible] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    
    // Declare timer variable
    let scrollTimer: NodeJS.Timeout;
    
    // Handle scroll for active section highlighting
    const handleScroll = () => {
      setIsScrolling(true);
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => setIsScrolling(false), 150);

      const sections = document.querySelectorAll('section[id]');
      let current = '';
      
      sections.forEach(section => {
        const sectionElement = section as HTMLElement;
        const sectionTop = sectionElement.offsetTop;
        const sectionHeight = sectionElement.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
          current = section.getAttribute('id') || '';
        }
      });
      
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimer);
    };
  }, []);

  const sections = [
    { 
      id: 'introduction', 
      title: 'Introduction', 
      icon: 'fa-book-open',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      id: 'setup', 
      title: 'Getting Started', 
      icon: 'fa-rocket',
      color: 'from-orange-500 to-amber-500'
    },
    { 
      id: 'admin', 
      title: 'Admin Guide', 
      icon: 'fa-user-cog',
      color: 'from-purple-500 to-pink-500'
    },
    { 
      id: 'content', 
      title: 'Facility Management', 
      icon: 'fa-edit',
      color: 'from-emerald-500 to-teal-500'
    },
    { 
      id: 'security', 
      title: 'Digital Safety', 
      icon: 'fa-shield-alt',
      color: 'from-red-500 to-rose-500'
    },
    { 
      id: 'troubleshooting', 
      title: 'Troubleshooting', 
      icon: 'fa-bug',
      color: 'from-slate-600 to-gray-600'
    },
  ];

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      question: "QR Attendance scanner is not working?",
      answer: "Ensure your device camera permissions are granted. Try refreshing the page or cleaning the lens. Also check if your camera is being used by another application."
    },
    {
      question: "How to reset admin password?",
      answer: "Contact system administrator for password reset. Temporary access can be granted via SMS OTP verification."
    },
    {
      question: "Room allocation system showing error?",
      answer: "Clear browser cache and cookies, then reload. If issue persists, check your internet connection and try again."
    },
    {
      question: "How to generate monthly reports?",
      answer: "Navigate to Reports section in Admin Panel, select date range, and click 'Generate Report'. PDF export available."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-cyan-200/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-200/20 to-pink-200/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-60 h-60 bg-gradient-to-r from-emerald-200/20 to-teal-200/10 rounded-full blur-3xl"></div>
      </div>

      {/* Floating Code Elements */}
      <div className="absolute top-20 left-10 w-8 h-8 border-2 border-blue-500/20 rounded-lg"></div>
      <div className="absolute top-40 right-20 w-6 h-6 border-2 border-purple-500/20 rounded-lg"></div>
      <div className="absolute bottom-60 left-1/4 w-4 h-4 border-2 border-cyan-500/20 rounded-full"></div>

      {/* Header */}
      <div className="relative bg-gradient-to-br from-slate-900 via-blue-900/90 to-slate-900 border-b border-white/10 py-20 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />
        
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600/30 to-cyan-600/30 backdrop-blur-md border border-blue-500/40 rounded-full text-blue-200 text-xs font-bold uppercase tracking-widest mb-8">
              <i className="fas fa-code"></i>
              <span>Technical Documentation</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">SHREE HOSTEL</span>
              <span className="block mt-2">Documentation Hub</span>
            </h1>
            
            <p className="text-xl text-slate-300/90 leading-relaxed mb-8 max-w-3xl">
              Comprehensive guides for managing the SHREE HOSTEL digital ecosystem. 
              Learn how to utilize our smart modules for residents and staff.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
              <span className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full">
                <i className="fas fa-clock text-blue-400"></i>
                Last Updated: Today
              </span>
              <span className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full">
                <i className="fas fa-shield-alt text-green-400"></i>
                Version: 4.2.1
              </span>
              <span className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full">
                <i className="fas fa-book text-purple-400"></i>
                6 Sections
              </span>
            </div>
          </div>
        </div>
        
        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg className="relative w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path 
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
              className="fill-white" 
              opacity="0.25"
            />
            <path 
              d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" 
              className="fill-white" 
              opacity="0.5"
            />
            <path 
              d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" 
              className="fill-white"
            />
          </svg>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Floating Sidebar Nav */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className={`sticky top-28 transition-transform duration-300 ${isScrolling ? 'scale-95' : 'scale-100'}`}>
              {/* Mobile Navigation (Hidden on Desktop) */}
              <div className="lg:hidden mb-8">
                <div className="flex overflow-x-auto pb-4 space-x-2">
                  {sections.map(section => (
                    <button
                      key={section.id}
                      onClick={() => scrollTo(section.id)}
                      className={`flex-shrink-0 px-4 py-3 rounded-2xl font-medium transition-all duration-300 flex items-center space-x-2 ${
                        activeSection === section.id 
                        ? 'text-white shadow-lg' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                      }`}
                    >
                      {activeSection === section.id && (
                        <div className={`absolute inset-0 bg-gradient-to-r ${section.color} rounded-2xl -z-10`}></div>
                      )}
                      <i className={`fas ${section.icon} text-sm`}></i>
                      <span>{section.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden lg:block">
                <div className="p-1 bg-gradient-to-br from-white/80 to-white/50 backdrop-blur-lg rounded-3xl border border-white/30 shadow-xl">
                  <div className="p-4 border-b border-white/20">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center">
                      <i className="fas fa-stream mr-2"></i>
                      Documentation Index
                    </h3>
                  </div>
                  
                  <nav className="p-4 space-y-2">
                    {sections.map(section => (
                      <button
                        key={section.id}
                        onClick={() => scrollTo(section.id)}
                        className={`relative w-full px-4 py-4 text-left rounded-xl transition-all duration-300 group ${
                          activeSection === section.id 
                          ? 'text-white shadow-lg' 
                          : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                        }`}
                      >
                        {activeSection === section.id && (
                          <>
                            <div className={`absolute inset-0 bg-gradient-to-r ${section.color} rounded-xl -z-10`}></div>
                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
                          </>
                        )}
                        
                        <div className="flex items-center space-x-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${
                            activeSection === section.id 
                            ? 'bg-white/20 text-white' 
                            : 'bg-white text-slate-600'
                          }`}>
                            <i className={`fas ${section.icon} text-lg`}></i>
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-sm">{section.title}</div>
                            <div className="text-xs opacity-60 mt-1">Click to navigate</div>
                          </div>
                          <i className={`fas fa-chevron-right text-xs transition-transform duration-300 ${
                            activeSection === section.id ? 'translate-x-1' : 'group-hover:translate-x-1'
                          }`}></i>
                        </div>
                        
                        {/* Progress indicator */}
                        {activeSection === section.id && (
                          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-white/50 to-transparent rounded-b-xl"></div>
                        )}
                      </button>
                    ))}
                  </nav>
                  
                  {/* Quick Stats */}
                  <div className="p-4 border-t border-white/20">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2 bg-blue-50/50 rounded-lg">
                        <div className="text-sm font-bold text-blue-600">6</div>
                        <div className="text-[10px] text-blue-400">Sections</div>
                      </div>
                      <div className="p-2 bg-emerald-50/50 rounded-lg">
                        <div className="text-sm font-bold text-emerald-600">24</div>
                        <div className="text-[10px] text-emerald-400">Topics</div>
                      </div>
                      <div className="p-2 bg-purple-50/50 rounded-lg">
                        <div className="text-sm font-bold text-purple-600">4</div>
                        <div className="text-[10px] text-purple-400">FAQs</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Content Area */}
          <article className="flex-grow max-w-4xl">
            {/* Introduction Section */}
            <section 
              id="introduction" 
              className="mb-20 scroll-mt-32"
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative bg-white/80 backdrop-blur-sm p-10 rounded-3xl border border-white/50 shadow-xl">
                  <div className="flex items-center mb-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-2xl mr-6">
                      <i className="fas fa-book-open"></i>
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900">Introduction</h2>
                      <p className="text-slate-500 mt-2">Welcome to SHREE HOSTEL Documentation</p>
                    </div>
                  </div>
                  
                  <div className="prose prose-slate max-w-none">
                    <p className="text-lg text-slate-600 leading-relaxed mb-6">
                      <span className="font-bold text-slate-900">SHREE HOSTEL Hub</span> is an advanced management platform designed to automate residential workflows. From smart attendance to digital fee collection, this system ensures a frictionless experience for both hostel administrators and residents.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                      <div className="bg-gradient-to-br from-blue-50 to-cyan-50/50 p-6 rounded-2xl border border-blue-100 group/card hover:-translate-y-1 transition-all duration-300">
                        <div className="flex items-center mb-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white mr-4">
                            <i className="fas fa-cogs"></i>
                          </div>
                          <h4 className="font-bold text-slate-800 text-lg">Management Modules</h4>
                        </div>
                        <ul className="space-y-3">
                          {['Room Allocation Engine', 'Digital Attendance Tracker', 'Automated Mess Billing', 'Gemini AI Resident Support'].map((item, i) => (
                            <li key={i} className="flex items-center text-sm text-slate-600 group/item">
                              <div className="w-5 h-5 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs mr-3 group-hover/item:scale-110 transition-transform">
                                <i className="fas fa-check"></i>
                              </div>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="bg-gradient-to-br from-purple-50 to-pink-50/50 p-6 rounded-2xl border border-purple-100 group/card hover:-translate-y-1 transition-all duration-300">
                        <div className="flex items-center mb-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white mr-4">
                            <i className="fas fa-server"></i>
                          </div>
                          <h4 className="font-bold text-slate-800 text-lg">Infrastructure</h4>
                        </div>
                        <ul className="space-y-3">
                          {['Real-time Data Sync', 'Mobile-Responsive Web App', 'Secure Resident Databases', 'Instant SMS Notifications'].map((item, i) => (
                            <li key={i} className="flex items-center text-sm text-slate-600 group/item">
                              <div className="w-5 h-5 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs mr-3 group-hover/item:scale-110 transition-transform">
                                <i className="fas fa-check"></i>
                              </div>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Getting Started Section */}
            <section 
              id="setup" 
              className="mb-20 scroll-mt-32"
            >
              <div className="relative bg-gradient-to-br from-white to-orange-50/30 p-10 rounded-3xl border border-orange-100 shadow-xl">
                <div className="flex items-center mb-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center text-white text-2xl mr-6">
                    <i className="fas fa-rocket"></i>
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900">Getting Started</h2>
                    <p className="text-slate-500 mt-2">Initial setup instructions for hostel staff and system admins</p>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                  <i className="fas fa-list-check mr-3 text-orange-500"></i>
                  System Requirements
                </h3>
                
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 mb-8 group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-amber-500"></div>
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-amber-600 rounded-xl flex items-center justify-center text-white mr-4">
                      <i className="fas fa-terminal"></i>
                    </div>
                    <h4 className="text-lg font-bold text-white">Technical Requirements</h4>
                  </div>
                  <pre className="text-slate-300 font-mono text-sm space-y-2">
                    <code className="flex items-center">
                      <span className="text-cyan-400">→</span>
                      <span className="ml-3">Modern Web Browser (Chrome, Safari, Edge)</span>
                    </code>
                    <code className="flex items-center">
                      <span className="text-cyan-400">→</span>
                      <span className="ml-3">Stable Internet Connection (10+ Mbps)</span>
                    </code>
                    <code className="flex items-center">
                      <span className="text-cyan-400">→</span>
                      <span className="ml-3">Authorized Admin Access Token</span>
                    </code>
                    <code className="flex items-center">
                      <span className="text-cyan-400">→</span>
                      <span className="ml-3">Biometric Hardware (Optional for Attendance)</span>
                    </code>
                  </pre>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl border border-blue-100">
                    <h4 className="font-bold text-slate-800 mb-3 flex items-center">
                      <i className="fas fa-desktop mr-2 text-blue-500"></i>
                      Hardware Requirements
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-600">
                      <li>• Computer/Laptop with 8GB RAM</li>
                      <li>• Webcam for QR Scanning</li>
                      <li>• Printer for Reports</li>
                      <li>• Backup Storage Device</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl border border-emerald-100">
                    <h4 className="font-bold text-slate-800 mb-3 flex items-center">
                      <i className="fas fa-user-shield mr-2 text-emerald-500"></i>
                      Access Requirements
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-600">
                      <li>• Authorized Email ID</li>
                      <li>• Employee ID Verification</li>
                      <li>• Admin Approval</li>
                      <li>• 2FA Setup Complete</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Admin Guide Section */}
            <section 
              id="admin" 
              className="mb-20 scroll-mt-32"
            >
              <div className="relative bg-gradient-to-br from-white to-purple-50/30 p-10 rounded-3xl border border-purple-100 shadow-xl">
                <div className="flex items-center mb-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-2xl mr-6">
                    <i className="fas fa-user-cog"></i>
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900">Admin Guide</h2>
                    <p className="text-slate-500 mt-2">Access the Admin Portal to manage daily operations</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-blue-500/10 via-blue-400/10 to-cyan-500/10 border-l-4 border-blue-500 p-6 rounded-r-2xl group hover:border-blue-600 transition-all duration-300">
                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white mr-4 flex-shrink-0">
                        <i className="fas fa-key"></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-blue-800 mb-2 text-lg">Login Credentials</h4>
                        <p className="text-blue-700/90">
                          Use your provided SHREE HOSTEL employee ID to sign in. Default admin access is granted to authorized office personnel only. Password reset requests must be approved by senior administration.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="font-bold text-slate-800 mb-3 flex items-center">
                        <i className="fas fa-chart-line mr-2 text-green-500"></i>
                        Dashboard Overview
                      </h4>
                      <p className="text-sm text-slate-600">Monitor real-time occupancy, pending fees, and maintenance requests from the admin dashboard.</p>
                    </div>
                    
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="font-bold text-slate-800 mb-3 flex items-center">
                        <i className="fas fa-users mr-2 text-purple-500"></i>
                        User Management
                      </h4>
                      <p className="text-sm text-slate-600">Add, edit, or deactivate resident accounts. Manage staff permissions and access levels.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Facility Management Section */}
            <section 
              id="content" 
              className="mb-20 scroll-mt-32"
            >
              <div className="relative bg-gradient-to-br from-white to-emerald-50/30 p-10 rounded-3xl border border-emerald-100 shadow-xl">
                <div className="flex items-center mb-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center text-white text-2xl mr-6">
                    <i className="fas fa-edit"></i>
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900">Facility Management</h2>
                    <p className="text-slate-500 mt-2">Managing residents and hostel facilities efficiently</p>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-800 mb-6">Managing Residents</h3>
                <p className="text-slate-600 mb-6">The Resident Module allows for full lifecycle management of hostel stay from admission to checkout.</p>
                
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50/50 border border-emerald-100 p-6 rounded-2xl mb-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { icon: 'fa-user-plus', title: 'Online Admission', desc: 'Digital onboarding for new residents', color: 'text-emerald-600' },
                      { icon: 'fa-exchange-alt', title: 'Room Swapping', desc: 'Managed requests for room changes', color: 'text-blue-600' },
                      { icon: 'fa-sign-out-alt', title: 'Exit Formalities', desc: 'Automated clearance for outgoing students', color: 'text-amber-600' }
                    ].map((item, i) => (
                      <div key={i} className="text-center group">
                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                          <i className={`fas ${item.icon} ${item.color}`}></i>
                        </div>
                        <h4 className="font-bold text-slate-800 mb-1">{item.title}</h4>
                        <p className="text-sm text-slate-500">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-slate-50 rounded-2xl p-6">
                  <h4 className="font-bold text-slate-800 mb-4 flex items-center">
                    <i className="fas fa-lightbulb mr-2 text-amber-500"></i>
                    Pro Tips
                  </h4>
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex items-start">
                      <span className="w-6 h-6 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-xs mr-3 flex-shrink-0">1</span>
                      Use bulk upload feature for mass admissions during start of semester
                    </li>
                    <li className="flex items-start">
                      <span className="w-6 h-6 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-xs mr-3 flex-shrink-0">2</span>
                      Generate monthly occupancy reports for better resource planning
                    </li>
                    <li className="flex items-start">
                      <span className="w-6 h-6 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-xs mr-3 flex-shrink-0">3</span>
                      Set up automated reminders for pending fee payments
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Digital Safety Section */}
            <section 
              id="security" 
              className="mb-20 scroll-mt-32"
            >
              <div className="relative bg-gradient-to-br from-white to-red-50/30 p-10 rounded-3xl border border-red-100 shadow-xl">
                <div className="flex items-center mb-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-rose-500 rounded-2xl flex items-center justify-center text-white text-2xl mr-6">
                    <i className="fas fa-shield-alt"></i>
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900">Digital Safety</h2>
                    <p className="text-slate-500 mt-2">Our commitment to resident privacy and data protection</p>
                  </div>
                </div>
                
                <p className="text-slate-600 mb-8">We implement enterprise-grade security measures to protect sensitive resident data and ensure compliance with privacy regulations.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { icon: 'fa-user-lock', title: 'Private Records', desc: 'All resident data is encrypted and stored securely', color: 'from-red-500 to-rose-500' },
                    { icon: 'fa-database', title: 'Data Backup', desc: 'Automatic daily backups to secure cloud storage', color: 'from-blue-500 to-cyan-500' },
                    { icon: 'fa-firewall', title: 'Network Security', desc: 'Protected by enterprise-grade firewalls', color: 'from-purple-500 to-pink-500' },
                    { icon: 'fa-audit', title: 'Compliance', desc: 'Regular security audits and penetration testing', color: 'from-emerald-500 to-teal-500' }
                  ].map((item, i) => (
                    <div key={i} className="flex space-x-4 p-4 bg-white/50 rounded-2xl border border-white hover:border-slate-200 transition-all group hover:-translate-y-1">
                      <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center text-white text-lg flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        <i className={`fas ${item.icon}`}></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800">{item.title}</h4>
                        <p className="text-sm text-slate-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Troubleshooting Section */}
            <section 
              id="troubleshooting" 
              className="mb-20 scroll-mt-32"
            >
              <div className="relative bg-gradient-to-br from-white to-slate-50 p-10 rounded-3xl border border-slate-100 shadow-xl">
                <div className="flex items-center mb-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-slate-600 to-gray-600 rounded-2xl flex items-center justify-center text-white text-2xl mr-6">
                    <i className="fas fa-bug"></i>
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900">Troubleshooting</h2>
                    <p className="text-slate-500 mt-2">Common issues and their solutions</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {faqs.map((faq, i) => (
                    <div 
                      key={i} 
                      className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1"
                    >
                      <div className="flex items-start">
                        <div className="w-10 h-10 bg-gradient-to-br from-slate-600 to-gray-600 rounded-xl flex items-center justify-center text-white mr-4 flex-shrink-0 group-hover:scale-110 transition-transform">
                          <i className="fas fa-question"></i>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-slate-800 mb-3 text-lg">{faq.question}</h4>
                          <div className="pl-6 border-l-2 border-slate-200">
                            <p className="text-slate-600">{faq.answer}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Contact Support */}
                <div className="mt-12 p-8 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-3xl text-center">
                  <h3 className="text-xl font-bold text-slate-800 mb-4">Still Need Help?</h3>
                  <p className="text-slate-600 mb-6">Our technical support team is available 24/7 to assist you.</p>

                  <button 
                      onClick={() => onNavigate('contact')}
                 
                  
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-lg">
                    <i className="fas fa-headset mr-2"></i>
                    Contact Support
                  </button>

                </div>
              </div>
            </section>
          </article>
        </div>
      </div>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(-15px) translateX(10px); }
          66% { transform: translateY(10px) translateX(-10px); }
        }
        @keyframes float-slow-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(10px) translateX(-15px); }
          66% { transform: translateY(-10px) translateX(15px); }
        }
        @keyframes slideIn {
          from { transform: translateX(-20px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </div>
  );
};

export default Documentation;