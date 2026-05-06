import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { SALON_DATA } from "@/src/data";

export default function Testimonials() {
  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Quote className="w-12 h-12 text-zinc-200 mx-auto mb-6" />
          <h2 className="text-4xl font-black text-zinc-900 tracking-tighter uppercase underline decoration-zinc-200 underline-offset-8">
            Client Experiences
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {SALON_DATA.testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 shadow-sm border border-zinc-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-zinc-900 text-zinc-900" />
                  ))}
                </div>
                <p className="text-xl italic text-zinc-600 mb-8 leading-relaxed font-serif">
                  "{t.text}"
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center font-bold text-sm uppercase">
                  {t.name.charAt(0)}
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-zinc-900">
                  {t.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
