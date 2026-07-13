import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TRANSFORMATIONS, GALLERY_ITEMS, GalleryItem } from '../types';
import { Quote, ToggleLeft, ToggleRight, Sparkles, Eye, ArrowLeft, ArrowRight } from 'lucide-react';

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<'transformations' | 'facility'>('transformations');
  const [facilityFilter, setFacilityFilter] = useState<'All' | 'Strength' | 'Cardio' | 'Recovery'>('All');
  
  // Transformation before/after view states
  const [showAfterStates, setShowAfterStates] = useState<{ [key: string]: boolean }>({
    trans1: true,
    trans2: true,
    trans3: true,
  });

  // Testimonials Carousel State
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const toggleBeforeAfter = (id: string) => {
    setShowAfterStates(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredGallery = facilityFilter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === facilityFilter);

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TRANSFORMATIONS.length);
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TRANSFORMATIONS.length) % TRANSFORMATIONS.length);
  };

  return (
    <section id="gallery" className="py-24 bg-charcoal-950 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-12 md:mb-16">
          <span className="font-mono text-xs font-bold tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
            PROOFS OF POWER
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white mt-4 mb-6">
            THE <span className="text-gold-gradient">FORGE EVIDENCE</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-dark via-gold to-gold-light mx-auto" />
        </div>

        {/* Dynamic Selector Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-lg bg-charcoal-900 border border-charcoal-800">
            <button
              id="gallery-tab-trans"
              onClick={() => setActiveTab('transformations')}
              className={`px-6 py-2.5 rounded-md font-display text-xs font-bold tracking-widest transition-all duration-300 ${
                activeTab === 'transformations'
                  ? 'bg-gold text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              TRANSFORMATIONS
            </button>
            <button
              id="gallery-tab-facility"
              onClick={() => setActiveTab('facility')}
              className={`px-6 py-2.5 rounded-md font-display text-xs font-bold tracking-widest transition-all duration-300 ${
                activeTab === 'facility'
                  ? 'bg-gold text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              PREMIUM FACILITY
            </button>
          </div>
        </div>

        {/* Tab 1: TRANSFORMATIONS SHIELD */}
        {activeTab === 'transformations' && (
          <div className="space-y-16">
            
            {/* Interactive Before/After Toggles Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {TRANSFORMATIONS.map((trans) => {
                const isAfter = showAfterStates[trans.id];
                return (
                  <div
                    key={trans.id}
                    className="flex flex-col bg-charcoal-900 rounded-xl overflow-hidden border border-charcoal-800 hover:border-gold/30 transition-all duration-300 shadow-xl"
                  >
                    {/* Before After Image Swap Frame */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-black select-none">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={isAfter ? 'after' : 'before'}
                          src={isAfter ? trans.afterImage : trans.beforeImage}
                          alt={`${trans.name} ${isAfter ? 'After' : 'Before'}`}
                          initial={{ opacity: 0.1, filter: 'blur(4px)' }}
                          animate={{ opacity: 1, filter: 'blur(0px)' }}
                          exit={{ opacity: 0.1 }}
                          transition={{ duration: 0.3 }}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </AnimatePresence>
                      
                      {/* Interactive Swap Toggle */}
                      <button
                        id={`trans-toggle-${trans.id}`}
                        onClick={() => toggleBeforeAfter(trans.id)}
                        className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/85 hover:bg-gold border border-gold/40 hover:border-gold text-white hover:text-black font-mono text-[9px] font-bold tracking-widest flex items-center gap-1.5 transition-all duration-300 shadow-lg"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        VIEW {isAfter ? 'BEFORE' : 'AFTER'}
                      </button>

                      {/* State Badge Overlay */}
                      <div className="absolute top-4 left-4 px-3 py-1 rounded bg-black/80 border border-gold/10 font-mono text-[10px] font-black tracking-widest text-gold-light uppercase shadow-md">
                        {isAfter ? 'PROTOCOL OUTCOME (AFTER)' : 'INITIAL STATS (BEFORE)'}
                      </div>
                    </div>

                    {/* Transform Data */}
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="font-display text-base font-bold text-white tracking-wide">
                        {trans.name}
                      </h3>
                      <p className="font-mono text-[11px] text-gold font-bold tracking-widest mt-1">
                        TIMELINE: {trans.duration}
                      </p>

                      <p className="font-sans text-xs text-gray-400 font-light leading-relaxed my-4 italic flex-grow">
                        &ldquo;{trans.quote}&rdquo;
                      </p>

                      {/* Micro Biometrics Row */}
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-charcoal-800 text-center">
                        <div className="bg-charcoal-950 p-2.5 rounded border border-charcoal-800">
                          <span className="block font-mono text-[9px] text-gray-400 tracking-wider">BEFORE WEIGHT</span>
                          <span className="font-mono text-sm font-bold text-red-400">{trans.beforeWeight}</span>
                        </div>
                        <div className="bg-charcoal-950 p-2.5 rounded border border-charcoal-800">
                          <span className="block font-mono text-[9px] text-gray-400 tracking-wider">AFTER WEIGHT</span>
                          <span className="font-mono text-sm font-bold text-emerald-400">{trans.afterWeight}</span>
                        </div>
                      </div>

                      {/* Achievement Banner */}
                      <div className="mt-4 p-3 rounded bg-gold/10 border border-gold/20 text-center font-display text-[10px] font-bold text-gold tracking-wide uppercase">
                        {trans.achievement}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Testimonials Slider Component */}
            <div className="relative max-w-4xl mx-auto rounded-xl bg-charcoal-900 border border-charcoal-800/80 p-8 sm:p-12 shadow-2xl overflow-hidden mt-16">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
              <Quote className="absolute right-8 top-8 w-24 h-24 text-charcoal-800/40 pointer-events-none" />

              <div className="relative z-10 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-6 text-gold">
                  <span className="font-mono text-[10px] font-bold tracking-widest">EXECUTIVE MEMBER FEEDBACK</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTestimonial}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <p className="font-sans text-sm sm:text-base md:text-lg text-gray-200 font-light leading-relaxed">
                      &ldquo;{TRANSFORMATIONS[activeTestimonial].quote}&rdquo;
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-charcoal-800">
                      <div>
                        <h4 className="font-display text-sm font-bold text-white tracking-widest uppercase">
                          {TRANSFORMATIONS[activeTestimonial].name}
                        </h4>
                        <p className="font-sans text-xs text-gold font-light">
                          Verified Elite Member &bull; {TRANSFORMATIONS[activeTestimonial].duration} transformation
                        </p>
                      </div>

                      {/* Arrows */}
                      <div className="flex items-center gap-2">
                        <button
                          id="testimonial-prev-btn"
                          onClick={handlePrevTestimonial}
                          className="p-2 rounded bg-charcoal-950 hover:bg-charcoal-800 border border-charcoal-800 text-white hover:text-gold transition-all"
                          aria-label="Previous Testimonial"
                        >
                          <ArrowLeft className="w-4 h-4" />
                        </button>
                        <button
                          id="testimonial-next-btn"
                          onClick={handleNextTestimonial}
                          className="p-2 rounded bg-charcoal-950 hover:bg-charcoal-800 border border-charcoal-800 text-white hover:text-gold transition-all"
                          aria-label="Next Testimonial"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: FACILITY GRID */}
        {activeTab === 'facility' && (
          <div className="space-y-8">
            
            {/* Filter buttons */}
            <div className="flex flex-wrap justify-center gap-2">
              {(['All', 'Strength', 'Cardio', 'Recovery'] as const).map((filter) => (
                <button
                  key={filter}
                  id={`gallery-filter-${filter.toLowerCase()}`}
                  onClick={() => setFacilityFilter(filter)}
                  className={`px-4 py-1.5 rounded font-mono text-[10px] font-bold tracking-widest uppercase border transition-all duration-300 ${
                    facilityFilter === filter
                      ? 'bg-gold/10 border-gold text-gold shadow-md'
                      : 'bg-transparent border-charcoal-800 text-gray-400 hover:text-white hover:border-charcoal-700'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Modular Bento Photo Wall */}
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredGallery.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="group relative h-72 rounded-xl overflow-hidden border border-charcoal-800 bg-charcoal-900 shadow-lg"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Overlay description details on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <span className="font-mono text-[9px] text-gold font-bold tracking-widest uppercase mb-1">
                        {item.category}
                      </span>
                      <h4 className="font-display text-sm font-bold text-white tracking-wide">
                        {item.title}
                      </h4>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        )}

      </div>
    </section>
  );
}
