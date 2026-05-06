import { motion } from "motion/react";
import { SALON_DATA } from "@/src/data";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-zinc-900 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-zinc-500 text-sm font-bold tracking-[0.3em] uppercase mb-4">
              Lookbook
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
              Style Inspiration
            </h3>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-zinc-400 max-w-md text-right hidden md:block"
          >
            A curated collection of our recent hair transformations and editorial styles from the Kadubeesanahalli studio.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {SALON_DATA.gallery.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative group overflow-hidden bg-zinc-800 ${
                index % 3 === 0 ? "md:row-span-2" : ""
              }`}
            >
              <img
                src={img}
                alt={`Style ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-xs font-bold tracking-[0.3em] uppercase border border-white/30 px-6 py-2">
                  View Style
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
