import { motion } from 'motion/react';
import { ShieldCheck, Flame, Trophy, Play, ArrowDown } from 'lucide-react';

interface HeroProps {
  onExplorePlans: () => void;
  onExplorePrograms: () => void;
}

export default function Hero({ onExplorePlans, onExplorePrograms }: HeroProps) {
  const stats = [
    { value: '18,000+', label: 'SQ. FEET ARENA', icon: Flame },
    { value: '25+', label: 'CERTIFIED ELITE COACHES', icon: Trophy },
    { value: '24/7', label: 'EXCLUSIVE MEMBER ACCESS', icon: ShieldCheck },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-charcoal-950 overflow-hidden pt-20"
    >
      {/* Cinematic Media Background with Gradient Masks */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920"
          alt="Iron Forge Cinematic Arena"
          className="w-full h-full object-cover object-center opacity-40 scale-105 filter brightness-75 contrast-110 saturate-75"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-transparent to-charcoal-950" />
        {/* Golden ambient light flares */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gold-dark/10 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center py-16 md:py-24">
        
        {/* Luxury Gold Sub-banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel mb-8 border border-gold/30"
        >
          <span className="w-2 h-2 rounded-full bg-gold animate-ping" />
          <span className="font-mono text-[10px] sm:text-xs font-bold tracking-widest text-gold-light">
            THE PREMIER PHYSICAL LAB &bull; MUMBAI &bull; DELHI
          </span>
        </motion.div>

        {/* Head-turning Display Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter text-white leading-[0.95] mb-6"
        >
          FORGE YOUR <br />
          <span className="text-gold-gradient relative inline-block">
            PHYSICAL DESTINY
            <span className="absolute bottom-1 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />
          </span>
        </motion.h1>

        {/* Authoritative Slogan */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto font-sans text-sm sm:text-base md:text-lg text-gray-300 font-light leading-relaxed mb-10"
        >
          We don&apos;t build regular memberships. We forge relentless physiques. Step into India&apos;s most luxurious and uncompromising athletic strength club.
        </motion.p>

        {/* Interactive Call-to-Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            id="hero-explore-plans-btn"
            onClick={onExplorePlans}
            className="w-full sm:w-auto px-8 py-4 rounded-md font-display text-xs font-bold tracking-widest bg-gold hover:bg-gold-light text-black transition-all duration-300 shadow-xl shadow-gold/10 hover:shadow-gold/20 flex items-center justify-center gap-2 group"
          >
            INITIATE MEMBERSHIP
            <span className="group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
          </button>
          
          <button
            id="hero-explore-programs-btn"
            onClick={onExplorePrograms}
            className="w-full sm:w-auto px-8 py-4 rounded-md font-display text-xs font-bold tracking-widest bg-transparent hover:bg-charcoal-800 border-2 border-charcoal-600 hover:border-gold text-white transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Play className="w-3.5 h-3.5 text-gold" />
            EXPLORE PROGRAMS
          </button>
        </motion.div>

        {/* Dynamic Elite Counters Block */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto pt-8 border-t border-charcoal-800/80"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="flex items-center justify-center md:justify-start gap-4 p-4 rounded-lg bg-charcoal-900/40 backdrop-blur-sm border border-charcoal-800/50"
              >
                <div className="p-3 rounded-lg bg-charcoal-800/80 border border-gold/10 text-gold shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="font-mono text-2xl font-black text-white leading-none">
                    {stat.value}
                  </div>
                  <div className="font-display text-[10px] font-bold tracking-widest text-gold-light mt-1">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Scroll Prompt Arrow */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-50 hidden md:block">
          <ArrowDown className="w-5 h-5 text-gold" />
        </div>

      </div>
    </section>
  );
}
