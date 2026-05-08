import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SALON_DATA } from "@/src/data";

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#f0fff4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Summary */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sticky top-24"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 tracking-tight leading-tight mb-8">
                Our Client Experiences
              </h2>
              
              <div className="flex items-center gap-6 mb-8 group">
                <div className="w-16 h-16 bg-black rounded-lg flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
                  <span className="text-white text-xs font-black uppercase text-center leading-tight">
                    Goodness<br />Glamour
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 text-lg leading-tight mb-1">
                    Goodness Glamour Hairdressing
                  </h4>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-zinc-500 text-sm font-medium">949 Google reviews</span>
                  </div>
                </div>
              </div>

              <Button className="rounded-lg bg-black text-white hover:bg-zinc-800 px-8 h-12 uppercase tracking-widest text-xs font-bold shadow-lg shadow-black/10">
                Write a review
              </Button>
            </motion.div>
          </div>

          {/* Right Side: Dark Testimonial Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SALON_DATA.testimonials.map((t: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#1a1a1a] p-8 rounded-2xl shadow-2xl flex flex-col justify-between group hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-zinc-800 ring-2 ring-zinc-700/50">
                        {/* Placeholder for user avatar or initials */}
                        <div className="w-full h-full flex items-center justify-center font-bold text-white text-lg">
                          {t.name.charAt(0)}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-white leading-tight">{t.name}</h4>
                        <p className="text-zinc-500 text-xs">{t.date || "4 months ago"}</p>
                      </div>
                    </div>
                    <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center p-1 shadow-inner">
                      <svg viewBox="0 0 24 24" className="w-full h-full"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                    </div>
                  </div>
                  
                  <div className="flex gap-1 mb-4 items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                    {t.verified && (
                      <div className="ml-2 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>

                  <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                    {t.text}
                  </p>
                </div>
                
                <button className="text-xs font-bold text-zinc-500 uppercase tracking-widest hover:text-white transition-colors text-left flex items-center gap-1 group/btn">
                  Read more
                  <motion.span initial={{ x: 0 }} whileHover={{ x: 4 }} className="inline-block">→</motion.span>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
