import { useState } from 'react';
import { motion } from 'motion/react';
import { TRAINERS, Trainer } from '../types';
import { Award, Briefcase, Sparkles, Instagram, Twitter, Linkedin, CheckCircle2 } from 'lucide-react';

export default function Trainers() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="trainers" className="py-24 bg-charcoal-950 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="font-mono text-xs font-bold tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
            MASTER COACHES
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white mt-4 mb-6">
            ELITE <span className="text-gold-gradient">PHYSICAL MENTORS</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-dark via-gold to-gold-light mx-auto" />
          <p className="max-w-xl mx-auto font-sans text-xs sm:text-sm text-gray-400 font-light mt-6">
            Our master instructors hold advanced medical, kinesiology, or athletic competition credentials. No amateurs. No shortcuts.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRAINERS.map((trainer, idx) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onMouseEnter={() => setHoveredId(trainer.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative bg-charcoal-900 rounded-xl overflow-hidden border border-charcoal-800 hover:border-gold/40 hover:shadow-2xl hover:shadow-black/70 transition-all duration-300"
            >
              {/* Image Container with Hover reveal */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={trainer.imageUrl}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-95 group-hover:brightness-90"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Gradient Vignet */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/20 to-transparent" />

                {/* Experience Tag */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded bg-black/85 border border-gold/20 flex items-center gap-1">
                  <Briefcase className="w-3 h-3 text-gold" />
                  <span className="font-mono text-[9px] text-white font-bold tracking-widest">{trainer.experience} EXP</span>
                </div>

                {/* Trainer Meta overlays on absolute bottom */}
                <div className="absolute bottom-6 left-6 right-6 transition-all duration-500 group-hover:translate-y-[-10px]">
                  <p className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase mb-1">
                    {trainer.role}
                  </p>
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-white tracking-wide">
                    {trainer.name}
                  </h3>
                </div>
              </div>

              {/* Expandable details or list on card body */}
              <div className="p-6 space-y-4 border-t border-charcoal-800/80 bg-charcoal-950">
                <p className="font-sans text-xs text-gray-400 font-light leading-relaxed min-h-[48px]">
                  {trainer.bio}
                </p>

                {/* Specialties */}
                <div className="space-y-1.5">
                  <span className="font-mono text-[9px] text-gold font-bold tracking-widest block uppercase">
                    SPECIALIZATION
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {trainer.specialties.map((spec, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-charcoal-900 border border-charcoal-800 font-sans text-[10px] text-gray-300 font-light"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certifications Accents */}
                <div className="space-y-1.5 pt-2 border-t border-charcoal-900">
                  <span className="font-mono text-[9px] text-gold font-bold tracking-widest block uppercase flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    CERTIFICATIONS
                  </span>
                  <div className="space-y-1">
                    {trainer.certifications.map((cert, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-gray-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold/60 shrink-0" />
                        <span className="font-sans text-[10px] font-light truncate">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Social Connects */}
                <div className="flex items-center justify-between pt-4 border-t border-charcoal-900 text-gray-400">
                  <span className="font-mono text-[9px] font-bold tracking-widest uppercase">CONCIERGE CONNECT</span>
                  <div className="flex items-center gap-2.5">
                    {trainer.socials.instagram && (
                      <a
                        href={trainer.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 hover:text-gold transition-colors"
                        aria-label="Instagram"
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                    )}
                    {trainer.socials.twitter && (
                      <a
                        href={trainer.socials.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 hover:text-gold transition-colors"
                        aria-label="Twitter"
                      >
                        <Twitter className="w-4 h-4" />
                      </a>
                    )}
                    {trainer.socials.linkedin && (
                      <a
                        href={trainer.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 hover:text-gold transition-colors"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
