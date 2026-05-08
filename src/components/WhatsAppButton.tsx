import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "919876543210"; // Placeholder, can be updated
  const message = "Hi Goodness Glamour, I'd like to book an appointment.";
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      aria-label="Contact on WhatsApp"
    >
      <div className="relative">
        {/* Main Circle */}
        <div className="w-16 h-16 bg-[#25D366] rounded-full shadow-[0_10px_25px_-5px_rgba(37,211,102,0.4)] flex items-center justify-center hover:scale-110 transition-transform duration-300">
          <MessageCircle className="w-9 h-9 text-white fill-white" />
        </div>
        
        {/* Hover Label */}
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-zinc-900 px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-xl border border-zinc-100">
          Chat with us
        </span>
      </div>
    </a>
  );
}
