import { useEffect, useState } from "react";
import { AboutStats } from "./components/AboutStats";
import { BookingForm } from "./components/BookingForm";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Services } from "./components/Services";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { type ServiceItem, SERVICES } from "./data/shopData";

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_WEB_URL_SCRIPT_SHEETS;
const STORAGE_KEY = "sumar_services_cache";

export function App() {
  const [services, setServices] = useState<ServiceItem[]>(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      return cached ? JSON.parse(cached) : SERVICES;
    } catch {
      return SERVICES;
    }
  });

  useEffect(() => {
    if (!GOOGLE_SCRIPT_URL) return;

    fetch(GOOGLE_SCRIPT_URL)
      .then((res) => res.json())
      .then((result) => {
        if (
          result.status === "success" &&
          Array.isArray(result.data) &&
          result.data.length > 0
        ) {
          setServices(result.data);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(result.data));
        }
      })
      .catch((err) => {
        console.error("Usando servicios locales por defecto", err);
      });
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services services={services} />
        <AboutStats />
        <BookingForm services={services} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;