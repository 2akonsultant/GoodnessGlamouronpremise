/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Offers from "./components/Offers";
import CallToAction from "./components/CallToAction";
import BookingPopup from "./components/BookingPopup";
import WhatsAppButton from "./components/WhatsAppButton";
import { useState, useEffect } from "react";

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-brand-primary selection:text-white">
      <Header onBookClick={() => setIsBookingOpen(true)} />
      <BookingPopup isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      <WhatsAppButton />
      <main>
        <Hero onBookClick={() => setIsBookingOpen(true)} />
        <About />
        <Offers onBookClick={() => setIsBookingOpen(true)} />
        <Services />
        <Gallery />
        <CallToAction onBookClick={() => setIsBookingOpen(true)} />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

