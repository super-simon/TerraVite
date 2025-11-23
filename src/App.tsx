import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import AdvantagesSection from './components/AdvantagesSection';
import VideoSection from './components/VideoSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  const heroImages = [
    { src: '/IMG_1054_1.JPG', alt: 'TERRA-VD complete kit with detector, backpack and accessories' },
    { src: '/IMG_1051_1.JPG', alt: 'TERRA-VD metal detector control unit with tactical gear' },
    { src: '/IMG_1057_1.JPG', alt: 'TERRA-VD detector field deployed setup' }
  ];

  return (
    <div className="min-h-screen bg-stone-900">
      <Header />
      <HeroSection heroImages={heroImages} />
      <AboutSection />
      <ProductsSection />
      <AdvantagesSection />
      <VideoSection />
      <ContactSection showForm={true} />
      <Footer />
    </div>
  );
}

export default App;
