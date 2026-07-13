import { motion } from 'motion/react';
import About from '../components/About';
import { Target, Users, Landmark, Flame } from 'lucide-react';

export default function AboutPage() {
  const highlights = [
    {
      label: 'OUR PILLARS',
      title: 'PRECISION, STRENGTH, & RECOVERY',
      desc: 'We are built upon three core operational directives. Precision in mechanical movement patterns, pure raw capacity development, and medical-grade recovery metrics to ensure continuous biological evolution.',
      icon: Target
    },
    {
      label: 'OUR CULTURE',
      title: 'THE COMMITTED COLLECTIVE',
      desc: 'Iron Forge is not a place for casual recreation. It is a shared sanctuary populated by serious athletes, competitive powerlifters, and high-achieving leaders who respect quiet dedication and focus.',
      icon: Users
    },
    {
      label: 'OUR ARENA',
      title: 'CHROME AND CALIBRATION',
      desc: 'Our facilities feature officially calibrated tournament platforms, bespoke Eleiko bars, custom hammer strength systems, and specialized diagnostic assessment suites designed to optimize output.',
      icon: Landmark
    }
  ];

  return (
    <div className="pt-16">
      {/* Page Header banner */}
      <section className="py-24 bg-charcoal-900 border-b border-charcoal-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
            KNOW OUR LEGEND
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white uppercase">
            ABOUT THE <span className="text-gold">FORGE</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-gray-400 font-light max-w-xl mx-auto leading-relaxed">
            Discover the history, elite design specifications, science-backed recovery principles, and uncompromising athletic standard behind our physical strength clubs.
          </p>
        </div>
      </section>

      {/* Main Core About Content */}
      <About />

      {/* Extended Brand Highlights */}
      <section className="py-20 bg-charcoal-900 border-t border-b border-charcoal-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-8 rounded-lg bg-charcoal-950 border border-charcoal-800 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <span className="font-mono text-[9px] text-gold font-bold tracking-widest uppercase">
                      {item.label}
                    </span>
                    <h3 className="font-display text-base font-bold text-white tracking-wider flex items-center gap-2">
                      <Icon className="w-4 h-4 text-gold" />
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-6 font-mono text-[8px] text-gray-500 tracking-widest uppercase">
                    STANDARD DIRECTIVE &bull; IF-902
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founder Pitch Callout */}
      <section className="py-20 bg-charcoal-950 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 relative z-10 space-y-6">
          <Flame className="w-8 h-8 text-gold mx-auto animate-pulse" />
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-wide">
            &ldquo;WE DO NOT COMPROMISE ON EQUIPMENT, METHODOLOGY, OR RECOVERY. COGNITIVE AND PHYSICAL STRENGTH ARE ACQUIRED SIMULTANEOUSLY.&rdquo;
          </h3>
          <div className="w-12 h-0.5 bg-gold mx-auto" />
          <div>
            <span className="font-mono text-xs text-gold font-bold tracking-widest uppercase block">
              VIKRAMADITYA RAO
            </span>
            <span className="font-sans text-[10px] text-gray-500 font-light tracking-wider block mt-1">
              FOUNDER &bull; IRON FORGE PERFORMANCE CLUBS
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
