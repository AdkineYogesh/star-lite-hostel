import React, { useState, useEffect } from 'react';

interface AdmissionProps {
  onNavigate: (page: string) => void;
}

const Admission: React.FC<AdmissionProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    hostelType: 'standard',
    terms: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
    if (error) setError(null);
  };

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }

    const mobileRegex = /^[6-9]\d{9}$/;
    if (!mobileRegex.test(formData.mobile.replace(/\D/g, ''))) {
      setError('Please enter a valid 10-digit Indian mobile number');
      return false;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }

    if (!formData.terms) {
      setError('Please agree to the terms and conditions');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Show success modal
      setShowSuccess(true);
      
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        mobile: '',
        password: '',
        hostelType: 'standard',
        terms: false
      });
    } catch (error) {
      setError('Server error. Please check your connection and try again.');
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const SuccessModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div className={`max-w-md w-full bg-white/95 backdrop-blur-lg p-8 rounded-[2.5rem] shadow-2xl border border-white/30 relative transform transition-all duration-500 ${
        showSuccess ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-10'
      }`}>
        {/* Close Button */}
        <button
          onClick={() => setShowSuccess(false)}
          className="absolute top-6 right-6 w-10 h-10 bg-gradient-to-br from-slate-100 to-slate-200 backdrop-blur-sm border border-slate-200/50 rounded-xl flex items-center justify-center text-slate-600 hover:text-slate-800 hover:scale-110 hover:bg-gradient-to-br hover:from-slate-200 hover:to-slate-300 transition-all duration-300 z-10"
        >
          <i className="fas fa-times text-lg"></i>
        </button>

        {/* Success Content */}
        <div className="text-center">
          {/* Success Animation */}
          <div className="relative mb-6 inline-block">
            <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center text-4xl text-white shadow-xl shadow-emerald-500/30 animate-bounce-in mx-auto">
              <i className="fas fa-check"></i>
            </div>
            {/* Pulsing Rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 border-4 border-emerald-300/30 rounded-full animate-ping-slow absolute"></div>
              <div className="w-24 h-24 border-2 border-emerald-400/20 rounded-full animate-ping-slower absolute"></div>
            </div>
          </div>
          
          {/* Title */}
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Application <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">Submitted!</span>
          </h2>
          
          {/* Message */}
          <p className="text-slate-600 mb-6 leading-relaxed">
            Thank you for applying to <span className="font-bold text-slate-900">SHREE HOSTEL</span>. Your application has been successfully submitted.
          </p>
          
          {/* Application Details */}
          <div className="mb-8">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-left">
                <p className="text-xs text-slate-500 font-medium">Application ID</p>
                <p className="font-bold text-slate-800">SH-{Date.now().toString().slice(-6)}</p>
              </div>
              <div className="text-left">
                <p className="text-xs text-slate-500 font-medium">Room Type</p>
                <p className="font-bold text-slate-800 capitalize">{formData.hostelType.replace('-', ' ')}</p>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mb-4">
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full animate-progress"></div>
              </div>
              <p className="text-xs text-slate-500 mt-2 font-medium">Processing your application...</p>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="space-y-4">
            <button 
              onClick={() => {
                setShowSuccess(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 hover:scale-[1.02] group"
            >
              <span className="flex items-center justify-center gap-3">
                <i className="fas fa-edit group-hover:rotate-12 transition-transform"></i>
                Submit Another Application
              </span>
            </button>
            
            <button 
              onClick={() => onNavigate('home')}
              className="w-full py-4 bg-gradient-to-r from-slate-600 to-slate-700 text-white font-bold rounded-2xl shadow-lg shadow-slate-500/20 hover:shadow-xl hover:shadow-slate-500/30 transition-all duration-300 hover:scale-[1.02] group"
            >
              <span className="flex items-center justify-center gap-3">
                <i className="fas fa-home group-hover:scale-110 transition-transform"></i>
                Back to Homepage
              </span>
            </button>
          </div>
          
          {/* Footer Note */}
          <p className="text-xs text-slate-500 mt-6 pt-4 border-t border-slate-100">
            We'll contact you via email within <span className="font-bold text-slate-700">24-48 hours</span>
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Success Modal */}
      {showSuccess && <SuccessModal />}
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-cyan-200/10 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-200/20 to-pink-200/10 rounded-full blur-3xl animate-float-slow-delayed"></div>
        <div className="absolute top-1/3 right-1/4 w-60 h-60 bg-gradient-to-r from-emerald-200/20 to-teal-200/10 rounded-full blur-3xl animate-float"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-12 h-12 border-2 border-blue-500/10 rounded-2xl animate-spin-slow"></div>
      <div className="absolute bottom-40 right-20 w-8 h-8 border-2 border-purple-500/10 rounded-full animate-spin-slow-reverse"></div>
      <div className="absolute top-1/2 left-1/4 w-6 h-6 border-2 border-cyan-500/10 rounded-full animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Information */}
          <div className={`hidden lg:block transition-all duration-1000 ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
          }`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 backdrop-blur-sm border border-blue-500/20 rounded-full text-blue-600 text-xs font-bold uppercase tracking-widest mb-8 animate-slideIn">
              <i className="fas fa-door-open animate-pulse"></i>
              <span>Secure Your Spot</span>
            </div>
            
            <h1 className="text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
              Begin Your Journey at <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 animate-gradient">SHREE HOSTEL</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              Our admission process is designed to be seamless. Fill out the form to reserve your spot in our vibrant community.
            </p>
            
            <div className="space-y-6">
              <div className="group flex items-center space-x-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/30 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-slideUp delay-100">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-bolt"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">Fast Approval</h4>
                  <p className="text-sm text-slate-500">Applications processed within 24 hours.</p>
                </div>
              </div>
              
              <div className="group flex items-center space-x-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/30 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-slideUp delay-200">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">Secure Living</h4>
                  <p className="text-sm text-slate-500">24/7 CCTV surveillance and warden support.</p>
                </div>
              </div>
              
              <div className="group flex items-center space-x-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/30 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-slideUp delay-300">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 text-white rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-wifi"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">Free Utilities</h4>
                  <p className="text-sm text-slate-500">High-speed Wi-Fi and power backup included.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className={`bg-white/90 backdrop-blur-lg p-8 md:p-12 rounded-[3rem] shadow-2xl border border-white/30 relative transition-all duration-1000 ${
            isVisible ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-10 opacity-0 scale-95'
          }`}>
            {/* Glow Effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-blue-500/10 rounded-[3rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            
            {/* Animated Background Blob */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-pulse-slower"></div>
            
            <div className="relative z-10 mb-10">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-2xl mr-4">
                  <i className="fas fa-file-alt"></i>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">Apply for Admission</h2>
                  <p className="text-slate-500 mt-1">Please provide accurate details for registration</p>
                </div>
              </div>
              
              {/* Progress Indicator */}
              <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 w-1/3 rounded-full"></div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-gradient-to-r from-red-50/80 to-orange-50/80 backdrop-blur-sm border border-red-200/50 rounded-2xl animate-slideUp">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center text-white">
                    <i className="fas fa-exclamation"></i>
                  </div>
                  <div>
                    <p className="text-red-600 font-bold text-sm">Submission Error</p>
                    <p className="text-red-500 text-sm mt-1">{error}</p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              {/* Full Name */}
              <div className="group">
                <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
                  <i className="fas fa-user text-blue-500 mr-2 text-sm"></i>
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
                    <i className="fas fa-user"></i>
                  </div>
                  <input 
                    type="text" 
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full pl-12 pr-4 py-5 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300 group-hover:border-blue-300"
                  />
                </div>
              </div>

              {/* Email & Mobile Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group">
                  <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
                    <i className="fas fa-envelope text-blue-500 mr-2 text-sm"></i>
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
                      <i className="fas fa-envelope"></i>
                    </div>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full pl-12 pr-4 py-5 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300 group-hover:border-blue-300"
                    />
                  </div>
                </div>
                
                <div className="group">
                  <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
                    <i className="fas fa-phone text-blue-500 mr-2 text-sm"></i>
                    Mobile Number
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
                      <i className="fas fa-phone"></i>
                    </div>
                    <input 
                      type="tel" 
                      name="mobile"
                      required
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="9876543210"
                      maxLength={10}
                      className="w-full pl-12 pr-4 py-5 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300 group-hover:border-blue-300"
                    />
                  </div>
                </div>
              </div>

              {/* Password */}
              <div className="group">
                <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
                  <i className="fas fa-lock text-blue-500 mr-2 text-sm"></i>
                  Create Password
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
                    <i className="fas fa-lock"></i>
                  </div>
                  <input 
                    type="password" 
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    minLength={6}
                    className="w-full pl-12 pr-4 py-5 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300 group-hover:border-blue-300"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <i className="fas fa-eye-slash"></i>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-2 pl-1">Minimum 6 characters required</p>
              </div>

              {/* Hostel Type */}
              <div className="group">
                <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
                  <i className="fas fa-bed text-blue-500 mr-2 text-sm"></i>
                  Preferred Room Type
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
                    <i className="fas fa-home"></i>
                  </div>
                  <select 
                    name="hostelType"
                    value={formData.hostelType}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-5 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none transition-all duration-300 group-hover:border-blue-300 appearance-none"
                  >
                    <option value="standard">Standard Shared (3-4 Person)</option>
                    <option value="twin">Twin Sharing (2 Person)</option>
                    <option value="single">Single Room (Private)</option>
                    <option value="luxury">Luxury Suite</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <i className="fas fa-chevron-down"></i>
                  </div>
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start p-4 bg-gradient-to-r from-blue-50/50 to-cyan-50/50 rounded-2xl border border-blue-100">
                <input 
                  type="checkbox" 
                  id="terms" 
                  name="terms"
                  required
                  checked={formData.terms}
                  onChange={handleChange}
                  className="mt-1 h-6 w-6 text-blue-600 border-slate-300 rounded-lg focus:ring-blue-500 focus:ring-2 focus:ring-offset-2 transition-all"
                />
                <label htmlFor="terms" className="ml-4 text-sm text-slate-600 leading-relaxed">
                  I agree to the <button type="button" onClick={() => onNavigate('facility-rules')} className="text-blue-600 font-bold hover:underline hover:text-blue-700 transition-colors">Hostel Rules & Regulations</button> and certify that the provided information is correct.
                </label>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="group w-full py-5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 disabled:hover:shadow-xl relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
                <span className="relative z-10 flex items-center justify-center gap-3 text-lg">
                  {isSubmitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      <span>Processing Application...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                    </>
                  )}
                </span>
              </button>
            </form>

            <p className="mt-10 text-center text-sm text-slate-500">
              Already have an account? <button onClick={() => onNavigate('login')} className="text-blue-600 font-bold hover:underline hover:text-blue-700 transition-colors">Sign In</button>
            </p>
          </div>
        </div>
      </div>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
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
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); opacity: 1; }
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
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        @keyframes ping-slow {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
        @keyframes ping-slower {
          75%, 100% { transform: scale(2.5); opacity: 0; }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes pulse-slower {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 5s ease-in-out infinite 1s;
        }
        .animate-float-slow {
          animation: float-slow 15s ease-in-out infinite;
        }
        .animate-float-slow-delayed {
          animation: float-slow-delayed 20s ease-in-out infinite;
        }
        .animate-slideIn {
          animation: slideIn 1s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.6s ease-out forwards;
          opacity: 0;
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
        .animate-bounce-in {
          animation: bounce-in 0.8s ease-out forwards;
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
        .animate-progress {
          animation: progress 2s ease-in-out infinite;
        }
        .animate-ping-slow {
          animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animate-ping-slower {
          animation: ping-slower 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        .animate-pulse-slower {
          animation: pulse-slower 6s ease-in-out infinite;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Admission;