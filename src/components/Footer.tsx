import { Shield } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-950 border-t border-amber-900/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-amber-600" strokeWidth={1.5} />
            <div>
              <div className="text-xl font-bold text-amber-50">TERRA-VD</div>
              <div className="text-xs text-amber-600">MADE IN UKRAINE</div>
            </div>
          </div>

          <div className="text-center md:text-left">
            <p className="text-stone-400 text-sm mb-2">
              © {currentYear} TERRA-Д LLC. All rights reserved.
            </p>
            <p className="text-stone-500 text-xs">
              Professional demining equipment for Ukraine
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-stone-500 text-sm">Language:</span>
            <a href="/ua" className="text-stone-500 hover:text-stone-300 transition-colors text-sm font-medium">
              UA
            </a>
            <span className="text-stone-600">|</span>
            <span className="text-amber-500 text-sm font-bold">EN</span>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-stone-800 text-center">
          <p className="text-stone-500 text-sm">
            Serving EOD units, military missions, and humanitarian demining operations across Ukraine
          </p>
        </div>
      </div>
    </footer>
  );
}
