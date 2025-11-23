import { Play } from 'lucide-react';

export default function VideoSection() {
  return (
    <section className="py-24 bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-50 mb-6">
            TERRA-VD in Action
          </h2>
          <p className="text-stone-400 text-xl max-w-3xl mx-auto">
            Watch the capabilities of the device and its operating features in field conditions
          </p>
          <div className="w-24 h-1 bg-amber-600 mx-auto mt-6"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-stone-800 to-stone-900 rounded-2xl overflow-hidden border border-amber-900/30 shadow-2xl">
            <div className="aspect-[9/16] max-w-md mx-auto bg-stone-950 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="bg-amber-600/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-amber-600/50">
                    <Play className="w-12 h-12 text-amber-600 ml-2" />
                  </div>
                  <p className="text-stone-400 text-lg font-medium">Video Demonstration</p>
                  <p className="text-stone-500 text-sm mt-2">Field operation and device overview</p>
                </div>
              </div>

              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}
              ></div>
            </div>

            <div className="p-8 border-t border-amber-900/30">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <h4 className="text-amber-600 font-semibold mb-2">Real Field Conditions</h4>
                  <p className="text-stone-400 text-sm">Actual deployment scenarios</p>
                </div>
                <div>
                  <h4 className="text-amber-600 font-semibold mb-2">Operator Techniques</h4>
                  <p className="text-stone-400 text-sm">Professional usage methods</p>
                </div>
                <div>
                  <h4 className="text-amber-600 font-semibold mb-2">Device Features</h4>
                  <p className="text-stone-400 text-sm">Comprehensive overview</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
