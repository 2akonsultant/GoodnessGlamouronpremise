import { SALON_DATA } from "@/src/data";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-12 lg:col-span-5">
            <h2 className="flex flex-col text-3xl font-black tracking-tight mb-8 leading-[0.8] uppercase">
              <span>Goodness</span>
              <span className="text-brand-primary">Glamour</span>
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-10 max-w-md">
              Premium hair and skin care services delivered by certified professionals using world-class products. Style, care, and confidence—tailored just for you.
            </p>
          </div>
          
          <div className="md:col-span-6 lg:col-span-3 lg:col-start-7">
            <h4 className="text-lg font-bold text-white mb-8">Quick Links</h4>
            <ul className="space-y-4 text-white/70">
              <li><a href="/" className="hover:text-brand-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-brand-primary transition-colors">Our Story</a></li>
              <li><a href="#services" className="hover:text-brand-primary transition-colors">Services</a></li>
              <li><a href="#offers" className="hover:text-brand-primary transition-colors">Offers</a></li>
              <li><a href="#contact" className="hover:text-brand-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-6 lg:col-span-3">
            <h4 className="text-lg font-bold text-white mb-8">Contact Us</h4>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center shrink-0">
                  <span className="text-brand-primary">📞</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-white/50 uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-white text-lg font-medium">{SALON_DATA.phone}</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center shrink-0">
                  <span className="text-brand-primary">✉️</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-white/50 uppercase tracking-wider mb-1">Email</p>
                  <p className="text-white font-medium">{SALON_DATA.email}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center shrink-0">
                  <span className="text-brand-primary">📍</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-white/50 uppercase tracking-wider mb-1">Address</p>
                  <p className="text-white/80 leading-relaxed italic">
                    {SALON_DATA.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} Goodness Glamour. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
