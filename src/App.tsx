import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProgramsPage from './pages/ProgramsPage';
import TrainersPage from './pages/TrainersPage';
import PricingPage from './pages/PricingPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [prepopulatedInterest, setPrepopulatedInterest] = useState('');

  // Handle Hash routing for actual Multipage behavior and history support
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const validPages = ['home', 'about', 'programs', 'trainers', 'pricing', 'gallery', 'contact'];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      } else {
        // Default route fallback
        setCurrentPage('home');
        window.location.hash = '#home';
      }
    };

    // Initialize
    if (!window.location.hash) {
      window.location.hash = '#home';
    } else {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (pageId: string) => {
    window.location.hash = `#${pageId}`;
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookProgram = (programName: string) => {
    setPrepopulatedInterest(programName);
    handleNavigate('contact');
  };

  const handleSelectPlan = (planName: string) => {
    setPrepopulatedInterest(planName);
    handleNavigate('contact');
  };

  // Render correct Page component based on active page route
  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <HomePage onNavigate={handleNavigate} />
          </motion.div>
        );
      case 'about':
        return (
          <motion.div
            key="about"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <AboutPage />
          </motion.div>
        );
      case 'programs':
        return (
          <motion.div
            key="programs"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <ProgramsPage onBookProgram={handleBookProgram} />
          </motion.div>
        );
      case 'trainers':
        return (
          <motion.div
            key="trainers"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <TrainersPage />
          </motion.div>
        );
      case 'pricing':
        return (
          <motion.div
            key="pricing"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <PricingPage onSelectPlan={handleSelectPlan} />
          </motion.div>
        );
      case 'gallery':
        return (
          <motion.div
            key="gallery"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <GalleryPage />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <ContactPage 
              prepopulatedInterest={prepopulatedInterest}
              onClearPrepopulate={() => setPrepopulatedInterest('')}
            />
          </motion.div>
        );
      default:
        return (
          <motion.div
            key="fallback"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <HomePage onNavigate={handleNavigate} />
          </motion.div>
        );
    }
  };

  return (
    <div className="bg-charcoal-950 text-white min-h-screen relative font-sans flex flex-col justify-between">
      <div>
        {/* Sticky Header with active page state */}
        <Header currentPage={currentPage} onNavigate={handleNavigate} />

        {/* Dynamic Main App Area with fluid animation page routes */}
        <main className="pb-16 min-h-[70vh]">
          <AnimatePresence mode="wait">
            {renderPageContent()}
          </AnimatePresence>
        </main>
      </div>

      {/* Directory Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating Scroll to Top button */}
      <ScrollToTop />
    </div>
  );
}
