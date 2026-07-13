import Programs from '../components/Programs';

interface ProgramsPageProps {
  onBookProgram: (programName: string) => void;
}

export default function ProgramsPage({ onBookProgram }: ProgramsPageProps) {
  return (
    <div className="pt-16">
      {/* Page Header banner */}
      <section className="py-24 bg-charcoal-900 border-b border-charcoal-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
            ELITE PHYSICAL PROTOCOLS
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white uppercase">
            TRAINING <span className="text-gold">PROTOCOLS</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-gray-400 font-light max-w-xl mx-auto leading-relaxed">
            Examine our scientifically engineered strength pipelines, personalized coaching modules, and specialized athletic hypertrophy blueprints.
          </p>
        </div>
      </section>

      {/* Main Core Programs */}
      <Programs onBookProgram={onBookProgram} />
    </div>
  );
}
