import { motion } from 'motion/react';
import { PRICING_PLANS, PricingPlan } from '../types';
import { Check, Flame, Shield, Award, Sparkles } from 'lucide-react';

interface PricingProps {
  onSelectPlan: (planName: string) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  const getPlanIcon = (id: string) => {
    switch (id) {
      case 'forge-gold':
        return <Flame className="w-6 h-6 text-gold" />;
      case 'forge-elite':
        return <Award className="w-6 h-6 text-gold" />;
      default:
        return <Shield className="w-6 h-6 text-gold" />;
    }
  };

  return (
    <section id="pricing" className="py-24 bg-charcoal-900 relative overflow-hidden">
      {/* Visual Accent */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold-dark/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-20">
          <span className="font-mono text-xs font-bold tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
            CLUB MEMBERSHIPS
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white mt-4 mb-6">
            INVEST IN YOUR <span className="text-gold-gradient">PHYSICAL ASSET</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-dark via-gold to-gold-light mx-auto" />
          <p className="max-w-xl mx-auto font-sans text-xs sm:text-sm text-gray-400 font-light mt-6">
            No long term locking. No hidden fees. Transparent luxury pricing with comprehensive concierge privileges.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`flex flex-col relative rounded-xl p-8 bg-charcoal-950 transition-all duration-500 border ${
                plan.popular
                  ? 'border-gold shadow-2xl shadow-gold/10 scale-100 lg:scale-[1.03] z-10'
                  : 'border-charcoal-800 hover:border-gold/30'
              }`}
            >
              {/* Popularity Badge Overlay */}
              {plan.popular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 px-4 py-1 rounded-full bg-gold-gradient text-black font-mono text-[9px] font-black tracking-widest flex items-center gap-1 shadow-lg shadow-gold/20">
                  <Sparkles className="w-3 h-3 text-black shrink-0 animate-spin-slow" />
                  {plan.badge}
                </div>
              )}

              {/* Card Header */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase">
                    {plan.tag}
                  </span>
                  <div className="p-2.5 rounded-lg bg-charcoal-900 border border-charcoal-800">
                    {getPlanIcon(plan.id)}
                  </div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-black text-white tracking-wide">
                  {plan.name}
                </h3>
                <p className="font-sans text-xs text-gray-400 font-light mt-2 h-[36px] overflow-hidden">
                  {plan.description}
                </p>
              </div>

              {/* Price Banner */}
              <div className="flex items-baseline gap-1.5 pb-6 mb-8 border-b border-charcoal-800">
                <span className="font-display text-4xl sm:text-5xl font-black text-white leading-none">
                  {plan.price}
                </span>
                <span className="font-sans text-xs text-gray-400 font-light">
                  / {plan.period}
                </span>
              </div>

              {/* Feature Listing */}
              <div className="flex-grow mb-10 space-y-4">
                <p className="font-mono text-[9px] text-gold font-bold tracking-widest uppercase mb-4">
                  PRIVILEGES INCLUDED:
                </p>
                <ul className="space-y-3.5">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="p-0.5 rounded-full bg-gold/10 border border-gold/30 text-gold shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="font-sans text-xs sm:text-sm text-gray-300 font-light leading-snug">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Booking Button */}
              <button
                id={`plan-select-btn-${plan.id}`}
                onClick={() => onSelectPlan(plan.name)}
                className={`w-full py-4 rounded-md font-display text-xs font-bold tracking-widest transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gold hover:bg-gold-light text-black shadow-lg shadow-gold/10'
                    : 'bg-charcoal-900 hover:bg-charcoal-850 border border-charcoal-700 hover:border-gold text-white'
                }`}
              >
                SELECT PROTOCOL
              </button>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
