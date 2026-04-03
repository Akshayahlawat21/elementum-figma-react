import './App.css';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import Mission from './components/sections/Mission';
import Services from './components/sections/Services';
import Offerings from './components/sections/Offerings';
import Testimonials from './components/sections/Testimonials';
import Newsletter from './components/sections/Newsletter';
import Footer from './components/sections/Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <Services />
        <Offerings />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
