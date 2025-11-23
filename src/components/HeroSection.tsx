import { ArrowRight } from 'lucide-react';
import ImageGallery from './ImageGallery';

interface HeroSectionProps {
  heroImages?: Array<{ src: string; alt: string }>;
}

export default function HeroSection({ heroImages }: HeroSectionProps) {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const hasImages = heroImages && heroImages.length > 0;

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {hasImages ? (
        <>
          <div className="absolute inset-0 z-0">
            <ImageGallery images={heroImages} autoPlay={true} autoPlayInterval={6000} />
          </div>
          <div className="absolute inset-0 bg-black/50 z-[1]"></div>
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-800 to-emerald-950 opacity-95"></div>
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}
          ></div>
        </>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 z-[2]">
        <div className="max-w-4xl">
          <div className="inline-block mb-6 px-4 py-2 bg-amber-600/20 border border-amber-600/30 rounded-full">
            <span className="text-amber-500 text-sm font-semibold tracking-wide">MADE IN UKRAINE</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-amber-50 mb-6 leading-tight">
            TERRA-VD: Ukrainian-Made Mine Detectors for Professional Demining
          </h1>

          <p className="text-xl md:text-2xl text-stone-300 mb-8 leading-relaxed">
            Specifically designed for military and humanitarian projects. Reliability tested in field conditions.
          </p>

          <div className="bg-red-900/20 border-l-4 border-red-600 p-6 mb-10 rounded-r">
            <p className="text-stone-200 text-lg leading-relaxed">
              The full-scale invasion of russia into Ukraine has made our country one of the most mined territories in the world.
              Thousands of square kilometers remain mined, and demining may take decades. We offer domestically produced
              special-purpose metal detectors for EOD units of the Armed Forces of Ukraine.
            </p>
          </div>

          <button
            onClick={scrollToContact}
            className="group inline-flex items-center gap-3 bg-red-700 hover:bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-red-900/50"
          >
            Get a Quote
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-stone-900 to-transparent z-[2]"></div>
    </section>
  );
}
