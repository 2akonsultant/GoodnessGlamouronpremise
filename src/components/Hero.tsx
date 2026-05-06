import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920"
          alt="Salon Hero"
          className="w-full h-full object-cover filter brightness-50"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-zinc-300 text-sm md:text-base font-medium tracking-[0.5em] uppercase mb-6">
            Redefine Your Look. Elevate Your Style.
          </h2>
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-8 uppercase">
            Luxury Hairdressing <br /> 
            <span className="text-zinc-400">Simplified.</span>
          </h1>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
            <Button className="rounded-none h-14 px-10 bg-white text-zinc-900 hover:bg-zinc-200 tracking-[0.2em] text-xs font-bold uppercase transition-all duration-300 transform hover:scale-105">
              Explore Services
            </Button>
            <Button variant="outline" className="rounded-none h-14 px-10 border-white text-white hover:bg-white hover:text-zinc-900 tracking-[0.2em] text-xs font-bold uppercase transition-all duration-300">
              Book Appointment
            </Button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/50 text-[10px] tracking-widest uppercase">
        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent to-white/50 animate-pulse" />
        Scroll to Explore
      </div>
    </section>
  );
}
