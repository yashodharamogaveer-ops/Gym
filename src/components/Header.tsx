import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, Menu, X, PhoneCall, Award } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (pageId: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'programs', label: 'PROGRAMS' },
    { id: 'trainers', label: 'TRAINERS' },
    { id: 'pricing', label: 'PRICING' },
    { id: 'gallery', label: 'GALLERY' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-4 bg-charcoal-950/90 backdrop-blur-md border-b border-gold/20 shadow-lg shadow-black/50'
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo with Luxurious Gold Core */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="relative p-2.5 bg-gradient-to-br from-charcoal-800 to-charcoal-900 rounded-lg border border-gold/30 group-hover:border-gold transition-all duration-300">
              <Dumbbell className="w-6 h-6 text-gold animate-pulse" />
              <div className="absolute -inset-0.5 bg-gold/10 rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-black tracking-wider text-white flex items-center gap-1.5 leading-none">
                IRON <span className="text-gold">FORGE</span>
              </span>
              <span className="font-mono text-[9px] text-gray-400 tracking-widest leading-none mt-1">
                FITNESS &bull; EST. 2026
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-btn-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 font-display text-xs font-bold tracking-widest transition-all duration-300 ${
                  currentPage === item.id
                    ? 'text-gold'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-gold-dark via-gold to-gold-light"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Premium CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://wa.me/919999999999?text=Hello%20Iron%20Forge%20Fitness!%20I%20am%20interested%20in%20initiating%20an%20elite%20membership."
              target="_blank"
              rel="noopener noreferrer"
              id="cta-whatsapp-header"
              className="px-5 py-2.5 font-display text-xs font-bold tracking-widest rounded-md bg-transparent border border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300 flex items-center gap-2"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              CLUB CONCIERGE
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-300 hover:text-gold transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden w-full bg-charcoal-950/95 border-b border-gold/20 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`nav-btn-mobile-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-4 py-3 font-display text-sm font-bold tracking-widest rounded-md ${
                    currentPage === item.id
                      ? 'bg-gold/10 text-gold border-l-2 border-gold'
                      : 'text-gray-300 hover:bg-charcoal-900 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 px-4">
                <a
                  href="https://wa.me/919999999999?text=Hello%20Iron%20Forge%20Fitness!%20I%20am%20interested%20in%20initiating%20an%20elite%20membership."
                  target="_blank"
                  rel="noopener noreferrer"
                  id="cta-whatsapp-header-mobile"
                  className="w-full py-3.5 font-display text-xs font-bold tracking-widest rounded-md bg-gold text-black hover:bg-gold-light transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-gold/10"
                >
                  <PhoneCall className="w-4 h-4" />
                  CONNECT ON WHATSAPP
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
