import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-zinc-50 z-0 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-brand-primary text-sm font-bold tracking-[0.3em] uppercase mb-4 text-left">
              Our Legacy
            </h2>
            <h3 className="text-4xl md:text-6xl font-black text-zinc-900 tracking-tight leading-[0.8] uppercase mb-8">
              Goodness <br />
              <span className="text-brand-primary block">Glamour</span>
            </h3>
            <div className="space-y-6 text-zinc-600 text-lg leading-relaxed max-w-2xl">
              <p>
                Founded on the principles of grace and style, Goodness Glamour has evolved into a sanctuary for those seeking premium beauty transformations. Our Bengaluru studio is where art meets precision.
              </p>
              <p>
                Every stroke, cut, and color is executed with an unwavering commitment to excellence, ensuring that our clients don't just look better, but feel exceptional.
              </p>
              <div className="pt-8 border-t border-zinc-100 flex gap-12">
                <div>
                  <p className="text-3xl font-black text-zinc-900 mb-1">15+</p>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Master Artists</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-zinc-900 mb-1">10k+</p>
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Happy Clients</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
