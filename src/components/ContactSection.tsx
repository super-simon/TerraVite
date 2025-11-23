import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { useState, FormEvent } from 'react';

interface ContactSectionProps {
  showForm?: boolean;
}

export default function ContactSection({ showForm = true }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-50 mb-6">
            Contact the Manufacturer
          </h2>
          <p className="text-stone-400 text-xl max-w-3xl mx-auto">
            Get in touch with us for inquiries, quotes, or technical information
          </p>
          <div className="w-24 h-1 bg-amber-600 mx-auto mt-6"></div>
        </div>

        <div className={`${showForm ? 'grid lg:grid-cols-2 gap-12' : 'max-w-2xl mx-auto'}`}>
          <div className={showForm ? '' : 'hidden'}>
            <div className="bg-gradient-to-br from-stone-800 to-stone-900 border border-amber-900/30 rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-amber-50 mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-amber-900/20 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-50 mb-1">Address</h4>
                    <p className="text-stone-400">34 Mariupolska Str.</p>
                    <p className="text-stone-400">Mykolaiv, Mykolaiv region</p>
                    <p className="text-stone-400">54001, Ukraine</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-amber-900/20 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-50 mb-1">Phone Numbers</h4>
                    <a href="tel:+380679606747" className="text-stone-400 hover:text-amber-500 transition-colors block">
                      067-960-67-47
                    </a>
                    <a href="tel:+380939776950" className="text-stone-400 hover:text-amber-500 transition-colors block">
                      093-977-69-50
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-amber-900/20 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-50 mb-1">Email</h4>
                    <a href="mailto:contact@terra-vd.ua" className="text-stone-400 hover:text-amber-500 transition-colors">
                      contact@terra-vd.ua
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-stone-800 to-stone-900 border border-amber-900/30 rounded-xl p-8">
              <h3 className="text-xl font-bold text-amber-50 mb-4">Manufacturer Details</h3>
              <div className="space-y-2 text-stone-400">
                <p><span className="text-amber-600 font-semibold">Company:</span> Limited Liability Company "TERRA-Д"</p>
                <p><span className="text-amber-600 font-semibold">USREOU Code:</span> 42575109</p>
              </div>
            </div>
          </div>

          <div className={`bg-gradient-to-br from-stone-800 to-stone-900 border border-amber-900/30 rounded-xl p-8 ${!showForm && 'col-span-full'}`}>
            {showForm && <h3 className="text-2xl font-bold text-amber-50 mb-6">Send Inquiry</h3>}

            {showForm ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-stone-300 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-stone-950 border border-stone-700 rounded-lg text-stone-100 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="organization" className="block text-sm font-medium text-stone-300 mb-2">
                  Organization
                </label>
                <input
                  type="text"
                  id="organization"
                  value={formData.organization}
                  onChange={(e) => setFormData({...formData, organization: e.target.value})}
                  className="w-full px-4 py-3 bg-stone-950 border border-stone-700 rounded-lg text-stone-100 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-stone-300 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-stone-950 border border-stone-700 rounded-lg text-stone-100 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-stone-300 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 bg-stone-950 border border-stone-700 rounded-lg text-stone-100 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-300 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 bg-stone-950 border border-stone-700 rounded-lg text-stone-100 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 outline-none transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-red-700 hover:bg-red-600 text-white px-6 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-3"
              >
                <Send className="w-5 h-5" />
                {submitted ? 'Message Sent!' : 'Send Inquiry'}
              </button>

              {submitted && (
                <div className="bg-emerald-900/30 border border-emerald-700/50 rounded-lg p-4 text-center">
                  <p className="text-emerald-400 font-medium">Thank you! We will contact you shortly.</p>
                </div>
              )}
            </form>
            ) : (
              <div className="text-center">
                <p className="text-stone-300 text-lg mb-4">
                  Get in touch with us directly using the contact information below
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 bg-stone-950/50 border border-amber-900/20 rounded-xl overflow-hidden">
          <div className="aspect-[21/9] bg-stone-800 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-amber-600 mx-auto mb-4" />
                <p className="text-stone-400 text-lg">Mykolaiv, Ukraine</p>
                <p className="text-stone-500 text-sm">34 Mariupolska Str.</p>
              </div>
            </div>
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
              }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
