import { AboutStats } from './components/AboutStats';
import { BookingForm } from './components/BookingForm';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Services } from './components/Services';
import { WhatsAppButton } from './components/WhatsAppButton';

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <AboutStats />
        <BookingForm />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;