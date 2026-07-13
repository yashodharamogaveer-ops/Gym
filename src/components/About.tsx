import { motion } from 'motion/react';
import { Award, Zap, HeartPulse, Shield } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: 'HEAVY MECHANICAL OVERLOAD',
      description: 'Our coaching methodology emphasizes science-backed progressive overload, leveraging top-tier competition barbells, calibrated steel plates, and customized biomechanical data logging.',
      icon: Zap,
    },
    {
      title: 'NEUROMUSCULAR RECOVERY',
      description: 'Our sports medicine recovery wing includes cold plunges, infrared sauna suites, and compression systems designed to restore autonomic balance and accelerate cellular repair.',
      icon: HeartPulse,
    },
    {
      title: 'UNCOMPROMISING SERVICES',
      description: 'Chilled eucalyptus towels, bespoke pre-workout hydration bars, private executive lockers, and complete full-day concierge care are standard across our premier locations.',
      icon: Shield,
    },
    {
      title: 'ELITE ATHLETIC PEDIGREE',
      description: 'Every trainer at Iron Forge holds advanced degrees in exercise science and national or Olympic coaching credentials. You receive direct, verified physical mentorship.',
      icon: Award,
    },
  ];

  return (
    <section id="about" className="py-24 bg-charcoal-950 relative overflow-hidden">
      {/* Visual Accent */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-20">
          <span className="font-mono text-xs font-bold tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
            THE IRON FORGE STORY
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white mt-4 mb-6">
            ESTABLISHED FOR <span className="text-gold-gradient">SUPREME PHYSICISTS</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-dark via-gold to-gold-light mx-auto" />
        </div>

        {/* 2-Column Split Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
              COMBINING RAW ATHLETIC INTENSITY WITH LUXURY HOSPITALITY.
            </h3>
            
            <p className="font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed">
              Founded in 2026, Iron Forge Fitness emerged as a response to cookie-cutter commercial health clubs. We recognized that true physical transformation requires two elements: uncompromising, elite training equipment and world-class, scientific recovery systems.
            </p>

            <p className="font-sans text-sm sm:text-base text-gray-400 font-light leading-relaxed">
              We designed an arena where powerlifters, elite combat fighters, and executive athletes can coexist. Our members do not just lift weights; they undergo highly customized neurological, cardiovascular, and muscular development.
            </p>

            <div className="p-6 rounded-lg glass-panel border border-gold/20 bg-charcoal-900/30 flex items-start gap-4">
              <span className="font-mono text-4xl font-extrabold text-gold leading-none">150+</span>
              <div>
                <h4 className="font-display text-sm font-bold text-white tracking-widest uppercase mb-1">
                  PREMIUM LUXURY CREDENTIALS
                </h4>
                <p className="font-sans text-xs text-gray-400 font-light">
                  Active Olympic lifting platforms, premium custom eleiko bars, and diagnostic force plates.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="relative h-[350px] sm:h-[450px] rounded-xl overflow-hidden group border border-gold/30 shadow-2xl shadow-black/80"
          >
            <img
              src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1200"
              alt="Iron Forge Interior Platform"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Visual Frame Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent opacity-85" />
            <div className="absolute bottom-6 left-6 right-6 p-6 rounded-lg glass-panel-heavy">
              <div className="font-mono text-xs text-gold font-bold tracking-widest mb-1">
                OUR SANCTUARY
              </div>
              <div className="font-display text-base font-bold text-white tracking-wide">
                BEYOND MODERN TRAINING LIMITATIONS
              </div>
            </div>
          </motion.div>
        </div>

        {/* Brand Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-lg bg-charcoal-900 border border-charcoal-800 hover:border-gold/30 hover:bg-charcoal-900/80 transition-all duration-300 group"
              >
                <div className="p-3 w-12 h-12 rounded-lg bg-charcoal-800 border border-charcoal-700 text-gold mb-6 group-hover:bg-gold group-hover:text-black transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-sm font-bold text-white tracking-widest mb-3 leading-tight">
                  {val.title}
                </h3>
                <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
                  {val.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
