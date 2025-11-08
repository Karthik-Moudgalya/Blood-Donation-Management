import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DonorRegistration from './pages/DonorRegistration';
import BloodRequest from './pages/BloodRequest';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';
import Contact from './pages/Contact';

type Page = 'home' | 'register' | 'request' | 'admin' | 'dashboard' | 'about' | 'contact';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'register':
        return <DonorRegistration onNavigate={handleNavigate} />;
      case 'request':
        return <BloodRequest onNavigate={handleNavigate} />;
      case 'admin':
        return <AdminLogin onNavigate={handleNavigate} />;
      case 'dashboard':
        return <AdminDashboard onNavigate={handleNavigate} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  const shouldShowHeaderFooter = currentPage !== 'dashboard';

  return (
    <div className="min-h-screen bg-white">
      {shouldShowHeaderFooter && (
        <Header currentPage={currentPage} onNavigate={handleNavigate} />
      )}
      
      <main>
        {renderPage()}
      </main>
      
      {shouldShowHeaderFooter && <Footer />}
    </div>
  );
}

export default App;