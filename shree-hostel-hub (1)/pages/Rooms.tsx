import React, { useState, useEffect } from 'react';


image: "/images/rooms/two-sharing.avif"
image: "/images/rooms/three-Sharing.jpg"
image: "/images/rooms/Single Room.jpg"
image: "/images/rooms/Lock.avif"
image: "/images/rooms/fan.jpg"
image: "/images/rooms/study.png"
image: "/images/rooms/Beds.webp"


interface RoomsProps {
  onNavigate: (page: string) => void;
}

const Rooms: React.FC<RoomsProps> = ({ onNavigate }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeRoom, setActiveRoom] = useState('2sharing');
  const [hoveredInventory, setHoveredInventory] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
    // Start animation sequence
    const timer = setTimeout(() => {
      document.querySelectorAll('.animate-fade-in').forEach((el, i) => {
        setTimeout(() => {
          el.classList.add('opacity-100', 'translate-y-0');
        }, i * 200);
      });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const roomTypes = [
    {

      id: "2sharing",
      title: "2-Sharing (Twin Sharing)",
      price: "₹4,500 / month",
      description: "Perfect balance of privacy and companionship.",
      image: "/images/rooms/two-sharing.avif",
      features: ["2 Individual Metal Beds","Personal Lockable Cupboard","Shared Study Table","Attached Balcony","Daily Room Cleaning"],
      
      tag: 'Premium Focus',
      color: 'from-blue-600 to-blue-600',
      bgColor: 'bg-gradient-to-br from-blue-50 to-blue-50'
      
    },
    {
      id: '3sharing',
      title: '3-Sharing (Triple Sharing)',
      price: '₹5,500 / month',
      description: 'Cost-effective and social. Our most popular choice for freshmen, offering a large ventilated space with organized storage.',
      features: ['3 Sturdy Metal Beds', '3 Individual Cupboards', 'Large Ventilated Window', 'Integrated Study Desks', 'RO Water Access Nearby'],
      image: "/images/rooms/three-Sharing.jpg",
      tag: 'Best Value',
      color: 'from-purple-600 to-pink-600',
      bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50'
    },
    {
      id: 'single',
      title: 'Premium Single Room',
      price: '₹4,000 / month',
      description: 'Total privacy for maximum focus. Includes premium furnishings and a private bathroom.',
      features: ['Private Single Bed', 'Large Personal Cupboard', 'Attached Washroom', 'High-Speed LAN Point', 'Quiet Study Zone'],
      image: "/images/rooms/Single Room.jpg",
      tag: 'Premium Focus',
      color: 'from-amber-600 to-orange-600',
      bgColor: 'bg-gradient-to-br from-amber-50 to-orange-50'
    }
  ];

  const smartInventory = [
    { item: 'Bed Frame', status: 'Verified', id: 'B-102-A', icon: 'fa-bed', progress: 100 },
    { item: 'Cupboard', status: 'Locked', id: 'C-102-A', icon: 'fa-door-closed', progress: 100 },
    { item: 'Study Chair', status: 'Assigned', id: 'S-102-A', icon: 'fa-chair', progress: 75 },
    { item: 'Ceiling Fan', status: 'Working', id: 'F-102-1', icon: 'fa-fan', progress: 90 },
  ];

  const roomFeatures = [
    {
      title: 'Comfortable Beds',
      icon: 'fa-bed',
      desc: 'High-quality single beds with orthopedic mattresses for restful sleep.',
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-br from-blue-100 to-blue-50',
      image: "/images/rooms/Beds.webp"
    },
    {
      title: 'Storage Solutions',
      icon: 'fa-door-closed',
      desc: 'Lockable cupboards with ample space for clothes and personal items.',
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-br from-purple-100 to-purple-50',
      image: "/images/rooms/Lock.avif"
      },
    {
      title: 'Study Area',
      icon: 'fa-book-reader',
      desc: 'Dedicated study desk with comfortable chair and proper lighting.',
      color: 'text-cyan-600',
      bgColor: 'bg-gradient-to-br from-cyan-100 to-cyan-50',
     image: "/images/rooms/study.png"
       },
    {
      title: 'Ventilation & Air',
      icon: 'fa-wind',
      desc: 'Ceiling fans, cross ventilation, and proper air circulation.',
      color: 'text-emerald-600',
      bgColor: 'bg-gradient-to-br from-emerald-100 to-emerald-50',
     image: "/images/rooms/fan.jpg"
        }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-cyan-200/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute top-1/3 -left-40 w-80 h-80 bg-gradient-to-r from-purple-200/20 to-pink-200/10 rounded-full blur-3xl animate-float-slow-delayed"></div>
        <div className="absolute bottom-40 right-1/3 w-60 h-60 bg-gradient-to-r from-emerald-200/20 to-teal-200/10 rounded-full blur-3xl animate-float"></div>
      </div>

      {/* Dynamic Modern Hero */}
      <section className="relative pt-24 pb-32 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900/90 to-slate-900">
        <div className="absolute inset-0 opacity-30">
          <img
            // src="https://images.unsplash.com/photo-1599423423927-a2c777b40f35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
            alt="Modern Hostel Environment"
            className="w-full h-full object-cover transform scale-105 animate-zoomIn"
          />
        </div>

        {/* Floating particles */}
        <div className="absolute top-20 left-1/4 w-8 h-8 border-2 border-blue-500/30 rounded-full animate-spin-slow"></div>
        <div className="absolute bottom-1/3 right-1/3 w-6 h-6 border-2 border-cyan-500/30 rounded-full animate-spin-slow-reverse"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600/30 to-cyan-600/30 backdrop-blur-md border border-blue-500/40 rounded-full text-blue-200 text-xs font-bold uppercase tracking-widest mb-8 animate-slideIn">
            <i className="fas fa-microchip animate-pulse"></i>
            <span>Smart Room Allocation v4.0</span>
          </div>

          <h1 className={`text-4xl md:text-7xl font-extrabold text-white mb-8 tracking-tight transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            Designed for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 animate-gradient">Students.</span><br />
            Managed by <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Code.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-300/90 leading-relaxed mb-12 animate-fadeInDelay">
            Experience clean, organized Indian hostel rooms featuring standardized 2-sharing and 3-sharing layouts,
            all tracked through our integrated management interface.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fadeInDelay2">
            <button
              onClick={() => onNavigate('admission')}
              className="group px-10 py-5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl font-bold shadow-2xl shadow-blue-500/40 hover:shadow-3xl hover:shadow-blue-500/60 hover:scale-105 transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <i className="fas fa-door-open"></i>
                Apply for Room
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>

            <button 
          onClick={() => onNavigate('contact')}           
            className="group px-10 py-5 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-2xl font-bold hover:bg-white/20 hover:scale-105 transition-all duration-300 relative overflow-hidden">
              <span className="relative z-10 flex items-center justify-center gap-3">
                {/* <i className="fas fa-desktop"></i> */}
                 <i className="fas fa-headset"></i>
              
                Room Contact
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white via-white/50 to-transparent"></div>
      </section>

      {/* Room Type Selection Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="flex justify-center">
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl p-1.5 inline-flex">
            {roomTypes.map((room, idx) => (
              <button
                key={room.id}
                onClick={() => setActiveRoom(room.id)}
                className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 relative overflow-hidden ${activeRoom === room.id
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                {activeRoom === room.id && (
                  <div className={`absolute inset-0 bg-gradient-to-r ${room.color} -z-10 animate-pulse-slow`}></div>
                )}
                {room.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sharing Options - Modern Grid */}
      <section className="py-24 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {roomTypes.map((room, idx) => (
              <div
                key={room.id}
                className={`group ${room.bgColor} rounded-[3rem] border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-500 flex flex-col h-full transform hover:-translate-y-2 animate-slideUp`}
                style={{ animationDelay: `${idx * 200}ms` }}
              >
                <div className="relative h-72 overflow-hidden rounded-t-[3rem]">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10"></div>
                  <img
                    src={room.image}
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-6 left-6 z-20">
                    <span className="px-4 py-2 bg-white/90 backdrop-blur-sm text-slate-900 rounded-2xl text-xs font-extrabold uppercase tracking-widest shadow-lg">
                      {room.tag}
                    </span>
                  </div>
                  <div className="absolute bottom-6 right-6 z-20">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white">
                      <i className="fas fa-expand-alt"></i>
                    </div>
                  </div>
                </div>

                <div className="p-10 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{room.title}</h3>
                  </div>

                  <p className="text-slate-600 text-sm mb-6 leading-relaxed flex-grow">
                    {room.description}
                  </p>

                  <div className="text-3xl font-black text-slate-900 mb-8 tracking-tight">
                    {room.price.split(' ')[0]} <span className="text-sm font-medium text-slate-400">/ month</span>
                  </div>

                  <div className="space-y-4 mb-10">
                    {room.features.map((feat, i) => (
                      <div
                        key={i}
                        className="flex items-center text-sm text-slate-700 font-medium group/feature"
                      >
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${room.color} text-white flex items-center justify-center mr-3 flex-shrink-0 group-hover/feature:scale-110 transition-transform`}>
                          <i className="fas fa-check text-xs"></i>
                        </div>
                        <span className="group-hover/feature:text-slate-900 transition-colors">{feat}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => onNavigate('admission')}
                    className="mt-auto w-full py-4 bg-white/80 backdrop-blur-sm text-slate-900 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-cyan-600 group-hover:text-white font-bold rounded-2xl transition-all duration-300 flex items-center justify-center space-x-2 relative overflow-hidden"
                  >
                    <span>Reserve Bed</span>
                    <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Software Overlay Section */}
      <section className="py-24 bg-gradient-to-b from-slate-50 via-blue-50/20 to-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
                Digital Inventory <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                  Management Interface
                </span>
              </h2>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                Every piece of furniture in our 2-sharing and 3-sharing rooms is digitally tagged. Residents can view their assigned cupboard and bed IDs, check maintenance logs, and request repairs directly from their student dashboard.
              </p>

              <div className="space-y-4">
                {smartInventory.map((item, i) => (
                  <div
                    key={i}
                    className={`group flex items-center justify-between p-5 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-100/50 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer animate-fade-in`}
                    onMouseEnter={() => setHoveredInventory(i)}
                    onMouseLeave={() => setHoveredInventory(null)}
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-50 to-cyan-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <i className={`fas ${item.icon} text-lg`}></i>
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{item.item}</p>
                        <p className="text-xs text-slate-400 font-mono">{item.id}</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end space-y-2">
                      <span className="px-3 py-1 bg-green-50/80 backdrop-blur-sm text-green-600 text-xs font-bold uppercase rounded-lg">
                        {item.status}
                      </span>
                      <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-500"
                          style={{ width: `${hoveredInventory === i ? '100%' : `${item.progress}%`}` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 relative">
              {/* The computer screen effect */}
              <div className="relative z-10 p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-[2rem] shadow-2xl border-8 border-slate-800/50 group hover:scale-[1.02] transition-all duration-500">
                <div className="aspect-video bg-gradient-to-br from-slate-950 to-slate-900 rounded-xl overflow-hidden relative">
                  {/* Animated background */}
                  <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 animate-shimmer"></div>
                  </div>

                  <img
                    src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Room Interface"
                    className="w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-all duration-700"
                  />

                  <div className="absolute inset-0 flex flex-col p-8">
                    {/* Window controls */}
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-gradient-to-r from-red-400 to-red-500 rounded-full animate-pulse"></div>
                        <div className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-green-500 rounded-full animate-pulse"></div>
                      </div>
                      <div className="text-xs font-mono text-slate-400 uppercase tracking-widest">Resident Portal v4.2</div>
                    </div>

                    {/* Interface content */}
                    <div className="flex-grow flex items-center justify-center">
                      <div className="bg-white/90 backdrop-blur-lg p-8 rounded-3xl shadow-2xl border border-white/30 max-w-sm w-full transform group-hover:scale-105 transition-transform duration-500">
                        <div className="flex items-center mb-6">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center text-white mr-4">
                            <i className="fas fa-door-open text-xl"></i>
                          </div>
                          <div>
                            <h4 className="text-slate-900 font-bold text-lg">Room #204 Manager</h4>
                            <p className="text-xs text-slate-500">Last updated: Today</p>
                          </div>
                        </div>

                        {/* Progress bar */}
                        <div className="mb-6">
                          <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-2">
                            <span>2-Sharing Capacity</span>
                            <span>66% Occupied</span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-600 w-2/3 rounded-full relative">
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                            </div>
                          </div>
                        </div>

                        {/* Beds status */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200 text-center group/bed">
                            <div className="text-blue-600 font-black text-lg mb-1 group-hover/bed:scale-110 transition-transform">Bed A</div>
                            <div className="text-[10px] text-blue-400 uppercase font-bold">Resident Found</div>
                            <div className="mt-2 text-[8px] text-blue-500 font-mono">ID: B-204-A</div>
                          </div>
                          <div className="p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl border border-slate-200 text-center group/bed hover:border-blue-300 transition-colors">
                            <div className="text-slate-400 font-black text-lg mb-1 group-hover/bed:scale-110 transition-transform">Bed B</div>
                            <div className="text-[10px] text-slate-400 uppercase font-bold">Available</div>
                            <div className="mt-2 text-[8px] text-slate-500 font-mono">ID: B-204-B</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 rounded-[2rem] blur opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10"></div>
              </div>

              {/* Decorative blob */}
              <div className="absolute -top-10 -right-10 w-72 h-72 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Room Infrastructure Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Room <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Infrastructure</span>
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              Standardized equipment for all residents with quality assurance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {roomFeatures.map((feature, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-br from-white to-slate-50/50 rounded-[2.5rem] p-8 border border-white/50 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-slideInRight"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                {/* Animated background effect */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>

                {/* Icon container */}
                <div className={`
                  w-20 h-20 mx-auto mb-6 rounded-3xl ${feature.bgColor} 
                  flex items-center justify-center text-3xl ${feature.color}
                  transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500
                  relative overflow-hidden
                `}>
                  <i className={`fas ${feature.icon}`}></i>
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 animate-shimmer"></div>
                </div>

                {/* Feature Image Preview */}
                <div className="w-full h-40 mb-4 rounded-2xl overflow-hidden relative">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Content */}
                <h4 className="text-center font-bold text-slate-900 mb-4 text-lg group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h4>
                <p className="text-center text-sm text-slate-600 leading-relaxed">
                  {feature.desc}
                </p>

                {/* Bottom indicator */}
                <div className="mt-6 flex justify-center">
                  <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full group-hover:w-16 transition-all duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Reservation CTA */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-slate-900 via-blue-900/90 to-slate-900 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden group">
          {/* Animated background */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-shimmer"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-shimmer-delayed"></div>
          </div>

          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 rounded-[4rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-700 -z-10"></div>

          {/* Background Image */}
          <div className="absolute inset-0 opacity-10">
            <img
              src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Hostel Room Interior"
              className="w-full h-full object-cover rounded-[4rem]"
            />
          </div>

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

      {/* Animation styles */}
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
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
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
        .animate-slideInRight {
          animation: slideInRight 0.6s ease-out forwards;
          opacity: 0;
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
          opacity: 0;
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
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .animate-shimmer-delayed {
          animation: shimmer 2s infinite 1s;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Rooms;