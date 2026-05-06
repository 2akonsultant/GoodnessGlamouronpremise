export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-black tracking-tighter mb-6">TONI&GUY</h2>
            <p className="text-zinc-500 max-w-sm text-sm leading-relaxed mb-8 uppercase tracking-wider italic">
              Crafting distinct excellence through hairdressing since 1963. Our Kadubeesanahalli studio continues the legacy of world-class hair styling.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-400 mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Salon Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Career Opportunities</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-400 mb-6">Newsletter</h4>
            <div className="space-y-4">
              <p className="text-xs text-zinc-600">Join our mailing list for exclusive styling tips.</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-zinc-900 border-none px-4 py-2 text-sm w-full focus:ring-1 ring-zinc-500 outline-none"
                />
                <button className="bg-zinc-800 px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-zinc-700 transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-zinc-600 tracking-widest uppercase">
            &copy; {new Date().getFullYear()} TONI&GUY Kadubeesanahalli. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] text-zinc-600 tracking-widest uppercase italic">
            <span>Powered by Precision</span>
            <span>Style with Purpose</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
