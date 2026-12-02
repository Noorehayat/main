import { useState } from 'react';
import { Mail, Phone, User, MessageSquare, CheckCircle } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log('Form submitted:', formData);
    
    setIsSubmitting(false);
    setIsSuccess(true);

    // Reset form
    setFormData({ name: '', email: '', phone: '', message: '' });

    // Hide success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl text-[#4A2F1F] mb-4">Get In Touch</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Have questions or want to learn more about our work? We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Contact Form */}
          <div className="bg-[#FFF3EA] rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl text-[#4A2F1F] mb-6">Send us a message</h3>
            
            {isSuccess && (
              <div className="mb-6 bg-green-50 border-2 border-green-500 rounded-lg p-4 flex items-center gap-3">
                <CheckCircle className="text-green-500" size={24} />
                <p className="text-green-700">
                  Thank you for your message! We'll get back to you soon.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name Field */}
              <div>
                <label className="block text-sm mb-2 text-[#4A2F1F]">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA6B8] bg-white"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm mb-2 text-[#4A2F1F]">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA6B8] bg-white"
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div>
                <label className="block text-sm mb-2 text-[#4A2F1F]">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+92 XXX XXXXXXX"
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA6B8] bg-white"
                  />
                </div>
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-sm mb-2 text-[#4A2F1F]">
                  Message *
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1FA6B8] bg-white resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#D4A017] text-white py-3 rounded-full hover:bg-[#c39315] transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Facebook Page Embed */}
          <div className="h-full min-h-[600px]">
            <div className="bg-[#FFF3EA] rounded-2xl p-4 shadow-lg h-full">
              <h3 className="text-2xl text-[#4A2F1F] mb-4 px-4">Follow Us on Facebook</h3>
              <div className="rounded-xl overflow-hidden h-[calc(100%-4rem)]">
                <iframe
                  src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Ftrustnoorehayat&tabs=timeline&width=500&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId"
                  width="100%"
                  height="100%"
                  style={{ border: 0, overflow: 'hidden' }}
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen={true}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  title="Noor-e-Hayat Trust Facebook Page"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
