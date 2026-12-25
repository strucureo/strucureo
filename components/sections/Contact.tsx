'use client';

import React, { useRef, useState, useActionState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, Loader2, Linkedin, Github } from 'lucide-react';
import { EASE_LUXURY } from '@/lib/animations';
import { sendEmailAction } from '@/app/actions';
import { trackLead } from '@/lib/leads';
import { Magnetic } from '@/components/shared/Magnetic';
import { useSound } from '@/hooks/useSound';
import { useHaptic } from '@/hooks/useHaptic';

import { toast } from 'sonner';

const initialState = {
  success: false,
  message: '',
};

export const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(sendEmailAction, initialState);
  const { playTick } = useSound();
  const { triggerHaptic } = useHaptic();


  // Close form on success after a delay and show toast
  React.useEffect(() => {
    if (state.success) {
      toast.success(state.message);
      const timer = setTimeout(() => {
        setIsFormOpen(false);
      }, 2000);
      return () => clearTimeout(timer);
    } else if (state.message) {
      toast.error(state.message);
    }
  }, [state.success, state.message]);

  return (
    <footer id="contact" className="bg-[#ffffff] pt-16 md:pt-32 px-6 md:px-12 lg:px-24 border-t border-[#111111]/10 relative">
      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 md:gap-y-16 lg:gap-x-12 mb-12 md:mb-24">

        {/* Left Column: CTA & Testimonials */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              transition={{ duration: 1.5, ease: EASE_LUXURY }}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[#555555] mb-8">The Next Step</p>
              <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] -ml-1 text-[#111111]">
                Ready to <br />
                <span className="text-[#111111]/20">Engineer it?</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-16 flex flex-col items-start gap-8"
            >
              <Magnetic strength={0.1}>
                <button
                  onClick={() => {
                    setIsFormOpen(true);
                    playTick();
                    triggerHaptic([60, 40, 60]);
                  }}
                  className="group inline-flex items-center gap-4 md:gap-6 text-xl md:text-3xl font-light border-b border-[#111111]/20 pb-2 hover:border-[#111111] transition-all cursor-pointer bg-transparent"
                >
                  <span>Free Consultation</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-500" />
                </button>
              </Magnetic>
            </motion.div>
          </div>

          <div className="mt-24 lg:mt-32">
            <p className="text-xs uppercase tracking-[0.2em] text-[#555555] mb-12">Recent Feedback</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                {
                  quote: "The speed of delivery was matched only by the precision of the architecture. Truly elite engineering.",
                  author: "Startup Founder",
                  context: "Fintech MVP"
                },
                {
                  quote: "They identify problems we didn't even know we had. A partnership built on deep technical research.",
                  author: "CTO",
                  context: "Cloud Migration"
                }
              ].map((testimonial, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.8 + (i * 0.2), duration: 1 }}
                  className="border-l border-[#111111]/10 pl-6"
                >
                  <p className="text-lg leading-relaxed text-[#6E6E6E] mb-4 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                  <div>
                    <p className="text-sm font-bold">{testimonial.author}</p>
                    <p className="text-[10px] uppercase tracking-widest text-[#555555]">{testimonial.context}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Contact Details */}
        <div className="lg:col-span-5 flex flex-col justify-end">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ delay: 0.3, duration: 1, ease: EASE_LUXURY }}
            className="space-y-12 lg:pl-12 lg:border-l border-[#111111]/10"
          >
            <div className="group cursor-pointer">
              <p className="text-xs uppercase tracking-widest text-[#555555] mb-2">
                Email
              </p>
              <a
                href="mailto:support@strucureo.com"
                onClick={() => trackLead('email')}
                className="text-xl md:text-2xl font-medium block hover:opacity-50 transition-opacity"
              >
                support@strucureo.com
              </a>
            </div>

            <div className="group cursor-pointer">
              <p className="text-xs uppercase tracking-widest text-[#555555] mb-2">
                Phone
              </p>
              <a
                href="tel:+919344275731"
                onClick={() => trackLead('phone')}
                className="text-xl md:text-2xl font-medium block hover:opacity-50 transition-opacity"
              >
                +91 93442 75731
              </a>
            </div>

            <div className="group cursor-pointer">
              <p className="text-xs uppercase tracking-widest text-[#555555] mb-2">
                WhatsApp
              </p>
              <a
                href="https://wa.me/919344275731"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackLead('whatsapp')}
                className="text-xl md:text-2xl font-medium block hover:opacity-50 transition-opacity"
              >
                Message us on WhatsApp
              </a>
            </div>

            <div className="group">
              <p className="text-xs uppercase tracking-widest text-[#555555] mb-2">Response time</p>
              <p className="text-lg text-[#6E6E6E] leading-relaxed">
                We reply within 4 hours.
              </p>
            </div>

            <div className="flex gap-6">
              <Magnetic strength={0.2}>
                <motion.a
                  href="https://www.linkedin.com/company/strucureo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Strucureo on LinkedIn"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="p-2 border border-[#111111]/10 rounded-full hover:bg-black hover:text-white transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <motion.a
                  href="https://github.com/strucureo-comp"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Strucureo on GitHub"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  className="p-2 border border-[#111111]/10 rounded-full hover:bg-black hover:text-white transition-colors"
                >
                  <Github className="w-5 h-5" />
                </motion.a>
              </Magnetic>
            </div>

            <div className="group pt-8">
              <p className="text-xs uppercase tracking-widest text-[#555555] mb-2">Studio</p>
              <p className="text-lg text-[#6E6E6E] leading-relaxed">
                Clarity against complexity.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="border-t border-[#111111]/10 py-8 flex flex-col md:flex-row justify-between items-end md:items-center gap-4"
      >
        <div className="flex flex-col">
          <span className="text-[14vw] lg:text-[12vw] leading-[0.8] font-bold tracking-tighter text-[#111111]/5 select-none">
            STRUCUREO
          </span>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono uppercase tracking-widest pb-2 md:pb-0 text-[#111111] justify-start md:justify-end">
          <span className="text-[#555555]">© {new Date().getFullYear()}</span>
          <a href="/services" className="font-bold border-b border-[#111111] pb-0.5 hover:opacity-50 transition-opacity">Services</a>
          <a href="/labs" className="font-bold border-b border-[#111111] pb-0.5 hover:opacity-50 transition-opacity">Labs</a>
          <a href="/industries" className="font-bold border-b border-[#111111] pb-0.5 hover:opacity-50 transition-opacity">Industries</a>
          <a href="/uae" className="font-bold border-b border-[#111111] pb-0.5 hover:opacity-50 transition-opacity">UAE</a>
          <a href="/india" className="font-bold border-b border-[#111111] pb-0.5 hover:opacity-50 transition-opacity">India</a>
          <a href="/faq" className="font-bold border-b border-[#111111] pb-0.5 hover:opacity-50 transition-opacity">FAQ</a>
          <a href="/blog" className="font-bold border-b border-[#111111] pb-0.5 hover:opacity-50 transition-opacity">Blog</a>
          <a href="/about" className="font-bold border-b border-[#111111] pb-0.5 hover:opacity-50 transition-opacity">About</a>
          <a href="/approach" className="font-bold border-b border-[#111111] pb-0.5 hover:opacity-50 transition-opacity">Approach</a>
          <a href="/community" className="font-bold border-b border-[#111111] pb-0.5 hover:opacity-50 transition-opacity">Community</a>
          <a href="/privacy" className="font-bold border-b border-[#111111] pb-0.5 hover:opacity-50 transition-opacity">Privacy</a>
          <a href="/legal" className="font-bold border-b border-[#111111] pb-0.5 hover:opacity-50 transition-opacity">Legal</a>
        </div>
      </motion.div>

      {/* Form Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9990]"
            />
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95, x: '-50%' }}
              animate={{ opacity: 1, y: '-50%', scale: 1, x: '-50%' }}
              exit={{ opacity: 0, y: 50, scale: 0.95, x: '-50%' }}
              className="fixed left-1/2 top-1/2 w-[90vw] md:w-full max-w-lg bg-white p-6 md:p-12 shadow-2xl z-[9999] border border-black/5 rounded-2xl max-h-[85vh] overflow-y-auto scrollbar-hide origin-center"
            >
              <div className="flex justify-between items-center mb-6 md:mb-8 sticky top-0 bg-white z-10 pb-2">
                <h3 className="text-xl md:text-2xl font-bold">Start a Conversation</h3>
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="p-2 hover:bg-black/5 rounded-full transition-colors -mr-2"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {state.success ? (
                <div className="bg-green-50 text-green-900 p-6 rounded-lg flex flex-col items-center justify-center min-h-[240px] text-center gap-3">
                  <p className="text-lg font-medium">Message sent.</p>
                  <p className="text-sm">We reply within 4 hours. Check your inbox for a confirmation.</p>
                  <a
                    href="https://wa.me/919344275731"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackLead('whatsapp')}
                    className="mt-2 px-6 py-3 bg-[#111111] text-white font-bold tracking-widest text-xs uppercase hover:bg-black/80 transition-colors"
                  >
                    Or message us on WhatsApp
                  </a>
                </div>
              ) : (
                <form action={formAction} onSubmit={() => trackLead('form')} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#555555] mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full bg-black/5 border-0 rounded-none p-4 focus:ring-1 focus:ring-black outline-none transition-all"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#555555] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full bg-black/5 border-0 rounded-none p-4 focus:ring-1 focus:ring-black outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#555555] mb-2">
                      What do you need built?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      className="w-full bg-black/5 border-0 rounded-none p-4 focus:ring-1 focus:ring-black outline-none transition-all resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <p className="text-sm opacity-50">We reply within 4 hours.</p>

                  {state.message && !state.success && (
                    <p className="text-red-500 text-sm">{state.message}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full bg-[#111111] text-white py-4 font-bold tracking-widest text-sm hover:bg-black/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        SENDING...
                      </>
                    ) : (
                      'SEND MESSAGE'
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </footer>
  );
};

