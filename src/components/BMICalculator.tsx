import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Activity, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

export default function BMICalculator() {
  const [weight, setWeight] = useState<number>(72);
  const [height, setHeight] = useState<number>(175);
  const [age, setAge] = useState<number>(28);
  const [gender, setGender] = useState<'Male' | 'Female'>('Male');
  const [bmi, setBmi] = useState<number>(0);
  const [bmiStatus, setBmiStatus] = useState<string>('Normal');
  const [recommendation, setRecommendation] = useState<string>('');

  useEffect(() => {
    // Calculate BMI
    const heightInMeters = height / 100;
    const computedBmi = weight / (heightInMeters * heightInMeters);
    const roundedBmi = Math.round(computedBmi * 10) / 10;
    setBmi(roundedBmi);

    // Get health status and specialized advice
    if (computedBmi < 18.5) {
      setBmiStatus('Underweight');
      setRecommendation('Target progressive hypertrophy in our STRENGTH FORGING course. Increase caloric intake by 500 kcal/day with premium protein focus.');
    } else if (computedBmi >= 18.5 && computedBmi < 25) {
      setBmiStatus('Healthy');
      setRecommendation('Exceptional structural balance! Boost your power metrics with OLYMPIC POWERLIFTING or elite cardiovascular conditioning in FORGE COMBAT.');
    } else if (computedBmi >= 25 && computedBmi < 30) {
      setBmiStatus('Overweight');
      setRecommendation('Incinerate fat and build dense kinetic response in our ELITE ATHLETICISM and HIGH-INTENSITY REFORMER PILATES sequences.');
    } else {
      setBmiStatus('Obese');
      setRecommendation('Safe progressive load reduction is recommended. Prioritize posture conditioning in KINETIC RECOVERY & YOGA alongside calorie deficit planning.');
    }
  }, [weight, height]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Healthy':
        return 'text-gold';
      case 'Underweight':
        return 'text-blue-400';
      case 'Overweight':
        return 'text-orange-400';
      default:
        return 'text-red-500';
    }
  };

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case 'Healthy':
        return 'bg-gold/10 border-gold/30';
      case 'Underweight':
        return 'bg-blue-500/10 border-blue-500/20';
      case 'Overweight':
        return 'bg-orange-500/10 border-orange-500/20';
      default:
        return 'bg-red-500/10 border-red-500/20';
    }
  };

  return (
    <section id="bmi-calculator" className="py-24 bg-charcoal-900 relative overflow-hidden">
      {/* Decorative Flare */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-20">
          <span className="font-mono text-xs font-bold tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
            BIOMETRICS TERMINAL
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white mt-4 mb-6">
            DIAGNOSE YOUR <span className="text-gold-gradient">PHYSICAL INDEX</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-dark via-gold to-gold-light mx-auto" />
          <p className="max-w-xl mx-auto font-sans text-xs sm:text-sm text-gray-400 font-light mt-6">
            Input your immediate body parameters to calculate your biological Body Mass Index (BMI) and receive instant coaching recommendations.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto bg-charcoal-950 p-6 sm:p-10 rounded-xl border border-charcoal-800 shadow-2xl shadow-black/85">
          
          {/* Input Panel */}
          <div className="space-y-6">
            <h3 className="font-display text-lg font-bold text-white tracking-wide flex items-center gap-2">
              <Activity className="w-5 h-5 text-gold animate-pulse" />
              BIOMETRIC CONSTANTS
            </h3>
            
            {/* Gender Switcher */}
            <div className="grid grid-cols-2 gap-4">
              <button
                id="bmi-gender-male"
                onClick={() => setGender('Male')}
                className={`py-3.5 rounded font-display text-[10px] font-bold tracking-widest uppercase border transition-all ${
                  gender === 'Male'
                    ? 'bg-gold border-gold text-black font-black'
                    : 'bg-charcoal-900 border-charcoal-800 text-gray-400 hover:text-white'
                }`}
              >
                MALE CONSTANT
              </button>
              <button
                id="bmi-gender-female"
                onClick={() => setGender('Female')}
                className={`py-3.5 rounded font-display text-[10px] font-bold tracking-widest uppercase border transition-all ${
                  gender === 'Female'
                    ? 'bg-gold border-gold text-black font-black'
                    : 'bg-charcoal-900 border-charcoal-800 text-gray-400 hover:text-white'
                }`}
              >
                FEMALE CONSTANT
              </button>
            </div>

            {/* Height Slider */}
            <div className="space-y-3 bg-charcoal-900 p-4 rounded border border-charcoal-850">
              <div className="flex justify-between items-baseline">
                <label className="font-mono text-[10px] text-gray-400 tracking-wider">HEIGHT VECTOR</label>
                <span className="font-mono text-sm font-bold text-white">{height} <span className="text-gold text-xs font-light">CM</span></span>
              </div>
              <input
                id="bmi-height-slider"
                type="range"
                min="120"
                max="220"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full h-1.5 bg-charcoal-800 rounded-lg appearance-none cursor-pointer accent-gold"
              />
              <div className="flex justify-between font-mono text-[9px] text-gray-500">
                <span>120 CM</span>
                <span>170 CM</span>
                <span>220 CM</span>
              </div>
            </div>

            {/* Weight Slider */}
            <div className="space-y-3 bg-charcoal-900 p-4 rounded border border-charcoal-850">
              <div className="flex justify-between items-baseline">
                <label className="font-mono text-[10px] text-gray-400 tracking-wider">MASS LOAD</label>
                <span className="font-mono text-sm font-bold text-white">{weight} <span className="text-gold text-xs font-light">KG</span></span>
              </div>
              <input
                id="bmi-weight-slider"
                type="range"
                min="40"
                max="150"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full h-1.5 bg-charcoal-800 rounded-lg appearance-none cursor-pointer accent-gold"
              />
              <div className="flex justify-between font-mono text-[9px] text-gray-500">
                <span>40 KG</span>
                <span>95 KG</span>
                <span>150 KG</span>
              </div>
            </div>

            {/* Age Inputs */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-charcoal-900 p-4 rounded border border-charcoal-850 flex flex-col justify-center">
                <label className="font-mono text-[9px] text-gray-400 tracking-wider block mb-1">AGE VECTOR</label>
                <input
                  id="bmi-age-input"
                  type="number"
                  min="16"
                  max="90"
                  value={age}
                  onChange={(e) => setAge(Math.max(16, Math.min(90, Number(e.target.value))))}
                  className="bg-transparent border-b border-charcoal-700 text-white font-mono font-bold text-sm focus:outline-none focus:border-gold py-1"
                />
              </div>
              <div className="bg-charcoal-900 px-4 rounded border border-charcoal-850 flex items-center justify-between text-gray-400 text-xs">
                <span>Metric Mode</span>
                <span className="px-2.5 py-1 rounded bg-black border border-gold/10 font-mono text-[9px] text-gold font-bold">KG / CM</span>
              </div>
            </div>
          </div>

          {/* Output Panel */}
          <div className="p-6 sm:p-8 rounded-xl bg-charcoal-900 border border-charcoal-800 flex flex-col justify-between h-full space-y-6">
            
            {/* BMI Display Circle */}
            <div className="text-center py-4">
              <span className="font-mono text-[10px] text-gray-400 tracking-widest uppercase block mb-1">YOUR COMPUTED INDEX</span>
              
              <div className="inline-flex items-center justify-center relative w-36 h-36 rounded-full border-4 border-charcoal-800/80 my-2">
                {/* Glowing Aura */}
                <div className="absolute inset-0 bg-gold/5 rounded-full blur-sm" />
                <div className="flex flex-col">
                  <span className="font-display text-4xl font-black text-white leading-none tracking-tight">
                    {bmi}
                  </span>
                  <span className="font-mono text-[9px] text-gold font-bold tracking-widest uppercase mt-1">
                    BMI INDEX
                  </span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="mt-4">
                <span className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border font-mono text-xs font-bold ${getStatusBgColor(bmiStatus)} ${getStatusColor(bmiStatus)}`}>
                  <span className={`w-1.5 h-1.5 rounded-full bg-current`} />
                  {bmiStatus.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Coach's Advice Output Box */}
            <div className="p-4 rounded bg-charcoal-950 border border-charcoal-800 flex items-start gap-3">
              <div className="p-2 rounded bg-charcoal-900 border border-gold/10 text-gold shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4 text-gold animate-pulse" />
              </div>
              <div>
                <h4 className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase mb-1">
                  FORGE COACHING RECOMMENDATION
                </h4>
                <p className="font-sans text-xs text-gray-300 font-light leading-relaxed">
                  {recommendation}
                </p>
              </div>
            </div>

            {/* Warning disclosure */}
            <p className="font-sans text-[10px] text-gray-500 font-light leading-snug flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              Disclaimer: BMI is a general baseline metric and does not distinguish muscle mass from body fat distribution index.
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}
