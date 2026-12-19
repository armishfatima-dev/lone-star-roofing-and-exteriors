import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import PastWork from '@/components/PastWork';
import Process from '@/components/Process';
import Reviews from '@/components/Reviews';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <Services />
        <PastWork />
        <Process />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}

export default App;
