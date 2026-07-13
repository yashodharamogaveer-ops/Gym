import Pricing from '../components/Pricing';
import BMICalculator from '../components/BMICalculator';

interface PricingPageProps {
  onSelectPlan: (planName: string) => void;
}

export default function PricingPage({ onSelectPlan }: PricingPageProps) {
  return (
    <div className="pt-16">
      {/* Page Header banner */}
      <section className="py-24 bg-charcoal-900 border-b border-charcoal-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
            TRANSPARENT VALUE
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white uppercase">
            MEMBERSHIP <span className="text-gold">PLANS</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-gray-400 font-light max-w-xl mx-auto leading-relaxed">
            Choose a level of luxury and elite training access tailored precisely to your physical development, recovery requirements, and concierge expectations.
          </p>
        </div>
      </section>

      {/* Main Core Pricing Plans */}
      <Pricing onSelectPlan={onSelectPlan} />

      {/* Interactive Biometrics Terminal / Calculator */}
      <BMICalculator />
    </div>
  );
}
