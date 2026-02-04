import React, { useState, useEffect } from 'react';
import { Project } from '../types';


interface ProjectsProps {
  projects: Project[];
  onNavigate: (page: string) => void;
}

const Projects: React.FC<ProjectsProps> = ({ projects, onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filteredProjects = projects.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const hostelImages = [
    'public/images/projects/home/rum.webp',
    'public/images/projects/home/atendance.webp',
    'public/images/projects/home/finance.webp',
    'public/images/projects/home/dining-area.webp',
    'public/images/projects/home/room-studt.jpg',
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-cyan-200/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-200/20 to-pink-200/10 rounded-full blur-3xl animate-float-slow-delayed"></div>
        <div className="absolute top-1/3 right-1/4 w-60 h-60 bg-gradient-to-r from-emerald-200/20 to-teal-200/10 rounded-full blur-3xl animate-float"></div>
      </div>

      {/* Visual Hero for Updates */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900/90 to-slate-900 py-32 overflow-hidden">
        {/* Parallax Background */}
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&q=80&w=1600"
            className="w-full h-full object-cover transform scale-105 animate-zoomIn"
            alt="Modern Hostel Management"
          />
        </div>

        {/* Floating Icons */}
        <div className="absolute top-20 left-20 w-12 h-12 border-2 border-blue-500/20 rounded-xl animate-spin-slow"></div>
        <div className="absolute bottom-32 right-32 w-8 h-8 border-2 border-cyan-500/20 rounded-full animate-spin-slow-reverse"></div>
        <div className="absolute top-1/2 left-1/4 w-10 h-10 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-sm border border-blue-500/20 rounded-2xl animate-float"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600/30 to-cyan-600/30 backdrop-blur-md border border-blue-500/40 rounded-full text-blue-200 text-xs font-bold uppercase tracking-widest mb-8 transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
            }`}>
            <i className="fas fa-building animate-pulse"></i>
            <span>Hostel Management Suite</span>
          </div>

          <h1 className={`text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tight transition-all duration-1000 delay-100 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
            }`}>
            Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Hostel Management</span> Platform
          </h1>

          <p className={`max-w-2xl mx-auto text-lg text-slate-300/90 leading-relaxed mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
            }`}>
            End-to-end software solutions for modern Indian hostels. Manage rooms, inventory,
            canteen, security, and more with our integrated platform.
          </p>

          <div className={`max-w-2xl mx-auto relative transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
            }`}>
            <div className="relative group">
              <i className="fas fa-search absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-400 transition-colors"></i>
              <input
                type="text"
                placeholder="Search hostel management features..."
                className="w-full pl-14 pr-6 py-5 bg-white/10 backdrop-blur-lg border-2 border-white/20 rounded-3xl text-white placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300 group-hover:border-white/40"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  <i className="fas fa-times"></i>
                </button>
              )}
            </div>

            {/* Search Stats */}
            <div className="mt-4 flex items-center justify-center gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <i className="fas fa-bed text-blue-400"></i>
                {filteredProjects.length} Modules
              </span>
              <span className="flex items-center gap-2">
                <i className="fas fa-users text-cyan-400"></i>
                Student-Friendly
              </span>
              <span className="flex items-center gap-2">
                <i className="fas fa-shield-alt text-emerald-400"></i>
                Secure Platform
              </span>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg className="relative w-full h-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
              className="fill-white"
              opacity="0.25">
            </path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
              className="fill-white"
              opacity="0.5">
            </path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
              className="fill-white">
            </path>
          </svg>
        </div>
      </section>

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="group bg-white/90 backdrop-blur-sm rounded-[2.5rem] overflow-hidden border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-500 flex flex-col transform hover:-translate-y-2 animate-slideUp"
                style={{ animationDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Project Image with Overlay */}
                <div className="relative h-72 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                  <img
                    src={hostelImages[index % hostelImages.length]}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Hover Overlay */}
                  {/* <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 z-20">
                    <p className="text-white/90 text-sm font-medium mb-4 animate-slideInUp">Hostel Management Module</p>
                    <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-600/40 hover:scale-105 transition-transform duration-300">
                      Launch Dashboard
                    </button>
                  </div> */}

                  Version Badge
                  <div className="absolute top-6 left-6 z-30">
                    <span className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-2xl text-xs font-bold uppercase tracking-widest text-slate-800 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <i className="fas fa-code-branch mr-2 text-blue-500"></i> v{project.version}
                    </span>
                  </div>

                  {/* Status Indicator */}
                  {/* <div className="absolute top-6 right-6 z-30">
                    <div className={`w-3 h-3 rounded-full animate-pulse ${project.status === 'active' ? 'bg-emerald-500' :
                      project.status === 'beta' ? 'bg-amber-500' : 'bg-blue-500'
                      }`}></div>
                  </div> */}
                </div>

                {/* Project Content */}
                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-8 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {['React', 'TypeScript', 'Node.js', 'PostgreSQL'].slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-slate-100 text-slate-600 text-xs font-medium rounded-xl border border-slate-200 group-hover:border-blue-200 group-hover:bg-blue-50/50 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  {/* <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-sm font-bold text-slate-400 uppercase tracking-widest">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-50 to-cyan-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <i className="fas fa-desktop"></i>
                      </div>
                      <span>Desktop UI</span>
                    </div>
                    <button className="text-blue-600 font-bold flex items-center group/btn hover:text-blue-700">
                      Get Source Code
                      <i className="fas fa-arrow-right ml-2 text-sm group-hover/btn:translate-x-2 transition-transform duration-300"></i>
                    </button>
                  </div> */}
                </div>

                {/* Glow Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-purple-500/10 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className={`py-24 text-center transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
            {/* <div className="relative mb-10">
              <div className="w-32 h-32 bg-gradient-to-br from-slate-100 to-slate-50 rounded-full shadow-lg border border-slate-200 flex items-center justify-center mx-auto text-slate-300 text-5xl animate-pulse">
                <i className="fas fa-folder-open"></i>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 border-4 border-slate-200/30 rounded-full animate-ping-slow"></div>
              </div>
            </div> */}

          </div>
        )}

        {/* Hostel Image Gallery */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Modern Hostel Facilities
              </span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Explore our state-of-the-art hostel infrastructure and amenities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              {
                title: "Study Rooms",
                image: "public/images/projects/home/room-study.jpg",
                desc: "Quiet study areas with high-speed internet"
              },
              {
                title: "Recreation Zone",
                image: "public/images/projects/home/zone.png",
                desc: "TV lounge and indoor games"
              },
              {
                title: "Cafeteria",
                image: "public/images/projects/home/Cafeteria.png",
                desc: "Hygienic dining area with variety"
              },
              {
                title: "Laundry Facility",
                image: "public/images/projects/home/laundry.jpg", 
                desc: "Clean and modern laundry area with washing machines and dryers"
              },
              {
                title: "High-Speed Wi-Fi",
                image: "public/images/projects/home/wifi.webp",
                desc: "24/7 high-speed internet connectivity across the hostel"
              },
              {
                title: "24/7 Security",
                image: "public/images/projects/home/camera.png",
                desc: "CCTV surveillance and security staff for student safety"
              }

              
            ].map((facility, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl aspect-[4/3] shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <h4 className="text-white text-xl font-bold mb-2">{facility.title}</h4>
                  <p className="text-white/80 text-sm">{facility.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Banner */}
        <div className={`mt-24 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-600 rounded-[3rem] p-12 md:p-16 text-white relative overflow-hidden transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
          {/* Animated Background */}
          <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-700">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent animate-shimmer"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent animate-shimmer-delayed"></div>
          </div>

          {/* Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 rounded-[3rem] blur-xl opacity-0 hover:opacity-30 transition-opacity duration-700 -z-10"></div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 relative z-10">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl">
                  <i className="fas fa-building"></i>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold">Need Custom Solution?</h2>
              </div>
              <p className="text-blue-100/90 text-lg leading-relaxed">
                Our team can develop tailored hostel management solutions for your specific requirements,
                including multi-branch management and custom reporting.
              </p>
            </div>

            <button
              onClick={() => onNavigate('contact')}
              className="group px-12 py-5 bg-white text-blue-600 rounded-2xl font-bold shadow-2xl shadow-black/20 hover:scale-105 transition-all duration-300 relative overflow-hidden whitespace-nowrap"
            >
              <span className="relative z-10 flex items-center gap-3">
                <i className="fas fa-phone-alt"></i>
                Contact Our Team
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>
          </div>

          {/* Floating Stats */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-blue-100/70 text-sm font-medium">
            <div className="flex items-center gap-2">
              <i className="fas fa-clock text-blue-300"></i>
              <span>24/7 Student Support</span>
            </div>
            <div className="h-4 w-px bg-blue-400/30"></div>
            <div className="flex items-center gap-2">
              <i className="fas fa-lock text-emerald-300"></i>
              <span>Secure Student Data</span>
            </div>
            <div className="h-4 w-px bg-blue-400/30"></div>
            <div className="flex items-center gap-2">
              <i className="fas fa-sync-alt text-cyan-300"></i>
              <span>Automatic Backups</span>
            </div>
            <div className="h-4 w-px bg-blue-400/30"></div>
            <div className="flex items-center gap-2">
              <i className="fas fa-mobile-alt text-purple-300"></i>
              <span>Mobile App Ready</span>
            </div>
          </div>
        </div>
      </div>

      Add CSS animations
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
        @keyframes zoomIn {
          from { transform: scale(1); }
          to { transform: scale(1.05); }
        }
        @keyframes slideIn {
          from { transform: translateX(-20px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slideInUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes ping-slow {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 15s ease-in-out infinite;
        }
        .animate-float-slow-delayed {
          animation: float-slow-delayed 20s ease-in-out infinite;
        }
        .animate-zoomIn {
          animation: zoomIn 20s ease-out forwards;
        }
        .animate-slideIn {
          animation: slideIn 1s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.6s ease-out forwards;
          opacity: 0;
        }
        .animate-slideInUp {
          animation: slideInUp 0.5s ease-out 0.3s forwards;
          opacity: 0;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 25s linear infinite;
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .animate-shimmer-delayed {
          animation: shimmer 2s infinite 1s;
        }
        .animate-ping-slow {
          animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .delay-100 {
          animation-delay: 100ms;
        }
        .delay-200 {
          animation-delay: 200ms;
        }
        .delay-300 {
          animation-delay: 300ms;
        }
      `}</style>
    </div>
  );
};

export default Projects;