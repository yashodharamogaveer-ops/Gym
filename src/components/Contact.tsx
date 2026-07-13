import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Smartphone } from 'lucide-react';

interface ContactProps {
  prepopulatedInterest: string;
  onClearPrepopulate: () => void;
}

export default function Contact({ prepopulatedInterest, onClearPrepopulate }: ContactProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync prepopulated state when it changes
  useEffect(() => {
    if (prepopulatedInterest) {
      setInterest(prepopulatedInterest);
      setMessage(`Hi Iron Forge! I want to initiate enrollment or enquire details about the ${prepopulatedInterest} protocol.`);
    }
  }, [prepopulatedInterest]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) return;

    setIsSubmitting(true);

    // Simulate luxury API database write
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Clear inputs
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
      onClearPrepopulate();
    }, 1500);
  };

  const contactDetails = [
    {
      title: 'THE ARENA LOCATION',
      value: 'Iron Forge Arena, Plot 12, Senapati Bapat Marg, Lower Parel, Mumbai - 400013',
      icon: MapPin,
    },
    {
      title: 'HOTLINE TELEPHONE',
      value: '+91 22 4992 0000',
      icon: Phone,
    },
    {
      title: 'DIRECT CONCIERGE EMAIL',
      value: 'concierge@ironforgefitness.com',
      icon: Mail,
    },
    {
      title: 'OPERATIONAL TIMINGS',
      value: 'Mon - Sat: 5:00 AM - 11:00 PM | Sun: 8:00 AM - 8:00 PM',
      icon: Clock,
    },
  ];

  return (
    <section id="contact" className="py-24 bg-charcoal-950 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-20">
          <span className="font-mono text-xs font-bold tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
            SECURE ACCESS
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white mt-4 mb-6">
            INITIATE YOUR <span className="text-gold-gradient">FORGE ENLISTMENT</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-dark via-gold to-gold-light mx-auto" />
          <p className="max-w-xl mx-auto font-sans text-xs sm:text-sm text-gray-400 font-light mt-6">
            Leave your details below. An executive concierge will reach out within 2 hours to schedule your private escalation.
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Information & Map Column */}
          <div className="space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-widest uppercase">
                THE IRON FORGE CONCIERGE
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactDetails.map((detail, i) => {
                  const Icon = detail.icon;
                  return (
                    <div key={i} className="p-4 rounded-lg bg-charcoal-900 border border-charcoal-800 flex gap-3.5 items-start">
                      <div className="p-2.5 rounded-lg bg-charcoal-950 border border-gold/10 text-gold shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-mono text-[9px] text-gold font-bold tracking-widest uppercase mb-1">
                          {detail.title}
                        </h4>
                        <p className="font-sans text-xs text-gray-300 font-light leading-snug">
                          {detail.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Google Maps Embed Iframe with luxury dark mask styling */}
            <div className="relative w-full h-64 rounded-xl overflow-hidden border border-charcoal-800 shadow-2xl bg-charcoal-900">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.3394553258525!2d72.82583807577549!3d18.99484198223631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cef70d2b1f81%3A0xe5eb6c43c08bf607!2sLower%20Parel%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(100%) contrast(120%)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Iron Forge Location Map"
              />
              <div className="absolute top-4 left-4 px-2.5 py-1 rounded bg-black/80 border border-gold/20 font-mono text-[9px] text-gold font-bold tracking-widest uppercase">
                MAP LOCATION COORDINATES
              </div>
            </div>

            {/* Direct WhatsApp Call out */}
            <div className="p-4 rounded-lg bg-emerald-950/20 border border-emerald-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded bg-emerald-500/10 text-emerald-400 shrink-0">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display text-[10px] text-emerald-400 font-extrabold tracking-widest uppercase">
                    IMMEDIATE HOTLINE CONNECT
                  </h4>
                  <p className="font-sans text-xs text-gray-400 font-light">
                    Direct access to the luxury concierge desk via WhatsApp.
                  </p>
                </div>
              </div>
              <a
                href={`https://wa.me/919999999999?text=Hello%20Iron%20Forge%20Fitness!%20I%20am%20interested%20in%20initiating%20an%20elite%20membership%20or%20booking%20the%20${encodeURIComponent(interest)}%20protocol.`}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-whatsapp-btn"
                className="px-4 py-2 rounded bg-emerald-500 hover:bg-emerald-400 text-black font-display text-[10px] font-bold tracking-widest transition-colors uppercase text-center shrink-0"
              >
                WHATSAPP CHAT
              </a>
            </div>
          </div>

          {/* Form Column */}
          <div className="p-6 sm:p-8 rounded-xl bg-charcoal-900 border border-charcoal-800 shadow-2xl flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6 flex flex-col h-full"
                >
                  <h3 className="font-display text-lg font-bold text-white tracking-widest uppercase">
                    REGISTRATION SECURE FORM
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full name */}
                    <div className="space-y-1.5">
                      <label htmlFor="fullName" className="font-mono text-[9px] text-gray-400 tracking-wider block uppercase">FULL NAME</label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold rounded p-3 text-xs text-white focus:outline-none placeholder-gray-600"
                      />
                    </div>
                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="font-mono text-[9px] text-gray-400 tracking-wider block uppercase">PHONE VECTOR</label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 99999 99999"
                        className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold rounded p-3 text-xs text-white focus:outline-none placeholder-gray-600"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="font-mono text-[9px] text-gray-400 tracking-wider block uppercase">SECURE EMAIL ADDRESS</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold rounded p-3 text-xs text-white focus:outline-none placeholder-gray-600"
                    />
                  </div>

                  {/* Program interest dropdown */}
                  <div className="space-y-1.5">
                    <label htmlFor="interest" className="font-mono text-[9px] text-gray-400 tracking-wider block uppercase">CHOOSE YOUR PROTOCOL INTEREST</label>
                    <select
                      id="interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full bg-charcoal-950 border border-charcoal-800 focus:border-gold rounded p-3 text-xs text-white focus:outline-none appearance-none"
                    >
                      <option value="General Enquiry">General Club Enquiry</option>
                      <option value="Iron Classic">Iron Classic Membership ($99)</option>
                      <option value="Forge Premium">Forge Premium Membership ($179)</option>
                      <option value="Founders Elite">Founders Elite Membership ($349)</option>
                      <option value="STRENGTH FORGING">Strength Forging Protocol</option>
                      <option value="ELITE ATHLETICISM">Elite Athleticism Protocol</option>
                      <option value="OLYMPIC POWERLIFTING">Olympic Powerlifting Protocol</option>
                      <option value="FORGE COMBAT & BOXING">Forge Combat & Boxing Protocol</option>
                      <option value="HIGH-INTENSITY REFORMER">High-Intensity Reformer Protocol</option>
                      <option value="KINETIC RECOVERY & YOGA">Kinetic Recovery & Yoga Protocol</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5 flex-grow">
                    <label htmlFor="message" className="font-mono text-[9px] text-gray-400 tracking-wider block uppercase">MESSAGE DETAILS</label>
                    <textarea
                      id="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Specify physical targets, existing limitations, or preferred contact slots..."
                      className="w-full h-full bg-charcoal-950 border border-charcoal-800 focus:border-gold rounded p-3 text-xs text-white focus:outline-none placeholder-gray-600 resize-none min-h-[100px]"
                    />
                  </div>

                  {/* Submission triggers */}
                  <button
                    id="contact-form-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded bg-gold hover:bg-gold-light disabled:bg-charcoal-800 text-black font-display text-xs font-bold tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-gold/5"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 rounded-full border-2 border-black border-t-transparent animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        SUBMIT REQUEST
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center py-16 px-6 h-full space-y-6"
                >
                  <div className="p-4 rounded-full bg-gold/10 border border-gold/40 text-gold animate-bounce">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] text-gold font-bold tracking-widest uppercase">
                      ESCALATION REGISTERED
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-black text-white tracking-wide">
                      APPLICATION RECEIVED!
                    </h3>
                    <p className="font-sans text-xs text-gray-400 font-light max-w-sm leading-relaxed mx-auto">
                      Your biometric interest vector has been logged. An executive concierge has been assigned to your profile and will phone or email you within 2 hours.
                    </p>
                  </div>

                  <button
                    id="success-refresh-btn"
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 rounded bg-charcoal-950 hover:bg-charcoal-800 border border-charcoal-800 text-gray-300 hover:text-white font-display text-[9px] font-bold tracking-widest transition-all"
                  >
                    REGISTER NEW ENQUIRY
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
