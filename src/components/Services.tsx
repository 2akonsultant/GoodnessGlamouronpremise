import { motion } from "motion/react";
import { SALON_DATA } from "@/src/data";
import { Card, CardContent } from "@/components/ui/card";

export default function Services() {
  return (
    <section id="services" className="py-24 bg-zinc-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-zinc-400 text-sm font-bold tracking-[0.3em] uppercase mb-4"
          >
            Our Expertise
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tight flex flex-col gap-2"
          >
            Premier Salon Services 
            <span className="text-xl md:text-2xl font-medium text-zinc-400">Crafted for Excellence</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SALON_DATA.services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="rounded-none border-none group overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <CardContent className="p-8">
                  <h4 className="text-xl font-bold text-zinc-900 mb-2 uppercase tracking-tighter">
                    {service.title}
                  </h4>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <div className="flex justify-between items-center border-t border-zinc-100 pt-6">
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                      Price
                    </span>
                    <span className="text-sm font-black text-zinc-900">
                      {service.price}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
