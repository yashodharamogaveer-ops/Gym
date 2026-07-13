import Contact from '../components/Contact';

interface ContactPageProps {
  prepopulatedInterest: string;
  onClearPrepopulate: () => void;
}

export default function ContactPage({ prepopulatedInterest, onClearPrepopulate }: ContactPageProps) {
  return (
    <div className="pt-16">
      {/* Page Header banner */}
      <section className="py-24 bg-charcoal-900 border-b border-charcoal-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
            CONNECT TO THE CONCIERGE
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white uppercase">
            CONTACT <span className="text-gold">US</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-gray-400 font-light max-w-xl mx-auto leading-relaxed">
            Our guest relations directors are available to answer membership queries, configure custom company contracts, or schedule private physical tours.
          </p>
        </div>
      </section>

      {/* Main Core Contact Form and Information */}
      <Contact 
        prepopulatedInterest={prepopulatedInterest} 
        onClearPrepopulate={onClearPrepopulate} 
      />
    </div>
  );
}
