import { motion } from 'motion/react';
import { ArrowRight, Trophy, Sparkles, ShieldCheck } from 'lucide-react';
import Hero from '../components/Hero';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="space-y-12">
      {/* Hero Component */}
      <Hero 
        onExplorePlans={() => onNavigate('pricing')}
        onExplorePrograms={() => onNavigate('programs')}
      />

      {/* Brand Ethos Welcome Section */}
      <section className="py-20 bg-charcoal-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-at-t from-gold/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="font-mono text-xs font-bold tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
                A NEW ERA OF STRENGTH
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-white">
                THE PREMIER STRENGTH CLUB FOR <span className="text-gold">ATHLETIC ELITES</span>
              </h2>
              <p className="font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed">
                At Iron Forge Fitness, we believe physical transformation is a precise science. We have eliminated the superficial gimmicks of traditional gyms to create an elite environment equipped with calibrated competition-grade gear, advanced force-plate diagnostic equipment, and medical-grade recovery suites.
              </p>
              <p className="font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed">
                Whether your target is extreme neuromuscular overloading, olympic lifting optimization, or master-level coaching, you are guided step-by-step by certified coaches with advanced exercise science degrees.
              </p>
              
              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  id="home-welcome-about-btn"
                  onClick={() => onNavigate('about')}
                  className="px-6 py-3 rounded bg-gold hover:bg-gold-light text-black font-display font-bold text-xs tracking-widest transition-all flex items-center gap-2"
                >
                  READ OUR PHILOSOPHY
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-xl overflow-hidden border border-gold/20 shadow-2xl shadow-black/80"
            >
              <div className="aspect-video relative">
                <img
                  src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=1200"
                  alt="Elite Barbells Platform"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-lg bg-charcoal-900/90 border border-gold/20 backdrop-blur-md flex items-center justify-between">
                  <div>
                    <div className="font-mono text-[10px] text-gold font-bold tracking-widest">CURRENT FOCUS</div>
                    <div className="font-display text-sm font-bold text-white tracking-wide">COMPETITION PLATFORM B3</div>
                  </div>
                  <span className="font-mono text-xs text-gold font-extrabold px-2.5 py-1 rounded bg-gold/10">ACTIVE</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Feature Bento Showcase */}
      <section className="py-16 bg-charcoal-950/60 border-t border-b border-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase">
              EXECUTIVE EXPLORATION
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-black text-white mt-2">
              DISCOVER THE IRON FORGE EXPERIENCE
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Box 1 */}
            <motion.div 
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="p-8 rounded-lg bg-charcoal-900 border border-charcoal-800 hover:border-gold/30 transition-all cursor-pointer flex flex-col justify-between h-[300px]"
              onClick={() => onNavigate('programs')}
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="font-display text-lg font-bold text-white tracking-wide">FORGE PROTOCOLS</h4>
                <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
                  Browse our tailored high-performance training tracks, specialized powerlifting programs, and sports recovery protocols.
                </p>
              </div>
              <div className="font-mono text-[10px] text-gold font-bold tracking-widest flex items-center gap-1.5 pt-4">
                VIEW RECRUIT TRACKS <ArrowRight className="w-3 h-3" />
              </div>
            </motion.div>

            {/* Box 2 */}
            <motion.div 
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="p-8 rounded-lg bg-charcoal-900 border border-charcoal-800 hover:border-gold/30 transition-all cursor-pointer flex flex-col justify-between h-[300px]"
              onClick={() => onNavigate('trainers')}
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                  <Trophy className="w-5 h-5" />
                </div>
                <h4 className="font-display text-lg font-bold text-white tracking-wide">ELITE COACHING STAFF</h4>
                <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
                  Meet our certified masters of bio-mechanics, national champions, and specialized sports nutritionist advisors.
                </p>
              </div>
              <div className="font-mono text-[10px] text-gold font-bold tracking-widest flex items-center gap-1.5 pt-4">
                MEET THE STAFF <ArrowRight className="w-3 h-3" />
              </div>
            </motion.div>

            {/* Box 3 */}
            <motion.div 
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="p-8 rounded-lg bg-charcoal-900 border border-charcoal-800 hover:border-gold/30 transition-all cursor-pointer flex flex-col justify-between h-[300px]"
              onClick={() => onNavigate('pricing')}
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-display text-lg font-bold text-white tracking-wide">MEMBERSHIP ACCESS</h4>
                <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
                  Review our transparent tiered membership levels, luxury inclusions, recovery wing amenities, and diagnostic calculations.
                </p>
              </div>
              <div className="font-mono text-[10px] text-gold font-bold tracking-widest flex items-center gap-1.5 pt-4">
                EXPLORE PLANS <ArrowRight className="w-3 h-3" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Dynamic CTA Banner */}
      <section className="py-12 bg-gradient-to-r from-gold-dark/20 to-charcoal-950 border border-gold/10 rounded-xl max-w-7xl mx-auto px-6 sm:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h4 className="font-display text-xl sm:text-2xl font-black text-white">READY TO EXCEED YOUR PHYSICAL CAPABILITIES?</h4>
          <p className="font-sans text-xs sm:text-sm text-gray-400 font-light">Join the ranks of elite physicists and athletes at Iron Forge today.</p>
        </div>
        <button
          id="home-cta-contact-btn"
          onClick={() => onNavigate('contact')}
          className="w-full md:w-auto px-8 py-3.5 rounded bg-gold hover:bg-gold-light text-black font-display font-bold text-xs tracking-widest transition-all uppercase whitespace-nowrap"
        >
          CONNECT WITH CONCIERGE
        </button>
      </section>
    </div>
  );
}
