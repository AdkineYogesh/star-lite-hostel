
import React, { useState, useEffect } from 'react';
import { User, Project, Post, UserRole } from './types';
import { INITIAL_USER, MOCK_PROJECTS, MOCK_POSTS } from './constants';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Canteen from './pages/Canteen';
import Rooms from './pages/Rooms';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Documentation from './pages/Documentation';
import Admission from './pages/Admission';
import FacilityRules from './pages/FacilityRules';
import Contact from './pages/Contact';
import Complaints from './pages/Complaints';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);

  // Persistence simulation
  useEffect(() => {
    const savedUser = localStorage.getItem('bmh_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);


  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };



  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('bmh_user', JSON.stringify(u));
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('bmh_user');
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home
          onNavigate={handleNavigate}
          projects={projects.slice(0, 3)}
          posts={posts.slice(0, 2)}
        />;
      case 'projects':
        return <Projects projects={projects} onNavigate={handleNavigate} />;


      case 'rooms':
        return <Rooms onNavigate={handleNavigate} />;


      case 'canteen':
        return <Canteen onNavigate={handleNavigate} />;


      case 'documentation':
        return <Documentation onNavigate={handleNavigate} />;



      case 'admission':
        return <Admission onNavigate={handleNavigate} />;


      case 'facility-rules':
        return <FacilityRules onNavigate={handleNavigate} />;

      case 'contact':
        return <Contact onNavigate={handleNavigate} />;



      case 'complaints':
        return <Complaints onNavigate={handleNavigate} />;



      case 'admin':
        return user?.role === UserRole.ADMIN ? (
          <Admin
            projects={projects}
            setProjects={setProjects}
            posts={posts}
            setPosts={setPosts}
          />
        ) : <Home onNavigate={handleNavigate} projects={projects} posts={posts} />;
      case 'login':
        return <Login onLogin={handleLogin} />;
      default:
        return <Home onNavigate={handleNavigate} projects={projects} posts={posts} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 overflow-x-hidden">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        user={user}
        onLogout={handleLogout}
      />

      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
