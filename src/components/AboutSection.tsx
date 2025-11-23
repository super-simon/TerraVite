import { Award, MapPin, FileText } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-50 mb-6">
            Our Contribution to Safety
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <p className="text-stone-300 text-lg leading-relaxed mb-6">
              We are a Ukrainian manufacturer of metal detectors (mine detectors) and magnetometers. Our team developed
              and tested operational prototypes, receiving positive feedback from army specialists.
            </p>
            <p className="text-stone-300 text-lg leading-relaxed mb-6">
              We offer Terra V1 and Terra VD metal detectors and the Terra VD magnetometer for professional demining
              within military and humanitarian missions. These devices are developed and manufactured in Ukraine by the
              Terra group of companies.
            </p>
          </div>

          <div className="bg-stone-800/50 border border-amber-900/20 rounded-lg p-8">
            <div className="flex items-start gap-4 mb-6">
              <Award className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-amber-50 mb-2">Certified Manufacturer</h3>
                <p className="text-stone-400">All devices are certified and field-tested by specialists</p>
              </div>
            </div>

            <div className="flex items-start gap-4 mb-6">
              <MapPin className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-amber-50 mb-2">Location</h3>
                <p className="text-stone-400">34 Mariupolska Str., Mykolaiv, Mykolaiv region, 54001, Ukraine</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FileText className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-amber-50 mb-2">Company Details</h3>
                <p className="text-stone-400 mb-1">Limited Liability Company "TERRA-Д"</p>
                <p className="text-stone-400">USREOU Code: 42575109</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/30 to-amber-900/30 border border-amber-900/30 rounded-lg p-8 text-center">
          <p className="text-stone-200 text-lg font-medium">
            Trusted by EOD specialists, military units, and humanitarian demining missions across Ukraine
          </p>
        </div>
      </div>
    </section>
  );
}
