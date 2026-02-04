import React, { useState } from 'react';

interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  version: string;
  isActive: boolean;
  createdAt: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  category: string;
  priority: number;
}

interface CanteenItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'food' | 'drink' | 'snack';
  available: boolean;
  imageUrl: string;
  popular: boolean;
  calories: number;
}

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  semester: number;
  admissionDate: string;
  status: 'active' | 'inactive' | 'graduated';
  fees: {
    paid: number;
    total: number;
    due: number;
  };
}

interface AdmissionSettings {
  admissionOpen: boolean;
  maxStudents: number;
  minAge: number;
  maxAge: number;
  requiredDocuments: string[];
  feeStructure: {
    [key: string]: number;
  };
}

interface AdminProps {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
}

const Admin: React.FC<AdminProps> = ({ 
  projects, 
  setProjects,
}) => {
  // State for tabs
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'canteen' | 'admission' | 'settings'>('overview');
  
  // State for canteen
  const [canteenItems, setCanteenItems] = useState<CanteenItem[]>([
    {
      id: '1',
      name: 'Burger',
      description: 'Delicious beef burger with cheese',
      price: 120,
      category: 'food',
      available: true,
      imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      popular: true,
      calories: 350
    },
    {
      id: '2',
      name: 'Pizza',
      description: 'Fresh pizza with multiple toppings',
      price: 250,
      category: 'food',
      available: true,
      imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      popular: true,
      calories: 450
    },
    {
      id: '3',
      name: 'Coffee',
      description: 'Hot brewed coffee',
      price: 50,
      category: 'drink',
      available: true,
      imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      popular: true,
      calories: 5
    },
  ]);

  // State for admission
  const [students, setStudents] = useState<Student[]>([
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      phone: '9876543210',
      course: 'Computer Science',
      semester: 3,
      admissionDate: '2023-08-15',
      status: 'active',
      fees: {
        paid: 25000,
        total: 50000,
        due: 25000
      }
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '9876543211',
      course: 'Electrical Engineering',
      semester: 2,
      admissionDate: '2023-07-20',
      status: 'active',
      fees: {
        paid: 40000,
        total: 50000,
        due: 10000
      }
    }
  ]);

  // State for admission settings
  const [admissionSettings, setAdmissionSettings] = useState<AdmissionSettings>({
    admissionOpen: true,
    maxStudents: 1000,
    minAge: 17,
    maxAge: 25,
    requiredDocuments: ['Marksheet', 'ID Proof', 'Passport Photo'],
    feeStructure: {
      'Computer Science': 50000,
      'Electrical Engineering': 45000,
      'Mechanical Engineering': 40000,
      'Civil Engineering': 40000
    }
  });

  // State for modals
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [showNewCanteenItemModal, setShowNewCanteenItemModal] = useState(false);
  const [showNewStudentModal, setShowNewStudentModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<{
    type: 'project' | 'canteen' | 'student';
    id: string;
    title: string;
  } | null>(null);

  // State for new items
  const [newProject, setNewProject] = useState<Partial<Project>>({
    title: '',
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    version: '1.0.0',
    isActive: true,
    techStack: [],
    githubUrl: '',
    liveUrl: '',
    category: 'Web',
    priority: 1,
  });

  const [newCanteenItem, setNewCanteenItem] = useState<Partial<CanteenItem>>({
    name: '',
    description: '',
    price: 0,
    category: 'food',
    available: true,
    imageUrl: 'https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    popular: false,
    calories: 0
  });

  const [newStudent, setNewStudent] = useState<Partial<Student>>({
    name: '',
    email: '',
    phone: '',
    course: 'Computer Science',
    semester: 1,
    status: 'active',
    fees: {
      paid: 0,
      total: 50000,
      due: 50000
    }
  });

  // State for bulk operations
  const [selectedProjects, setSelectedProjects] = useState<string[]>([]);
  const [selectedCanteenItems, setSelectedCanteenItems] = useState<string[]>([]);
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);

  // Project handlers
  const handleDeleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    setSelectedProjects(prev => prev.filter(pid => pid !== id));
    setShowDeleteConfirm(null);
  };

  const handleToggleProject = (id: string) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, isActive: !p.isActive } : p));
  };

  // Canteen handlers
  const handleDeleteCanteenItem = (id: string) => {
    setCanteenItems(prev => prev.filter(p => p.id !== id));
    setSelectedCanteenItems(prev => prev.filter(pid => pid !== id));
    setShowDeleteConfirm(null);
  };

  const handleToggleCanteenItem = (id: string) => {
    setCanteenItems(prev => prev.map(p => p.id === id ? { ...p, available: !p.available } : p));
  };

  // Student handlers
  const handleDeleteStudent = (id: string) => {
    setStudents(prev => prev.filter(p => p.id !== id));
    setSelectedStudents(prev => prev.filter(pid => pid !== id));
    setShowDeleteConfirm(null);
  };

  const handleToggleStudent = (id: string) => {
    setStudents(prev => prev.map(p => p.id === id ? { 
      ...p, 
      status: p.status === 'active' ? 'inactive' : 'active' 
    } : p));
  };

  // Add new project
  const handleAddProject = () => {
    if (!newProject.title || !newProject.description) {
      alert('Please fill in required fields (Title and Description)');
      return;
    }
    
    const project: Project = {
      id: Date.now().toString(),
      title: newProject.title,
      description: newProject.description,
      imageUrl: newProject.imageUrl || 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      version: newProject.version || '1.0.0',
      isActive: newProject.isActive !== undefined ? newProject.isActive : true,
      createdAt: new Date().toISOString().split('T')[0],
      techStack: newProject.techStack || [],
      githubUrl: newProject.githubUrl,
      liveUrl: newProject.liveUrl,
      category: newProject.category || 'Web',
      priority: newProject.priority || 1,
    };
    
    setProjects(prev => [...prev, project]);
    setShowNewProjectModal(false);
    setNewProject({
      title: '',
      description: '',
      imageUrl: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      version: '1.0.0',
      isActive: true,
      techStack: [],
      githubUrl: '',
      liveUrl: '',
      category: 'Web',
      priority: 1,
    });
  };

  // Add new canteen item
  const handleAddCanteenItem = () => {
    if (!newCanteenItem.name || !newCanteenItem.price) {
      alert('Please fill in required fields (Name and Price)');
      return;
    }
    
    const item: CanteenItem = {
      id: Date.now().toString(),
      name: newCanteenItem.name,
      description: newCanteenItem.description || '',
      price: newCanteenItem.price || 0,
      category: newCanteenItem.category || 'food',
      available: newCanteenItem.available !== undefined ? newCanteenItem.available : true,
      imageUrl: newCanteenItem.imageUrl || 'https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      popular: newCanteenItem.popular || false,
      calories: newCanteenItem.calories || 0
    };
    
    setCanteenItems(prev => [...prev, item]);
    setShowNewCanteenItemModal(false);
    setNewCanteenItem({
      name: '',
      description: '',
      price: 0,
      category: 'food',
      available: true,
      imageUrl: 'https://images.unsplash.com/photo-1559715745-e1b33a271c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      popular: false,
      calories: 0
    });
  };

  // Add new student
  const handleAddStudent = () => {
    if (!newStudent.name || !newStudent.email || !newStudent.phone) {
      alert('Please fill in required fields (Name, Email, and Phone)');
      return;
    }
    
    const student: Student = {
      id: Date.now().toString(),
      name: newStudent.name,
      email: newStudent.email,
      phone: newStudent.phone,
      course: newStudent.course || 'Computer Science',
      semester: newStudent.semester || 1,
      admissionDate: new Date().toISOString().split('T')[0],
      status: newStudent.status || 'active',
      fees: {
        paid: newStudent.fees?.paid || 0,
        total: newStudent.fees?.total || 50000,
        due: (newStudent.fees?.total || 50000) - (newStudent.fees?.paid || 0)
      }
    };
    
    setStudents(prev => [...prev, student]);
    setShowNewStudentModal(false);
    setNewStudent({
      name: '',
      email: '',
      phone: '',
      course: 'Computer Science',
      semester: 1,
      status: 'active',
      fees: {
        paid: 0,
        total: 50000,
        due: 50000
      }
    });
  };

  // Bulk operations
  const handleBulkDeleteProjects = () => {
    if (selectedProjects.length === 0) return;
    if (window.confirm(`Delete ${selectedProjects.length} selected projects?`)) {
      setProjects(prev => prev.filter(p => !selectedProjects.includes(p.id)));
      setSelectedProjects([]);
    }
  };

  const handleBulkDeleteCanteenItems = () => {
    if (selectedCanteenItems.length === 0) return;
    if (window.confirm(`Delete ${selectedCanteenItems.length} selected items?`)) {
      setCanteenItems(prev => prev.filter(p => !selectedCanteenItems.includes(p.id)));
      setSelectedCanteenItems([]);
    }
  };

  const handleBulkDeleteStudents = () => {
    if (selectedStudents.length === 0) return;
    if (window.confirm(`Delete ${selectedStudents.length} selected students?`)) {
      setStudents(prev => prev.filter(p => !selectedStudents.includes(p.id)));
      setSelectedStudents([]);
    }
  };

  // Toggle selection
  const toggleSelection = (id: string, selectedItems: string[], setSelectedItems: React.Dispatch<React.SetStateAction<string[]>>) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(pid => pid !== id)
        : [...prev, id]
    );
  };

  const toggleAll = (items: any[], selectedItems: string[], setSelectedItems: React.Dispatch<React.SetStateAction<string[]>>) => {
    if (selectedItems.length === items.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(items.map(p => p.id));
    }
  };

  // Admission settings handlers
  const handleAdmissionSettingsSave = () => {
    localStorage.setItem('admissionSettings', JSON.stringify(admissionSettings));
    alert('Admission settings saved successfully!');
  };

  const handleAdmissionSettingsReset = () => {
    if (window.confirm('Reset admission settings to default?')) {
      setAdmissionSettings({
        admissionOpen: true,
        maxStudents: 1000,
        minAge: 17,
        maxAge: 25,
        requiredDocuments: ['Marksheet', 'ID Proof', 'Passport Photo'],
        feeStructure: {
          'Computer Science': 50000,
          'Electrical Engineering': 45000,
          'Mechanical Engineering': 40000,
          'Civil Engineering': 40000
        }
      });
    }
  };

  // Calculate statistics
  const totalRevenue = canteenItems.reduce((sum, item) => sum + item.price, 0);
  const activeStudents = students.filter(s => s.status === 'active').length;
  const totalFeesCollected = students.reduce((sum, student) => sum + student.fees.paid, 0);
  const popularItemsCount = canteenItems.filter(item => item.popular).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Modern Navigation Bar */}
      <nav className="bg-white shadow-lg backdrop-blur-xl bg-white/90 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                  <i className="fas fa-graduation-cap text-white text-lg"></i>
                </div>
                <div className="ml-4">
                  <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                    Admin Panel
                  </span>
                  <p className="text-xs text-gray-500 mt-1">College Management System</p>
                </div>
              </div>
              <div className="hidden lg:ml-12 lg:flex lg:space-x-2">
                {(['overview', 'projects', 'canteen', 'admission', 'settings'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      activeTab === tab
                        ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 shadow-lg shadow-blue-500/10'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <i className={`fas fa-${
                      tab === 'overview' ? 'chart-pie' :
                      tab === 'projects' ? 'cubes' :
                      tab === 'canteen' ? 'utensils' :
                      tab === 'admission' ? 'user-graduate' : 'sliders-h'
                    } mr-3`}></i>
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    {activeTab === tab && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Tabs */}
          <div className="lg:hidden mb-6">
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {(['overview', 'projects', 'canteen', 'admission', 'settings'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <i className={`fas fa-${
                    tab === 'overview' ? 'chart-pie' :
                    tab === 'projects' ? 'cubes' :
                    tab === 'canteen' ? 'utensils' :
                    tab === 'admission' ? 'user-graduate' : 'sliders-h'
                  } mr-2`}></i>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fadeIn">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-blue-100 to-blue-50">
                      <i className="fas fa-cube text-2xl text-blue-600"></i>
                    </div>
                    <div className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      +12%
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{projects.length}</div>
                  <div className="text-sm text-gray-500">Total Projects</div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-400">Active: {projects.filter(p => p.isActive).length}</div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-purple-100 to-purple-50">
                      <i className="fas fa-utensils text-2xl text-purple-600"></i>
                    </div>
                    <div className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      +8%
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{canteenItems.length}</div>
                  <div className="text-sm text-gray-500">Canteen Items</div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-400">Popular: {popularItemsCount}</div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-100 to-emerald-50">
                      <i className="fas fa-user-graduate text-2xl text-emerald-600"></i>
                    </div>
                    <div className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      +24%
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{students.length}</div>
                  <div className="text-sm text-gray-500">Total Students</div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-400">Active: {activeStudents}</div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-amber-100 to-amber-50">
                      <i className="fas fa-rupee-sign text-2xl text-amber-600"></i>
                    </div>
                    <div className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      +18%
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    ₹{totalFeesCollected.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-500">Fees Collected</div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-400">Revenue: ₹{totalRevenue.toLocaleString()}</div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                    <i className="fas fa-bolt text-amber-500 mr-3"></i>
                    Quick Actions
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setShowNewProjectModal(true)}
                      className="group bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 text-left hover:from-blue-100 hover:to-blue-200 transition-all duration-300 border border-blue-200"
                    >
                      <div className="flex items-center mb-3">
                        <div className="p-2 rounded-lg bg-blue-500 text-white">
                          <i className="fas fa-plus"></i>
                        </div>
                        <div className="ml-3">
                          <div className="font-semibold text-gray-900">New Project</div>
                          <div className="text-xs text-gray-500">Add project</div>
                        </div>
                      </div>
                      <div className="text-xs text-blue-600 group-hover:text-blue-700 transition-colors">
                        <i className="fas fa-arrow-right ml-1"></i>
                      </div>
                    </button>

                    <button 
                      onClick={() => setShowNewCanteenItemModal(true)}
                      className="group bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-4 text-left hover:from-purple-100 hover:to-purple-200 transition-all duration-300 border border-purple-200"
                    >
                      <div className="flex items-center mb-3">
                        <div className="p-2 rounded-lg bg-purple-500 text-white">
                          <i className="fas fa-utensils"></i>
                        </div>
                        <div className="ml-3">
                          <div className="font-semibold text-gray-900">Add Item</div>
                          <div className="text-xs text-gray-500">Canteen menu</div>
                        </div>
                      </div>
                      <div className="text-xs text-purple-600 group-hover:text-purple-700 transition-colors">
                        <i className="fas fa-arrow-right ml-1"></i>
                      </div>
                    </button>

                    <button 
                      onClick={() => setShowNewStudentModal(true)}
                      className="group bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-xl p-4 text-left hover:from-emerald-100 hover:to-emerald-200 transition-all duration-300 border border-emerald-200"
                    >
                      <div className="flex items-center mb-3">
                        <div className="p-2 rounded-lg bg-emerald-500 text-white">
                          <i className="fas fa-user-plus"></i>
                        </div>
                        <div className="ml-3">
                          <div className="font-semibold text-gray-900">New Student</div>
                          <div className="text-xs text-gray-500">Admission</div>
                        </div>
                      </div>
                      <div className="text-xs text-emerald-600 group-hover:text-emerald-700 transition-colors">
                        <i className="fas fa-arrow-right ml-1"></i>
                      </div>
                    </button>

                    <button 
                      onClick={() => setActiveTab('settings')}
                      className="group bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 text-left hover:from-gray-100 hover:to-gray-200 transition-all duration-300 border border-gray-200"
                    >
                      <div className="flex items-center mb-3">
                        <div className="p-2 rounded-lg bg-gray-600 text-white">
                          <i className="fas fa-cog"></i>
                        </div>
                        <div className="ml-3">
                          <div className="font-semibold text-gray-900">Settings</div>
                          <div className="text-xs text-gray-500">Configure</div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-600 group-hover:text-gray-700 transition-colors">
                        <i className="fas fa-arrow-right ml-1"></i>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                    <i className="fas fa-history text-blue-500 mr-3"></i>
                    Recent Activity
                  </h3>
                  <div className="space-y-4">
                    {students.slice(0, 3).map((student) => (
                      <div key={student.id} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-100 to-emerald-50 flex items-center justify-center">
                            <i className="fas fa-user text-emerald-600"></i>
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{student.name}</div>
                            <div className="text-xs text-gray-500">Admitted {student.admissionDate}</div>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          student.status === 'active'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {student.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Projects</h2>
                      <p className="text-gray-500 mt-1">Manage your portfolio projects</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {selectedProjects.length > 0 && (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-600">{selectedProjects.length} selected</span>
                          <button 
                            onClick={handleBulkDeleteProjects}
                            className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
                          >
                            Delete Selected
                          </button>
                        </div>
                      )}
                      <button
                        onClick={() => setShowNewProjectModal(true)}
                        className="px-5 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2"
                      >
                        <i className="fas fa-plus"></i>
                        Add Project
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gradient-to-r from-gray-50 to-gray-100/50">
                        <th className="px-6 py-4 text-left">
                          <input
                            type="checkbox"
                            checked={selectedProjects.length === projects.length && projects.length > 0}
                            onChange={() => toggleAll(projects, selectedProjects, setSelectedProjects)}
                            className="rounded-lg border-gray-300 text-blue-500 focus:ring-blue-500"
                          />
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Project</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Category</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {projects.map((project) => (
                        <tr key={project.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <input
                              type="checkbox"
                              checked={selectedProjects.includes(project.id)}
                              onChange={() => toggleSelection(project.id, selectedProjects, setSelectedProjects)}
                              className="rounded-lg border-gray-300 text-blue-500 focus:ring-blue-500"
                            />
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-4">
                              <div className="relative">
                                <img src={project.imageUrl} className="w-12 h-12 rounded-xl object-cover shadow" alt="" />
                                {project.isActive && (
                                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                                )}
                              </div>
                              <div>
                                <div className="font-semibold text-gray-900">{project.title}</div>
                                <div className="text-sm text-gray-500 truncate max-w-xs">{project.description}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => handleToggleProject(project.id)}
                              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                                project.isActive 
                                  ? 'bg-gradient-to-r from-green-100 to-green-50 text-green-700 hover:from-green-200'
                                  : 'bg-gradient-to-r from-red-100 to-red-50 text-red-700 hover:from-red-200'
                              }`}
                            >
                              {project.isActive ? 'Active' : 'Inactive'}
                            </button>
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-3 py-1.5 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                              {project.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-gray-500">{project.createdAt}</td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => setShowDeleteConfirm({
                                type: 'project',
                                id: project.id,
                                title: project.title
                              })}
                              className="px-4 py-2 bg-gradient-to-r from-red-100 to-red-50 text-red-600 rounded-lg text-sm font-semibold hover:from-red-200 transition-all"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Canteen Tab */}
          {activeTab === 'canteen' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Canteen Management</h2>
                      <p className="text-gray-500 mt-1">Manage food items and menu</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {selectedCanteenItems.length > 0 && (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-600">{selectedCanteenItems.length} selected</span>
                          <button 
                            onClick={handleBulkDeleteCanteenItems}
                            className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
                          >
                            Delete Selected
                          </button>
                        </div>
                      )}
                      <button
                        onClick={() => setShowNewCanteenItemModal(true)}
                        className="px-5 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all shadow-lg shadow-purple-500/20 flex items-center gap-2"
                      >
                        <i className="fas fa-plus"></i>
                        Add Item
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {canteenItems.map((item) => (
                      <div key={item.id} className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 group">
                        <div className="relative">
                          <img 
                            className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            src={item.imageUrl} 
                            alt={item.name} 
                          />
                          <div className="absolute top-4 right-4">
                            <input
                              type="checkbox"
                              checked={selectedCanteenItems.includes(item.id)}
                              onChange={() => toggleSelection(item.id, selectedCanteenItems, setSelectedCanteenItems)}
                              className="rounded-lg border-gray-300 text-purple-500 focus:ring-purple-500"
                            />
                          </div>
                          {item.popular && (
                            <div className="absolute top-4 left-4">
                              <span className="px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg">
                                <i className="fas fa-star mr-1"></i> Popular
                              </span>
                            </div>
                          )}
                          <div className="absolute bottom-4 left-4">
                            <span className="px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg">
                              ₹{item.price}
                            </span>
                          </div>
                        </div>
                        <div className="p-6">
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="text-lg font-bold text-gray-900">{item.name}</h4>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              item.available 
                                ? 'bg-gradient-to-r from-green-100 to-green-50 text-green-700'
                                : 'bg-gradient-to-r from-red-100 to-red-50 text-red-700'
                            }`}>
                              {item.available ? 'Available' : 'Unavailable'}
                            </span>
                          </div>
                          <p className="text-sm text-gray-500 mb-4 line-clamp-2">{item.description}</p>
                          <div className="flex justify-between items-center">
                            <div className="text-xs text-gray-400">
                              <i className="fas fa-fire mr-1"></i> {item.calories} cal
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleToggleCanteenItem(item.id)}
                                className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-100 to-blue-50 text-blue-600 hover:from-blue-200 flex items-center justify-center"
                              >
                                <i className={`fas fa-${item.available ? 'eye-slash' : 'eye'}`}></i>
                              </button>
                              <button
                                onClick={() => setShowDeleteConfirm({
                                  type: 'canteen',
                                  id: item.id,
                                  title: item.name
                                })}
                                className="w-10 h-10 rounded-xl bg-gradient-to-r from-red-100 to-red-50 text-red-600 hover:from-red-200 flex items-center justify-center"
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Admission Tab */}
          {activeTab === 'admission' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Student Admissions</h2>
                      <p className="text-gray-500 mt-1">Manage student admissions and records</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {selectedStudents.length > 0 && (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-600">{selectedStudents.length} selected</span>
                          <button 
                            onClick={handleBulkDeleteStudents}
                            className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
                          >
                            Delete Selected
                          </button>
                        </div>
                      )}
                      <button
                        onClick={() => setShowNewStudentModal(true)}
                        className="px-5 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2"
                      >
                        <i className="fas fa-user-plus"></i>
                        New Admission
                      </button>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gradient-to-r from-gray-50 to-gray-100/50">
                        <th className="px-6 py-4 text-left">
                          <input
                            type="checkbox"
                            checked={selectedStudents.length === students.length && students.length > 0}
                            onChange={() => toggleAll(students, selectedStudents, setSelectedStudents)}
                            className="rounded-lg border-gray-300 text-emerald-500 focus:ring-emerald-500"
                          />
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Student</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Course</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Fees</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {students.map((student) => (
                        <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <input
                              type="checkbox"
                              checked={selectedStudents.includes(student.id)}
                              onChange={() => toggleSelection(student.id, selectedStudents, setSelectedStudents)}
                              className="rounded-lg border-gray-300 text-emerald-500 focus:ring-emerald-500"
                            />
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-100 to-emerald-50 flex items-center justify-center">
                                <i className="fas fa-user text-emerald-600"></i>
                              </div>
                              <div>
                                <div className="font-semibold text-gray-900">{student.name}</div>
                                <div className="text-sm text-gray-500">{student.email}</div>
                                <div className="text-xs text-gray-400">{student.phone}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <div className="font-medium text-gray-900">{student.course}</div>
                              <div className="text-sm text-gray-500">Sem {student.semester}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => handleToggleStudent(student.id)}
                              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                                student.status === 'active'
                                  ? 'bg-gradient-to-r from-emerald-100 to-emerald-50 text-emerald-700 hover:from-emerald-200'
                                  : student.status === 'graduated'
                                  ? 'bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 hover:from-blue-200'
                                  : 'bg-gradient-to-r from-red-100 to-red-50 text-red-700 hover:from-red-200'
                              }`}
                            >
                              {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                            </button>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <div className="font-medium text-gray-900">
                                ₹{student.fees.paid.toLocaleString()}/₹{student.fees.total.toLocaleString()}
                              </div>
                              <div className="text-sm text-red-600">
                                Due: ₹{student.fees.due.toLocaleString()}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => setShowDeleteConfirm({
                                type: 'student',
                                id: student.id,
                                title: student.name
                              })}
                              className="px-4 py-2 bg-gradient-to-r from-red-100 to-red-50 text-red-600 rounded-lg text-sm font-semibold hover:from-red-200 transition-all"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Settings Tab - Only Admission Settings */}
          {activeTab === 'settings' && (
            <div className="space-y-8 animate-fadeIn">
              <div className="bg-gradient-to-br from-white to-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-2xl font-bold text-gray-900">Admission Settings</h2>
                  <p className="text-gray-500 mt-1">Configure student admission parameters</p>
                </div>

                <div className="p-6 space-y-8">
                  {/* Admission Status */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                      <i className="fas fa-door-open text-emerald-600 mr-3"></i>
                      Admission Status
                    </h3>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100/50 rounded-xl">
                      <div className="flex items-center">
                        <div className="p-3 rounded-lg bg-gradient-to-r from-emerald-100 to-emerald-50 mr-4">
                          <i className="fas fa-check-circle text-emerald-600"></i>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">Admission Status</div>
                          <div className="text-sm text-gray-500">Control whether admissions are open or closed</div>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={admissionSettings.admissionOpen}
                          onChange={(e) => setAdmissionSettings({
                            ...admissionSettings,
                            admissionOpen: e.target.checked
                          })}
                          className="sr-only peer"
                        />
                        <div className="w-14 h-7 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-emerald-600"></div>
                      </label>
                    </div>
                  </div>

                  {/* Age Limits */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                      <i className="fas fa-user-clock text-blue-600 mr-3"></i>
                      Age Limits
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gradient-to-r from-blue-50 to-blue-100/50 p-6 rounded-xl">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Age</label>
                        <input
                          type="number"
                          value={admissionSettings.minAge}
                          onChange={(e) => setAdmissionSettings({
                            ...admissionSettings,
                            minAge: parseInt(e.target.value)
                          })}
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <p className="text-sm text-gray-500 mt-2">Minimum age required for admission</p>
                      </div>
                      <div className="bg-gradient-to-r from-purple-50 to-purple-100/50 p-6 rounded-xl">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Maximum Age</label>
                        <input
                          type="number"
                          value={admissionSettings.maxAge}
                          onChange={(e) => setAdmissionSettings({
                            ...admissionSettings,
                            maxAge: parseInt(e.target.value)
                          })}
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                        <p className="text-sm text-gray-500 mt-2">Maximum age allowed for admission</p>
                      </div>
                    </div>
                  </div>

                  {/* Capacity */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                      <i className="fas fa-users text-amber-600 mr-3"></i>
                      Capacity
                    </h3>
                    <div className="bg-gradient-to-r from-amber-50 to-amber-100/50 p-6 rounded-xl">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Maximum Students</label>
                      <input
                        type="number"
                        value={admissionSettings.maxStudents}
                        onChange={(e) => setAdmissionSettings({
                          ...admissionSettings,
                          maxStudents: parseInt(e.target.value)
                        })}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      />
                      <div className="mt-4">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>Current: {students.length}</span>
                          <span>Capacity: {admissionSettings.maxStudents}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${Math.min((students.length / admissionSettings.maxStudents) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Required Documents */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                      <i className="fas fa-file-alt text-red-600 mr-3"></i>
                      Required Documents
                    </h3>
                    <div className="bg-gradient-to-r from-red-50 to-red-100/50 p-6 rounded-xl">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Documents (comma separated)
                      </label>
                      <input
                        type="text"
                        value={admissionSettings.requiredDocuments.join(', ')}
                        onChange={(e) => setAdmissionSettings({
                          ...admissionSettings,
                          requiredDocuments: e.target.value.split(',').map(d => d.trim()).filter(d => d)
                        })}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="Marksheet, ID Proof, Passport Photo"
                      />
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {admissionSettings.requiredDocuments.map((doc, index) => (
                          <div key={index} className="flex items-center p-3 bg-white rounded-lg border border-gray-200">
                            <i className="fas fa-file text-gray-400 mr-3"></i>
                            <span className="text-sm text-gray-700">{doc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-6 border-t border-gray-200">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={handleAdmissionSettingsReset}
                        className="px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 font-semibold rounded-xl hover:shadow-lg transition-all flex-1"
                      >
                        Reset to Defaults
                      </button>
                      <button
                        onClick={handleAdmissionSettingsSave}
                        className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all shadow-lg shadow-emerald-500/20 flex-1"
                      >
                        Save Settings
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* New Project Modal */}
      {showNewProjectModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">Add New Project</h3>
              <p className="text-gray-500 mt-2">Fill in the project details</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project Title *</label>
                  <input
                    type="text"
                    value={newProject.title}
                    onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="My Awesome Project"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Version</label>
                  <input
                    type="text"
                    value={newProject.version}
                    onChange={(e) => setNewProject({...newProject, version: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="1.0.0"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                  <textarea
                    value={newProject.description}
                    onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe your project..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={newProject.category}
                    onChange={(e) => setNewProject({...newProject, category: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Web">Web</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Desktop">Desktop</option>
                    <option value="AI/ML">AI/ML</option>
                    <option value="Game">Game</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority (1-10)</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={newProject.priority}
                    onChange={(e) => setNewProject({...newProject, priority: parseInt(e.target.value)})}
                    className="w-full"
                  />
                  <div className="text-sm text-gray-500 text-center mt-2">
                    Priority: <span className="font-bold">{newProject.priority}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-4">
              <button
                onClick={() => setShowNewProjectModal(false)}
                className="px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 font-semibold rounded-xl hover:shadow-lg transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleAddProject}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all shadow-lg shadow-blue-500/20"
              >
                Add Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Canteen Item Modal */}
      {showNewCanteenItemModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">Add New Canteen Item</h3>
              <p className="text-gray-500 mt-2">Add item to canteen menu</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Item Name *</label>
                  <input
                    type="text"
                    value={newCanteenItem.name}
                    onChange={(e) => setNewCanteenItem({...newCanteenItem, name: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Burger, Pizza, etc."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price (₹) *</label>
                  <input
                    type="number"
                    value={newCanteenItem.price}
                    onChange={(e) => setNewCanteenItem({...newCanteenItem, price: parseFloat(e.target.value)})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="120"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={newCanteenItem.category}
                    onChange={(e) => setNewCanteenItem({...newCanteenItem, category: e.target.value as any})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="food">Food</option>
                    <option value="drink">Drink</option>
                    <option value="snack">Snack</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Calories</label>
                  <input
                    type="number"
                    value={newCanteenItem.calories}
                    onChange={(e) => setNewCanteenItem({...newCanteenItem, calories: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="350"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={newCanteenItem.description}
                    onChange={(e) => setNewCanteenItem({...newCanteenItem, description: e.target.value})}
                    rows={2}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Describe the item..."
                  />
                </div>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={newCanteenItem.available}
                      onChange={(e) => setNewCanteenItem({...newCanteenItem, available: e.target.checked})}
                      className="rounded border-gray-300 text-purple-500 focus:ring-purple-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Available</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={newCanteenItem.popular}
                      onChange={(e) => setNewCanteenItem({...newCanteenItem, popular: e.target.checked})}
                      className="rounded border-gray-300 text-purple-500 focus:ring-purple-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Mark as Popular</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-4">
              <button
                onClick={() => setShowNewCanteenItemModal(false)}
                className="px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 font-semibold rounded-xl hover:shadow-lg transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCanteenItem}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all shadow-lg shadow-purple-500/20"
              >
                Add Item
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Student Modal */}
      {showNewStudentModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">New Student Admission</h3>
              <p className="text-gray-500 mt-2">Register a new student</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    value={newStudent.email}
                    onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                  <input
                    type="tel"
                    value={newStudent.phone}
                    onChange={(e) => setNewStudent({...newStudent, phone: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="9876543210"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Course</label>
                  <select
                    value={newStudent.course}
                    onChange={(e) => setNewStudent({...newStudent, course: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Electrical Engineering">Electrical Engineering</option>
                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                    <option value="Civil Engineering">Civil Engineering</option>
                    <option value="Business Administration">Business Administration</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Semester</label>
                  <select
                    value={newStudent.semester}
                    onChange={(e) => setNewStudent({...newStudent, semester: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                      <option key={sem} value={sem}>Semester {sem}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={newStudent.status}
                    onChange={(e) => setNewStudent({...newStudent, status: e.target.value as any})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Fees Paid (₹)</label>
                  <input
                    type="number"
                    value={newStudent.fees?.paid || 0}
                    onChange={(e) => setNewStudent({
                      ...newStudent,
                      fees: { ...newStudent.fees!, paid: parseFloat(e.target.value) }
                    })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Total Fees (₹)</label>
                  <input
                    type="number"
                    value={newStudent.fees?.total || 50000}
                    onChange={(e) => setNewStudent({
                      ...newStudent,
                      fees: { ...newStudent.fees!, total: parseFloat(e.target.value) }
                    })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-4">
              <button
                onClick={() => setShowNewStudentModal(false)}
                className="px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 font-semibold rounded-xl hover:shadow-lg transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleAddStudent}
                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all shadow-lg shadow-emerald-500/20"
              >
                Register Student
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl">
            <div className="p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-red-100 to-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-exclamation-triangle text-3xl text-red-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Confirm Delete</h3>
              <p className="text-gray-500 mb-8">
                Are you sure you want to delete "{showDeleteConfirm.title}"? 
                This action cannot be undone.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 font-semibold rounded-xl hover:shadow-lg transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (showDeleteConfirm.type === 'project') {
                      handleDeleteProject(showDeleteConfirm.id);
                    } else if (showDeleteConfirm.type === 'canteen') {
                      handleDeleteCanteenItem(showDeleteConfirm.id);
                    } else {
                      handleDeleteStudent(showDeleteConfirm.id);
                    }
                  }}
                  className="flex-1 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Admin;