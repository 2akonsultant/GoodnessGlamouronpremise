import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Send } from "lucide-react";
import { SALON_DATA } from "@/src/data";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { sendContactEmail } from "@/src/services/emailService";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Inquiry from Website",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const success = await sendContactEmail(formData);
      if (success) {
        setIsSuccess(true);
        setFormData({ name: "", email: "", phone: "", subject: "Inquiry from Website", message: "" });
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        alert("Found an error sending message. Please try again later.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-brand-primary text-sm font-bold tracking-[0.3em] uppercase mb-4">
              Get in Touch
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tighter mb-12 uppercase leading-none">
              Visit Our <br />
              <span className="text-brand-secondary">Glamour Hub</span>
            </h3>

            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-none bg-brand-bg flex items-center justify-center shrink-0 border border-brand-primary/20 transition-all group-hover:bg-brand-primary group-hover:text-white">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-primary uppercase tracking-widest mb-2">Our Sanctuary</h4>
                  <p className="text-zinc-900 font-medium leading-relaxed max-w-xs uppercase">
                    {SALON_DATA.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-none bg-brand-bg flex items-center justify-center shrink-0 border border-brand-primary/20 transition-all group-hover:bg-brand-secondary group-hover:text-white">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-secondary uppercase tracking-widest mb-2">Reach Us</h4>
                  <p className="text-zinc-900 font-black text-lg tracking-tight mb-1">{SALON_DATA.phone}</p>
                  <p className="text-zinc-500 text-sm font-medium">{SALON_DATA.email}</p>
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
            className="bg-zinc-50 p-8 md:p-12 border border-zinc-100 relative shadow-2xl"
          >
            <div className="mb-8">
              <h4 className="text-2xl font-black text-zinc-900 uppercase tracking-tighter">Send a Message</h4>
              <p className="text-zinc-500 text-sm">We'll get back to you within 24 hours.</p>
            </div>

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-100 p-8 text-center rounded-xl"
              >
                <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8" />
                </div>
                <h5 className="text-xl font-bold text-green-900 mb-2">Message Sent!</h5>
                <p className="text-green-700 text-sm">Thank you for reaching out. We will contact you soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full bg-white border-none px-6 py-4 rounded-xl text-sm focus:ring-2 ring-brand-primary outline-none transition-all"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@example.com"
                      className="w-full bg-white border-none px-6 py-4 rounded-xl text-sm focus:ring-2 ring-brand-primary outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-white border-none px-6 py-4 rounded-xl text-sm focus:ring-2 ring-brand-primary outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we help you today?"
                    className="w-full bg-white border-none px-6 py-4 rounded-xl text-sm focus:ring-2 ring-brand-primary outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-zinc-900 hover:bg-black text-white rounded-xl py-6 tracking-widest text-xs font-extrabold uppercase shadow-xl transition-all"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
