import { motion } from "motion/react";
import { Menu, X, Phone, Instagram, Facebook, MapPin } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SALON_DATA } from "@/src/data";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "About", href: "#about" },
    { name: "Location", href: "#location" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-black tracking-tighter text-zinc-900">
              TONI&GUY
              <span className="block text-[8px] font-bold tracking-[0.3em] uppercase opacity-60 -mt-1">
                KADUBEESANAHALLI
              </span>
            </h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <Button className="rounded-none bg-zinc-900 text-white hover:bg-zinc-800 tracking-widest text-xs uppercase px-8">
              Book Now
            </Button>
          </div>

          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] border-none">
                <div className="flex flex-col space-y-6 mt-12">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-lg font-medium text-zinc-900 border-b border-zinc-100 pb-2 uppercase tracking-widest"
                    >
                      {link.name}
                    </a>
                  ))}
                  <Button className="rounded-none bg-zinc-900 text-white hover:bg-zinc-800 tracking-widest text-sm uppercase py-6">
                    Book Appointment
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
