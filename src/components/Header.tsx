import { Shield, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-stone-950/95 backdrop-blur-sm border-b border-amber-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <Shield className="w-10 h-10 text-amber-600" strokeWidth={1.5} />
            <div>
              <div className="text-2xl font-bold text-amber-50 tracking-wide">TERRA-VD</div>
              <div className="text-xs text-amber-600 font-medium">MADE IN UKRAINE</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="text-stone-300 hover:text-amber-500 transition-colors text-sm font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-stone-300 hover:text-amber-500 transition-colors text-sm font-medium">
              About Us
            </button>
            <button onClick={() => scrollToSection('products')} className="text-stone-300 hover:text-amber-500 transition-colors text-sm font-medium">
              Products
            </button>
            <button onClick={() => scrollToSection('advantages')} className="text-stone-300 hover:text-amber-500 transition-colors text-sm font-medium">
              Key Advantages
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-stone-300 hover:text-amber-500 transition-colors text-sm font-medium">
              Contact Us
            </button>
            <div className="flex items-center gap-2 ml-4 border-l border-stone-700 pl-4">
              <a href="/ua" className="text-stone-500 hover:text-stone-300 transition-colors text-sm font-medium">UA</a>
              <span className="text-stone-600">|</span>
              <span className="text-amber-500 text-sm font-bold">EN</span>
            </div>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-stone-300 hover:text-amber-500 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-stone-950 border-t border-amber-900/20">
          <nav className="flex flex-col px-4 py-6 gap-4">
            <button onClick={() => scrollToSection('home')} className="text-stone-300 hover:text-amber-500 transition-colors text-left py-2">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-stone-300 hover:text-amber-500 transition-colors text-left py-2">
              About Us
            </button>
            <button onClick={() => scrollToSection('products')} className="text-stone-300 hover:text-amber-500 transition-colors text-left py-2">
              Products
            </button>
            <button onClick={() => scrollToSection('advantages')} className="text-stone-300 hover:text-amber-500 transition-colors text-left py-2">
              Key Advantages
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-stone-300 hover:text-amber-500 transition-colors text-left py-2">
              Contact Us
            </button>
            <div className="flex items-center gap-3 pt-4 border-t border-stone-800">
              <a href="/ua" className="text-stone-500 hover:text-stone-300 transition-colors">UA</a>
              <span className="text-stone-600">|</span>
              <span className="text-amber-500 font-bold">EN</span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
