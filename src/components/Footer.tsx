import { Dumbbell, Instagram, Twitter, Linkedin, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (id: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal-950 border-t border-charcoal-850/80 pt-16 pb-8 relative overflow-hidden">
      
      {/* Light flares */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Logo and brand pitch */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 cursor-pointer" onClick={handleScrollToTop}>
              <div className="p-2 bg-charcoal-900 rounded border border-gold/20">
                <Dumbbell className="w-5 h-5 text-gold" />
              </div>
              <span className="font-display text-lg font-black tracking-wider text-white">
                IRON <span className="text-gold">FORGE</span>
              </span>
            </div>
            
            <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
              India&apos;s ultimate strength club and physical performance lab. We design uncompromising environments and structured protocols for elite results.
            </p>

            <div className="flex items-center gap-3 text-gray-400">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-charcoal-900 hover:text-gold transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-charcoal-900 hover:text-gold transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded bg-charcoal-900 hover:text-gold transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase">
              CLUB DIRECTORY
            </h4>
            <ul className="space-y-2.5 font-sans text-xs">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'about', label: 'About Us' },
                { id: 'programs', label: 'Forge Protocols' },
                { id: 'trainers', label: 'Master Coaches' },
                { id: 'pricing', label: 'Membership Plans' },
                { id: 'gallery', label: 'Transformations' },
                { id: 'contact', label: 'Club Concierge' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    id={`footer-nav-btn-${link.id}`}
                    onClick={() => {
                      onNavigate(link.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Operational hours */}
          <div className="space-y-4">
            <h4 className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase">
              CLUB OPERATING CLOCK
            </h4>
            <ul className="space-y-3 font-mono text-[11px] text-gray-400">
              <li className="flex justify-between border-b border-charcoal-900 pb-2">
                <span>MONDAY - FRIDAY</span>
                <span className="text-white">5:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-charcoal-900 pb-2">
                <span>SATURDAY</span>
                <span className="text-white">5:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between pb-1">
                <span>SUNDAY</span>
                <span className="text-white">8:00 AM - 8:00 PM</span>
              </li>
            </ul>
            <div className="pt-2">
              <span className="inline-block px-2 py-1 rounded bg-gold/10 border border-gold/20 font-mono text-[9px] text-gold font-bold uppercase tracking-widest">
                CLOSED ON NATIONAL HOLIDAYS
              </span>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h4 className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase">
              CONCIERGE GAZETTE
            </h4>
            <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
              Subscribe to receive advanced training articles, biometric updates, and priority invitations to club retreats.
            </p>
            
            <form onSubmit={(e) => e.preventDefault()} className="flex">
              <input
                id="footer-email-input"
                type="email"
                placeholder="Email vector..."
                className="w-full bg-charcoal-900 border border-charcoal-800 rounded-l p-2.5 text-xs text-white focus:outline-none focus:border-gold placeholder-gray-600"
              />
              <button
                id="footer-email-submit"
                type="submit"
                className="px-4 bg-gold hover:bg-gold-light text-black font-display font-bold text-xs rounded-r transition-all"
              >
                JOIN
              </button>
            </form>
          </div>

        </div>

        {/* Bottom copyright & Up button */}
        <div className="pt-8 border-t border-charcoal-850/80 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-gray-500">
          <div>
            &copy; {currentYear} IRON FORGE FITNESS. ALL RIGHTS RESERVED &bull; FORGED BY LUXURY CODING AGENCY.
          </div>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => { onNavigate('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="hover:text-gold transition-colors focus:outline-none"
            >
              PRIVACY CODE
            </button>
            <button 
              onClick={() => { onNavigate('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="hover:text-gold transition-colors focus:outline-none"
            >
              MEMBERSHIP RULES
            </button>
            <button
              id="footer-back-to-top"
              onClick={handleScrollToTop}
              className="p-2 rounded bg-charcoal-900 border border-charcoal-850 text-gold hover:text-white transition-colors"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
