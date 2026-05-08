import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Phone, User, MapPin, Mail, Clock, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";

import { sendBookingEmail } from "@/src/services/emailService";
import { SALON_DATA } from "@/src/data";

interface BookingPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingPopup({ isOpen, onClose }: BookingPopupProps) {
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    customerAddress: SALON_DATA.address,
    appointmentDate: new Date().toISOString().split('T')[0],
    appointmentTime: "10:00",
    services: [] as string[],
    totalAmount: 0,
    notes: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const allServices = [...SALON_DATA.services, ...SALON_DATA.skinServices];

  const handleServiceToggle = (serviceTitle: string) => {
    setFormData(prev => {
      const services = prev.services.includes(serviceTitle)
        ? prev.services.filter(s => s !== serviceTitle)
        : [...prev.services, serviceTitle];
      return { ...prev, services };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.services.length === 0) {
      alert("Please select at least one service");
      return;
    }
    setIsSubmitting(true);
    
    try {
      console.log("Booking submission starting:", formData);
      const success = await sendBookingEmail(formData);
      if (success) {
        setIsSuccess(true);
        setTimeout(() => {
          onClose();
          setIsSuccess(false);
          setFormData({
            customerName: "",
            customerEmail: "",
            customerPhone: "",
            customerAddress: SALON_DATA.address,
            appointmentDate: new Date().toISOString().split('T')[0],
            appointmentTime: "10:00",
            services: [],
            totalAmount: 0,
            notes: ""
          });
        }, 3000);
      }
    } catch (error) {
      console.error("Booking error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white shadow-2xl rounded-3xl overflow-y-auto max-h-[90vh]"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-zinc-900 transition-colors z-20"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8 md:p-10">
              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mb-6">
                  {isSuccess ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-green-500 text-4xl font-bold"
                    >
                      ✓
                    </motion.div>
                  ) : (
                    <Calendar className="w-10 h-10 text-brand-primary" />
                  )}
                </div>
                <h2 className="text-3xl font-black text-zinc-900 tracking-tight uppercase">
                  {isSuccess ? "Booking Confirmed" : "Book Your Experience"}
                </h2>
                <p className="text-zinc-500 text-sm mt-3 font-medium">
                  {isSuccess ? "A confirmation email has been sent to you. We'll contact you shortly." : "Elevate your style at Goodness Glamour."}
                </p>
              </div>

              {!isSuccess && (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                      <input 
                         type="text" 
                        placeholder="Jane Doe"
                        value={formData.customerName}
                        onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                        className="w-full bg-zinc-50 border-none px-14 py-5 rounded-2xl text-sm focus:ring-2 ring-brand-primary outline-none transition-all font-medium text-zinc-900"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] ml-1">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input 
                          type="tel" 
                          placeholder="+91 98765 43210"
                          value={formData.customerPhone}
                          onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                          className="w-full bg-zinc-50 border-none px-14 py-5 rounded-2xl text-sm focus:ring-2 ring-brand-primary outline-none transition-all font-medium text-zinc-900"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] ml-1">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input 
                          type="email" 
                          placeholder="jane@example.com"
                          value={formData.customerEmail}
                          onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                          className="w-full bg-zinc-50 border-none px-14 py-5 rounded-2xl text-sm focus:ring-2 ring-brand-primary outline-none transition-all font-medium text-zinc-900"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] ml-1">Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input 
                          type="date" 
                          value={formData.appointmentDate}
                          onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
                          className="w-full bg-zinc-50 border-none px-14 py-5 rounded-2xl text-sm focus:ring-2 ring-brand-primary outline-none transition-all font-medium text-zinc-900"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] ml-1">Time</label>
                      <div className="relative">
                        <Clock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                        <input 
                          type="time" 
                          value={formData.appointmentTime}
                          onChange={(e) => setFormData({ ...formData, appointmentTime: e.target.value })}
                          className="w-full bg-zinc-50 border-none px-14 py-5 rounded-2xl text-sm focus:ring-2 ring-brand-primary outline-none transition-all font-medium text-zinc-900"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] ml-1">Select Services</label>
                    <div className="grid grid-cols-2 gap-2">
                      {allServices.map((service) => (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => handleServiceToggle(service.title)}
                          className={`flex items-center gap-2 p-3 rounded-xl border text-left transition-all ${
                            formData.services.includes(service.title)
                              ? "bg-brand-primary/10 border-brand-primary text-brand-primary"
                              : "bg-zinc-50 border-transparent text-zinc-600 hover:bg-zinc-100"
                          }`}
                        >
                          <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                            formData.services.includes(service.title) ? "bg-brand-primary border-brand-primary" : "border-zinc-300"
                          }`}>
                            {formData.services.includes(service.title) && <X className="w-3 h-3 text-white" />}
                          </div>
                          <span className="text-xs font-bold uppercase truncate">{service.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] ml-1">Studio Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                      <input 
                        type="text" 
                        value={formData.customerAddress}
                        disabled
                        className="w-full bg-zinc-100 border-none px-14 py-5 rounded-2xl text-sm text-zinc-500 font-bold"
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-full bg-brand-primary text-white hover:bg-brand-primary/90 h-14 font-bold uppercase tracking-widest mt-6 shadow-xl shadow-brand-primary/20"
                  >
                    {isSubmitting ? "Processing..." : "Confirm Booking"}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
