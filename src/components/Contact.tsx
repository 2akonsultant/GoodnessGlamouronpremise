import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react";
import { SALON_DATA } from "@/src/data";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section id="location" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-zinc-400 text-sm font-bold tracking-[0.3em] uppercase mb-4">
              Visit Us
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tighter mb-12">
              Our Studio in <br />
              <span className="text-zinc-500">Kadubeesanahalli</span>
            </h3>

            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-none bg-zinc-50 flex items-center justify-center shrink-0 border border-zinc-100">
                  <MapPin className="text-zinc-900 w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Location</h4>
                  <p className="text-zinc-900 font-medium leading-relaxed max-w-xs uppercase italic">
                    {SALON_DATA.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-none bg-zinc-50 flex items-center justify-center shrink-0 border border-zinc-100">
                  <Phone className="text-zinc-900 w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Contact</h4>
                  <p className="text-zinc-900 font-medium tracking-tight mb-1">{SALON_DATA.phone}</p>
                  <p className="text-zinc-500 text-sm">{SALON_DATA.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-none bg-zinc-50 flex items-center justify-center shrink-0 border border-zinc-100">
                  <Clock className="text-zinc-900 w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Hours</h4>
                  {SALON_DATA.hours.map((h, i) => (
                    <div key={i} className="text-zinc-900 font-medium">
                      <p>{h.day}</p>
                      <p className="text-zinc-500 text-sm">{h.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-16 pt-16 border-t border-zinc-100 flex gap-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-400 hover:text-zinc-900 hover:border-zinc-900 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-full min-h-[400px] bg-zinc-100 relative grayscale hover:grayscale-0 transition-all duration-700 border-8 border-white shadow-2xl"
          >
            {/* Mock map placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
                <p className="text-zinc-400 text-xs font-bold tracking-widest uppercase">Map View Unavailable</p>
              </div>
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.583563456382!2d77.69461157507567!3d12.934480087377592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae139886369797%3A0xea2845945ebec58b!2sToni%26Guy%20Hairdressing%2C%20kadubeesanahalli!5e0!3m2!1sen!2sin!4v1715012345678!5m2!1sen!2sin"
              className="w-full h-full border-0 absolute inset-0 z-10 opacity-30 group-hover:opacity-100 transition-opacity pointer-events-none"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
