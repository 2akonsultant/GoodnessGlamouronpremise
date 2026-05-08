import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export default function Hero({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 text-white">
        <img
          src="https://lahairdesign.ca/wp-content/uploads/sites/12/2021/10/LAHairDesign-49.jpg"
          alt="Luxury Salon Interior"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-[72px] font-black text-white tracking-tight leading-[1] mb-8 uppercase drop-shadow-lg">
            Redefine Your <br />
            Glamour In Style.
          </h1>
          
          <p className="text-sm md:text-base text-white/80 max-w-xl mx-auto mb-10 tracking-[0.1em] font-medium uppercase">
            Professional hair, beauty & grooming services by specialists in Bengaluru.
          </p>

          <Button 
            onClick={onBookClick}
            className="rounded-lg h-14 px-12 bg-black text-white hover:bg-zinc-800 tracking-widest text-xs font-bold uppercase border border-white/20 transition-all transform hover:scale-105"
          >
            Book Appointment
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/30 text-[10px] font-bold tracking-[0.4em] uppercase">
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-white/30" />
        Scroll
      </div>
    </section>
  );
}
