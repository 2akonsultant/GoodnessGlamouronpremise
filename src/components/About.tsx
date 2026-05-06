import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-zinc-50 z-0 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-zinc-400 text-sm font-bold tracking-[0.3em] uppercase mb-4">
              Our Legacy
            </h2>
            <h3 className="text-4xl md:text-6xl font-black text-zinc-900 tracking-tighter leading-[0.9] mb-8 uppercase">
              Beyond Just a <br />
              <span className="text-zinc-500">Haircut.</span>
            </h3>
            <div className="space-y-6 text-zinc-600 text-lg leading-relaxed italic">
              <p>
                Founded in 1963 in London, TONI&GUY has grown from a single salon to a global powerhouse. Our Kadubeesanahalli branch brings this legacy of innovation and style to the heart of Bangalore.
              </p>
              <p>
                We believe that hair is an expression of identity. Our stylists are trained to deliver personalized looks that reflect your unique personality and lifestyle, using the industry's most advanced techniques.
              </p>
            </div>
            
            <div className="mt-12 flex items-center gap-8">
              <div>
                <span className="block text-4xl font-black text-zinc-900 tracking-tight">60+</span>
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Years Expertise</span>
              </div>
              <div className="w-[1px] h-12 bg-zinc-200" />
              <div>
                <span className="block text-4xl font-black text-zinc-900 tracking-tight">15+</span>
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Master Stylists</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4 pt-12">
              <img 
                src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=400" 
                alt="Salon Detail" 
                className="w-full aspect-[3/4] object-cover rounded-none grayscale transition-all duration-700 hover:grayscale-0 shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=400" 
                alt="Styling session" 
                className="w-full aspect-[1/1] object-cover rounded-none grayscale transition-all duration-700 hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1595476108010-b4d1fbee02b1?auto=format&fit=crop&q=80&w=400" 
                alt="Hair look" 
                className="w-full aspect-[1/1] object-cover rounded-none grayscale transition-all duration-700 hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=400" 
                alt="Coloring" 
                className="w-full aspect-[3/4] object-cover rounded-none grayscale transition-all duration-700 hover:grayscale-0 shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
