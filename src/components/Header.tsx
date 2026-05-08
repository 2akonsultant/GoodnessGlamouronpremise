import { motion } from "motion/react";
import { Menu, X, Phone, Instagram, Facebook, MapPin } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SALON_DATA } from "@/src/data";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Header({ onBookClick }: { onBookClick: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact Us", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <h1 className="flex flex-col text-2xl font-black tracking-[0.05em] text-zinc-900 leading-[0.8] uppercase">
              <span>Goodness</span>
              <span>Glamour</span>
            </h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[15px] font-bold text-zinc-900 hover:opacity-70 transition-opacity"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <Button 
              onClick={onBookClick}
              className="rounded-[4px] bg-black text-white hover:bg-zinc-800 tracking-tight text-sm font-bold px-8 h-12 transition-all duration-300"
            >
              Book Appointment
            </Button>
            
            <div className="md:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger render={<Button variant="ghost" size="icon" />}>
                  <Menu className="h-6 w-6" />
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] border-none">
                  <div className="flex flex-col space-y-6 mt-12">
                    {navLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="text-lg font-bold text-zinc-900 border-b border-zinc-100 pb-2 uppercase tracking-widest"
                      >
                        {link.name}
                      </a>
                    ))}
                    <Button 
                      onClick={() => { onBookClick(); setIsOpen(false); }}
                      className="rounded-full bg-brand-primary text-white tracking-widest text-sm font-bold uppercase py-6"
                    >
                      Book Appointment
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
