import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROGRAMS, Program } from '../types';
import { Clock, Gauge, CheckSquare, Sparkles } from 'lucide-react';

interface ProgramsProps {
  onBookProgram: (programName: string) => void;
}

export default function Programs({ onBookProgram }: ProgramsProps) {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  const getIntensityBadgeColor = (intensity: string) => {
    switch (intensity) {
      case 'Maximum':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'Elite':
        return 'bg-gold/10 text-gold border-gold/20';
      default:
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    }
  };

  return (
    <section id="programs" className="py-24 bg-charcoal-900 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold-dark/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16 md:mb-20">
          <span className="font-mono text-xs font-bold tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
            ELITE DISCIPLINES
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white mt-4 mb-6">
            CHOOSE YOUR <span className="text-gold-gradient">FORGE PROTOCOL</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-dark via-gold to-gold-light mx-auto" />
          <p className="max-w-xl mx-auto font-sans text-xs sm:text-sm text-gray-400 font-light mt-6">
            Each protocol has been scientifically programmed around neurological adaptions, hypertrophy indexes, and metabolic conditioning.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {PROGRAMS.map((program, idx) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col h-full bg-charcoal-950 rounded-xl overflow-hidden border border-charcoal-800 hover:border-gold/30 hover:shadow-2xl hover:shadow-black/60 transition-all duration-300"
            >
              {/* Image Frame */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={program.imageUrl}
                  alt={program.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded bg-black/75 border border-gold/20 font-mono text-[9px] text-gold tracking-widest uppercase">
                  {program.category}
                </span>
              </div>

              {/* Card Details */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-display text-lg font-bold text-white tracking-wide group-hover:text-gold transition-colors duration-300 mb-2">
                  {program.title}
                </h3>
                <p className="font-sans text-xs text-gray-400 font-light leading-relaxed mb-6 flex-grow">
                  {program.description}
                </p>

                {/* Badges/Parameters */}
                <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-charcoal-800/80 mb-6 font-mono text-[10px]">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Clock className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 justify-end">
                    <Gauge className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span className={`px-2 py-0.5 border rounded ${getIntensityBadgeColor(program.intensity)}`}>
                      {program.intensity}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <button
                    id={`prog-info-btn-${program.id}`}
                    onClick={() => setSelectedProgram(program)}
                    className="flex-1 py-2.5 rounded bg-charcoal-900 border border-charcoal-700 hover:border-gold text-white font-display text-[10px] font-bold tracking-widest transition-all duration-300"
                  >
                    FULL DETAILS
                  </button>
                  <button
                    id={`prog-book-btn-${program.id}`}
                    onClick={() => onBookProgram(program.title)}
                    className="px-4 py-2.5 rounded bg-gold hover:bg-gold-light text-black font-display text-[10px] font-bold tracking-widest transition-all duration-300"
                  >
                    ENROLL
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Lightbox / Detailed Modal */}
        <AnimatePresence>
          {selectedProgram && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProgram(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-2xl bg-charcoal-950 border border-gold/30 rounded-xl shadow-2xl shadow-black/90 overflow-hidden z-10"
              >
                {/* Header Banner */}
                <div className="relative h-48 sm:h-64">
                  <img
                    src={selectedProgram.imageUrl}
                    alt={selectedProgram.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 to-black/35" />
                  
                  {/* Close button */}
                  <button
                    id="modal-close-btn"
                    onClick={() => setSelectedProgram(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-black/60 border border-gold/20 text-white hover:text-gold transition-colors"
                  >
                    &times;
                  </button>

                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="px-2 py-0.5 rounded bg-gold text-black font-mono text-[9px] font-black tracking-widest uppercase">
                      {selectedProgram.category}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-black text-white tracking-wide mt-2">
                      {selectedProgram.title}
                    </h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-8 space-y-6">
                  <div>
                    <h4 className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase mb-2">
                      PROGRAM SYLLABUS
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                      {selectedProgram.longDescription}
                    </p>
                  </div>

                  {/* Core Benefits */}
                  <div>
                    <h4 className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-gold animate-spin-slow" />
                      PHYSIOLOGICAL OUTCOMES
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProgram.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-gray-400">
                          <CheckSquare className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Specifications Footer Row */}
                  <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-charcoal-800/85 gap-4">
                    <div className="flex items-center gap-6 font-mono text-xs">
                      <div className="flex items-center gap-1.5 text-gray-400">
                        <Clock className="w-4 h-4 text-gold" />
                        <span>Duration: {selectedProgram.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-400">
                        <Gauge className="w-4 h-4 text-gold" />
                        <span>Load: {selectedProgram.intensity}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 w-full sm:w-auto">
                      <button
                        id="modal-cancel-btn"
                        onClick={() => setSelectedProgram(null)}
                        className="flex-1 sm:flex-none px-6 py-2.5 rounded bg-charcoal-900 hover:bg-charcoal-800 text-white font-display text-[10px] font-bold tracking-widest transition-colors duration-300"
                      >
                        CLOSE
                      </button>
                      <button
                        id="modal-book-btn"
                        onClick={() => {
                          onBookProgram(selectedProgram.title);
                          setSelectedProgram(null);
                        }}
                        className="flex-1 sm:flex-none px-6 py-2.5 rounded bg-gold hover:bg-gold-light text-black font-display text-[10px] font-bold tracking-widest transition-colors duration-300"
                      >
                        RESERVE SPOT
                      </button>
                    </div>
                  </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
