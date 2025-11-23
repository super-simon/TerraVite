import { CheckCircle2, Waves, Thermometer, Battery, Ruler, Weight } from 'lucide-react';

export default function ProductsSection() {
  return (
    <section id="products" className="py-24 bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-50 mb-6">
            Professional Demining Equipment
          </h2>
          <p className="text-stone-400 text-xl max-w-3xl mx-auto">
            Advanced metal detectors and magnetometers designed for the most demanding field conditions
          </p>
          <div className="w-24 h-1 bg-amber-600 mx-auto mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-stone-900 to-stone-800 border border-amber-900/30 rounded-xl overflow-hidden shadow-2xl">
            <div className="bg-amber-900/20 p-6 border-b border-amber-900/30">
              <h3 className="text-3xl font-bold text-amber-50 mb-2">TERRA-VD / TERRA-V1</h3>
              <p className="text-amber-600 font-semibold">Metal Detector for Special Operations</p>
            </div>

            <div className="p-8">
              <div className="bg-stone-950/50 rounded-lg p-4 mb-6 border border-stone-700">
                <p className="text-stone-300 leading-relaxed">
                  A metal detector for special operations, classified as a transformer. Designed to detect all existing
                  mine-explosive devices and explosive caches.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <p className="text-stone-300">
                    <span className="font-semibold text-amber-50">Purpose:</span> Detection of mine-explosive devices
                    with minimal metal content in any neutral environment (all soil types, water, snow, wood, and organic matter)
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <p className="text-stone-300">
                    <span className="font-semibold text-amber-50">Type:</span> Ground-type single-circuit antenna system,
                    simultaneously emitting and receiving reflected signals
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <p className="text-stone-300">
                    <span className="font-semibold text-amber-50">Modes:</span> Static and dynamic operation, detecting
                    both magnetic and non-magnetic metals
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="bg-stone-950/70 rounded-lg p-4 border border-stone-700">
                  <div className="flex items-center gap-3 mb-2">
                    <Waves className="w-5 h-5 text-amber-600" />
                    <h4 className="font-semibold text-amber-50">Detection Depth</h4>
                  </div>
                  <p className="text-stone-300 text-sm">Up to 60 cm (size-dependent)</p>
                  <p className="text-stone-300 text-sm">Up to 1 m underwater*</p>
                </div>

                <div className="bg-stone-950/70 rounded-lg p-4 border border-stone-700">
                  <div className="flex items-center gap-3 mb-2">
                    <Thermometer className="w-5 h-5 text-amber-600" />
                    <h4 className="font-semibold text-amber-50">Operating Range</h4>
                  </div>
                  <p className="text-stone-300 text-sm">-40°C to +50°C</p>
                  <p className="text-stone-300 text-sm">Humidity up to 80%</p>
                </div>

                <div className="bg-stone-950/70 rounded-lg p-4 border border-stone-700">
                  <div className="flex items-center gap-3 mb-2">
                    <Ruler className="w-5 h-5 text-amber-600" />
                    <h4 className="font-semibold text-amber-50">Dimensions</h4>
                  </div>
                  <p className="text-stone-300 text-sm">Extended: ≥140 cm</p>
                  <p className="text-stone-300 text-sm">Transport: 550×110×200 mm</p>
                </div>

                <div className="bg-stone-950/70 rounded-lg p-4 border border-stone-700">
                  <div className="flex items-center gap-3 mb-2">
                    <Weight className="w-5 h-5 text-amber-600" />
                    <h4 className="font-semibold text-amber-50">Weight & Power</h4>
                  </div>
                  <p className="text-stone-300 text-sm">Operating: 1.65 kg</p>
                  <p className="text-stone-300 text-sm">Battery: Up to 8 hours</p>
                </div>
              </div>

              <div className="bg-emerald-900/20 border border-emerald-700/30 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Battery className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-emerald-400 mb-1">Versatile Charging</h4>
                    <p className="text-stone-300 text-sm">
                      220V mains, 12V car battery, or power bank. Can operate while charging via power bank.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-amber-900/10 border border-amber-700/30 rounded-lg p-4">
                <p className="text-stone-300 text-sm">
                  <span className="font-semibold text-amber-50">Water Resistance:</span> Search coil and telescopic
                  rod designed for underwater operation
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-stone-900 to-stone-800 border border-amber-900/30 rounded-xl overflow-hidden shadow-2xl">
            <div className="bg-amber-900/20 p-6 border-b border-amber-900/30">
              <h3 className="text-3xl font-bold text-amber-50 mb-2">Terra VD</h3>
              <p className="text-amber-600 font-semibold">Professional Magnetometer</p>
            </div>

            <div className="p-8">
              <div className="bg-stone-950/50 rounded-lg p-6 mb-8 border border-stone-700">
                <p className="text-stone-300 text-lg leading-relaxed mb-4">
                  Designed for professional demining in military and humanitarian missions.
                </p>
                <p className="text-stone-300 leading-relaxed">
                  Provides advanced magnetic detection capabilities for comprehensive mine detection operations,
                  complementing metal detector functionality with specialized magnetometric analysis.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <p className="text-stone-300">
                    High-sensitivity magnetic field detection for ferromagnetic materials
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <p className="text-stone-300">
                    Complements metal detector capabilities in comprehensive demining operations
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <p className="text-stone-300">
                    Field-tested and certified for professional EOD operations
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-1" />
                  <p className="text-stone-300">
                    Rugged construction for extreme field conditions
                  </p>
                </div>
              </div>

              <div className="bg-red-900/20 border-l-4 border-red-600 p-6 rounded-r">
                <h4 className="font-semibold text-red-400 mb-2">Mission-Critical Equipment</h4>
                <p className="text-stone-300 text-sm leading-relaxed">
                  An essential tool for EOD specialists conducting thorough demining operations in complex environments.
                  Works in conjunction with TERRA-VD metal detectors for comprehensive threat detection.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-block bg-red-700 hover:bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            Request Detailed Technical Documentation
          </button>
        </div>
      </div>
    </section>
  );
}
