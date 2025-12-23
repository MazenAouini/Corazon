import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import EventsSection from './components/EventsSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-dark text-white min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <EventsSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
