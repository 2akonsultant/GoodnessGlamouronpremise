import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export default function CallToAction({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section className="py-24 bg-[#f0fff4]">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-8 tracking-tight">
            Ready for a Style Upgrade?
          </h2>
          
          <p className="text-zinc-600 text-lg md:text-xl leading-relaxed mb-10 max-w-3xl mx-auto">
            From precision haircuts and global colour techniques to advanced hair treatments and grooming services — 
            experience premium salon care crafted just for you. Book your appointment today and elevate your style with 
            Goodness Glamour.
          </p>

          <Button 
            onClick={onBookClick}
            className="rounded-lg h-14 px-10 bg-black text-white hover:bg-zinc-800 tracking-widest text-sm font-bold uppercase transition-all transform hover:scale-105"
          >
            Book Appointment
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
