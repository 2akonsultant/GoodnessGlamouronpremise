import { motion } from "motion/react";
import { Timer, Tag, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const OFFERS = [
  {
    title: "Women's Haircut Offer",
    price: "₹799/-",
    includes: ["Hair Wash", "Shampooing & Conditioning", "Hair Serum", "Professional Blow Dry"],
    bg: "bg-red-600",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Happy Hours",
    discount: "40% OFF",
    subtitle: "ON ALL SERVICES",
    timing: "Mon - Thurs | 10 AM to 2 PM",
    bg: "bg-brand-secondary",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=600"
  }
];

export default function Offers({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section id="offers" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-brand-bg text-brand-secondary font-bold text-xs uppercase tracking-widest mb-4"
          >
            <Tag className="w-3 h-3" /> Exclusive Deals
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tighter uppercase">
            Today's <span className="text-brand-secondary">Offers</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {OFFERS.map((offer, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden bg-zinc-900 shadow-2xl flex flex-col sm:flex-row h-full min-h-[400px]"
            >
              <div className="w-full sm:w-1/2 p-10 flex flex-col justify-center text-white relative z-10">
                {offer.discount && (
                  <div className="text-brand-primary font-black text-6xl mb-2 tracking-tighter">
                    {offer.discount}
                  </div>
                )}
                <h3 className="text-3xl font-black uppercase leading-none mb-4 tracking-tighter">
                  {offer.title}
                </h3>
                {offer.price && (
                  <div className="text-4xl font-black text-white mb-6">
                    {offer.price}
                  </div>
                )}
                {offer.subtitle && (
                  <p className="text-xl font-bold text-white/80 border-t border-white/20 pt-4 uppercase tracking-widest">
                    {offer.subtitle}
                  </p>
                )}
                {offer.timing && (
                  <div className="flex items-center gap-2 mt-4 text-xs font-bold text-brand-primary uppercase tracking-widest bg-white/10 px-3 py-1 self-start">
                    <Timer className="w-3 h-3" /> {offer.timing}
                  </div>
                )}
                {offer.includes && (
                  <ul className="space-y-2 mt-4 mb-8">
                    {offer.includes.map((item, i) => (
                      <li key={i} className="text-xs text-white/70 flex items-center gap-2">
                        <Sparkles className="w-3 h-3 text-brand-primary" /> {item}
                      </li>
                    ))}
                  </ul>
                )}
                <Button 
                  onClick={onBookClick}
                  className="rounded-none bg-white text-zinc-900 hover:bg-zinc-100 tracking-widest text-[10px] font-bold uppercase py-4 px-6 self-start shadow-xl"
                >
                  Book This Offer
                </Button>
              </div>
              <div className="w-full sm:w-1/2 relative overflow-hidden">
                <img 
                  src={offer.image} 
                  alt={offer.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute inset-0 ${offer.bg} opacity-20 mix-blend-multiply`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
