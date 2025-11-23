import { Boxes, Mountain, Battery, Package, Target, Award, GraduationCap } from 'lucide-react';

export default function AdvantagesSection() {
  const advantages = [
    {
      icon: Boxes,
      title: 'Universal Transformer Design',
      description: 'Collapsible for easy transport. Compact transport dimensions: 550×110×200 mm, fitting into specialized carrying systems.'
    },
    {
      icon: Mountain,
      title: 'Environmental Adaptability',
      description: 'Effective in all soil types from swampy to rocky terrain, operational in water and under snow. Proven performance in extreme conditions.'
    },
    {
      icon: Battery,
      title: 'Power & Autonomy',
      description: 'Built-in battery provides up to 8 hours of continuous operation. Can be operated while charging via power bank for extended missions.'
    },
    {
      icon: Package,
      title: 'Complete Kit',
      description: 'Supplied in a specialized shock-resistant wheeled case and a tactical fabric backpack with MOLLE system for field deployment.'
    },
    {
      icon: Target,
      title: 'Precision Ground Balance',
      description: 'Manual adjustment of receiver-transmitter signals allows for the most accurate rejection of mineralized soil interference.'
    },
    {
      icon: Award,
      title: 'Certification',
      description: 'All devices are fully certified and extensively tested by EOD specialists in real field conditions across Ukraine.'
    },
    {
      icon: GraduationCap,
      title: 'Professional Training',
      description: 'Comprehensive training conducted using the "show-and-tell" principle, ensuring operators achieve full operational proficiency.'
    }
  ];

  return (
    <section id="advantages" className="py-24 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-50 mb-6">
            Core Advantages and Features
          </h2>
          <p className="text-stone-400 text-xl max-w-3xl mx-auto">
            Built for professionals, tested in the field, trusted by specialists
          </p>
          <div className="w-24 h-1 bg-amber-600 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-stone-800 to-stone-900 border border-amber-900/30 rounded-xl p-8 hover:border-amber-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-900/20 hover:-translate-y-1"
            >
              <div className="bg-amber-900/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-600/30 transition-colors">
                <advantage.icon className="w-8 h-8 text-amber-600" strokeWidth={1.5} />
              </div>

              <h3 className="text-xl font-bold text-amber-50 mb-3">
                {advantage.title}
              </h3>

              <p className="text-stone-400 leading-relaxed">
                {advantage.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-emerald-900/30 via-amber-900/30 to-red-900/30 border border-amber-900/50 rounded-xl p-10 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-amber-50 mb-4">
            Why EOD Specialists Choose TERRA-VD
          </h3>
          <p className="text-stone-300 text-lg max-w-4xl mx-auto leading-relaxed">
            Our equipment combines cutting-edge detection technology with rugged reliability, designed specifically
            for the challenging conditions faced by Ukrainian demining teams. Every feature is purpose-built based on
            direct feedback from specialists working on the frontlines of humanitarian demining operations.
          </p>
        </div>
      </div>
    </section>
  );
}
