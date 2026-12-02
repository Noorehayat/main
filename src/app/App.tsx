import { Navbar } from '@/app/components/Navbar';
import { DonationWidget } from '@/app/components/DonationWidget';
import { HeroSlider } from '@/app/components/HeroSlider';
import { ImpactCard } from '@/app/components/ImpactCard';
import { ImpactStatistics } from '@/app/components/ImpactStatistics';
import { TrusteeCard } from '@/app/components/TrusteeCard';
import { ContactForm } from '@/app/components/ContactForm';
import { ImageGallery } from '@/app/components/ImageGallery';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/app/components/ui/carousel';
import { Droplets, BookOpen, Home, Building2, HeartHandshake, Mail, Phone, Instagram, Facebook, Linkedin, Youtube, Globe } from 'lucide-react';

export default function App() {
  const impactAreas = [
    {
      title: "Clean Water & Sanitation for Life",
      description: "Access to clean water is fundamental to health, dignity, and survival. Noor-e-Hayat works to reduce water scarcity and prevent waterborne diseases by enabling safe and sustainable drinking water solutions for underserved communities.",
      imageUrl: "/01WaterNsanitation.png",
      icon: Droplets
    },
    {
      title: "Education & Vocational Training",
      description: "Education is a powerful pathway to empowerment and social mobility. Noor-e-Hayat promotes holistic learning by integrating ethical values, religious education, and practical skill development.",
      imageUrl: "/02EducationalVocational.png",
      icon: BookOpen
    },
    {
      title: "Shelter with Dignity and Care",
      description: "Safe shelter and shared spaces are essential to human dignity and social cohesion. Noor-e-Hayat supports the creation of secure living environments that foster belonging, safety, and collective identity.",
      imageUrl: "03Shelter-with-dignity.png",
      icon: Home
    },
    {
      title: "Development of Faith-based Centres",
      description: "Places of worship and community gathering play a vital role in nurturing faith, unity, and social well-being. Noor-e-Hayat supports the development of mosques and community spaces that serve as anchors for spiritual growth.",
      imageUrl: "04Faith-centers.png",
      icon: Building2
    },
    {
      title: "Humanitarian Response & Community Recovery",
      description: "Communities affected by natural disasters often face sudden loss, displacement, and long-term hardship. Noor-e-Hayat is committed to responding with compassion and efficiency during times of crisis.",
      imageUrl: "05Relief.png",
      icon: HeartHandshake
    }
  ];

  const trustees = [
    {
      name: "Rubina Zahid Soomro",
      role: "Founder, trustee",
      description: "Rubina Zahid Soomro is a philanthropist and social worker with nearly 15 years of dedicated service to underserved and vulnerable communities in Pakistan. She is the Founder of Noor-e-Hayat Trust."
    },
    {
      name: "Mairaj Ahmed Soomro",
      role: "Co-founder, trustee",
      description: "Mairaj Ahmed Soomro is a multidisciplinary professional with over 17 years of experience spanning filmmaking, fashion, culinary arts, and creative industries. As Trustee and Co-Founder, he guides the organization's strategic direction."
    },
    {
      name: "Marvi Soomro",
      role: "Trustee",
      description: "Marvi Soomro is an early childhood educator with around 8 years of teaching experience, passionate about child-centered and creative learning that supports holistic development."
    },
    {
      name: "Mariam Agha Abid",
      role: "Trustee",
      description: "Marium Agha holds a Master's degree in Design Marketing & Merchandising with over 15 years of experience in education and mentoring, focusing on communication skills and personal development."
    },
    {
      name: "Sarah Ejaz Ahmed",
      role: "Trustee",
      description: "Sarah has a Master in Development Studies from University of Melbourne with over 10 years of experience working in human rights, peacebuilding and post-conflict transformation."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFF3EA]">
      <Navbar />

      {/* Hero Section with Slider */}
      <HeroSlider />

      {/* Impact Focus Section */}
      <section id="impact" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-[#4A2F1F] mb-4">Our Impact Focus</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              We work across five key areas to create lasting change in underserved communities.
            </p>
          </div>

          {/* Desktop: Show all 5 cards */}
          <div className="hidden md:grid md:grid-cols-5 gap-6">
            {impactAreas.map((area, index) => (
              <ImpactCard key={index} {...area} />
            ))}
          </div>

          {/* Mobile: Show carousel */}
          <div className="md:hidden relative">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full px-12"
            >
              <CarouselContent>
                {impactAreas.map((area, index) => (
                  <CarouselItem key={index}>
                    <ImpactCard {...area} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-2 bg-[#1FA6B8]/80 text-white hover:bg-[#1FA6B8] border-none w-9 h-9" />
              <CarouselNext className="-right-2 bg-[#1FA6B8]/80 text-white hover:bg-[#1FA6B8] border-none w-9 h-9" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Impact Statistics Section */}
      <ImpactStatistics />

      {/* Donate Section with Bank Details */}
      <section id="donate" className="py-16 bg-[#FFF3EA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-[#4A2F1F] mb-4">Support Our Mission</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Your generous contribution helps us continue serving underserved communities with dignity and care.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h3 className="text-2xl text-[#4A2F1F] mb-2">Bank Transfer Details</h3>
                <p className="text-gray-600">Please use the following details to make your donation</p>
              </div>

              <div className="bg-[#FFF3EA] rounded-xl p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Bank Name</p>
                    <p className="text-[#4A2F1F] font-semibold">Meezan Bank</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Account Title</p>
                    <p className="text-[#4A2F1F] font-semibold">NOOR-E-HAYAT TRUST</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Account Number</p>
                    <p className="text-[#4A2F1F] font-semibold">0114578698</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">IBAN</p>
                    <p className="text-[#4A2F1F] font-semibold text-sm md:text-base">PK44MEZN0010520114578698</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg md:col-span-2">
                    <p className="text-sm text-gray-600 mb-1">Branch Code</p>
                    <p className="text-[#4A2F1F] font-semibold">1052</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#1FA6B8] to-[#178a9a] rounded-xl p-6 text-white text-center">
                <p className="text-lg mb-2">Online payment gateway coming soon</p>
                <p className="text-white/90 text-sm">For now, please use the bank transfer details above</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl text-[#4A2F1F] mb-4">Vision</h2>
              <p className="text-gray-700 leading-relaxed">
                A society where every life is nurtured, protected, and empowered to flourish with dignity.
              </p>
            </div>
            <div>
              <h2 className="text-3xl text-[#4A2F1F] mb-4">Mission</h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <span className="text-[#D4A017] mt-1">•</span>
                  <span>To improve quality of life for underserved communities across Sindh by providing sustainable access to clean water, sanitation, and safe living spaces.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#D4A017] mt-1">•</span>
                  <span>To empower communities through integrated education that combines Islamic values and vocational skills for dignified livelihoods.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#D4A017] mt-1">•</span>
                  <span>To support vulnerable populations by constructing shelter homes and religious centres that serve as spaces of safety, learning, and community cohesion.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#D4A017] mt-1">•</span>
                  <span>To respond effectively to emergencies by delivering timely disaster relief, recovery, and rehabilitation.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About & Founder Section */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 ">
              <img 
                src="/founder.jpg"
                alt="Founder"
                className="rounded-2xl shadow-2xl w-full h-[600px] object-cover object-top"
              />
            </div>
            
            <div className="order-1 md:order-2">
              <h2 className="text-3xl text-[#4A2F1F] mb-4">A Legacy of Service</h2>
              <div className="border-l-4 border-[#D4A017] pl-6 mb-6">
                <p className="text-lg italic text-gray-700 mb-2">
                  "Noor-e-Hayat is not merely an organization to me; it is the continuation of a life devoted to service."
                </p>
                <p className="text-[#C14F1A]">— Rubina Zahid Soomro, Founder</p>
              </div>
              
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Born on the land of Sindh—the land of Sufi saints—my journeys across the province opened my eyes to the deep deprivation in which so many of our people live. Walking alongside families, listening to their struggles, sharing their grief, and witnessing their extraordinary resilience humbled me in ways words cannot fully capture.
                </p>
                <p>
                  With the love and support of my family and friends, the first seed of Noor-e-Hayat was sown in 2010 with the installation of a single hand pump in Tharparkar. What began as a small act of service has since grown into multiple initiatives across education, vocational training, and livelihoods—reaching communities across Sindh.
                </p>
                <p>
                  Guided by Islamic values of compassion, integrity, and service to humanity, I hold a deep belief in the power of philanthropy and altruism to uplift communities with dignity.
                </p>
              </div>
            </div>
          </div>

          {/* About Noor-e-Hayat Trust */}
          <div className="mt-16 bg-[#FFF3EA] rounded-2xl p-8">
            <h2 className="text-3xl text-[#4A2F1F] mb-6">About Noor-e-Hayat Trust</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Noor-e-Hayat Trust is a registered non-profit under the Sindh Trusts Act 2020, formally active since November 2025. Inspired by the belief that service to humanity is a sacred responsibility, the organization is rooted in the values of compassion, dignity, and care.
              </p>
              <p>
                The name <span className="text-[#C14F1A] font-semibold">Noor-e-Hayat</span>, meaning <em>"the divine light of life"</em>, reflects our guiding philosophy: to be a source of hope where hardship persists and a steady presence where support is scarce. Our work is driven by the principles of equity, social responsibility, and collective well-being, with a deep respect for cultural and spiritual values.
              </p>
              <p>
                At Noor-e-Hayat, we believe lasting change begins with people and communities themselves. By working alongside families, local leaders, and partners, we strive to nurture resilience, restore dignity, and empower individuals to shape a more secure and hopeful future for generations to come.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trustees Section */}
      <section id="trustees" className="py-16 bg-[#FFF3EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-[#4A2F1F] mb-4">Our Trustees</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Dedicated individuals committed to serving humanity with compassion and integrity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {trustees.map((trustee, index) => (
              <TrusteeCard key={index} {...trustee} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <ContactForm />

      {/* Image Gallery Section */}
      <ImageGallery />

      {/* Partners Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-[#4A2F1F] mb-4">Our Partners & Support</h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Working together with dedicated partners and making it easy for you to contribute.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Partner 1 */}
            <a 
              href="https://webtops.cloud" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-[#1FA6B8] flex items-center justify-center group"
            >
              <img 
                src="/partner1.png" 
                alt="Partner 1" 
                className="w-full h-auto max-h-20 object-contain group-hover:grayscale-0 transition-all duration-300"
              />
            </a>

            {/* Partner 2 */}
            <a 
              href="https://www.instagram.com/orangeheadproductions" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-[#1FA6B8] flex items-center justify-center group"
            >
              <img 
                src="/partner2.png" 
                alt="Partner 2" 
                className="w-full h-auto max-h-20 object-contain group-hover:grayscale-0 transition-all duration-300"
              />
            </a>

            {/* Partner 3 */}
            <a 
              href="https://www.instagram.com/arcsmen_design_lab" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-[#1FA6B8] flex items-center justify-center group"
            >
              <img 
                src="/partner3.png" 
                alt="Partner 3" 
                className="w-full h-auto max-h-20 object-contain group-hover:grayscale-0 transition-all duration-300"
              />
            </a>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/923396667646"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20BA5A] transition-all duration-300 hover:scale-110 group"
        aria-label="Contact us on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-7 h-7"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        <span className="absolute bottom-full right-0 mb-2 bg-gray-800 text-white text-xs px-3 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Chat with us
        </span>
      </a>

      {/* Footer */}
      <footer id="contact" className="bg-[#4A2F1F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Contact Info */}
            <div>
              <h3 className="text-xl mb-4 text-[#D4A017]">Contact Us</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="text-[#1FA6B8]" size={20} />
                  <a href="mailto:trust.noorehayat@gmail.com" className="text-sm hover:text-[#D4A017]">
                    trust.noorehayat@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-[#1FA6B8]" size={20} />
                  <a href="tel:+923396667646" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-[#D4A017]">
                    +92 339 6667646
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="text-[#1FA6B8]" size={20} />
                  <a href="https://noorehayat.org" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-[#D4A017]">
                    noorehayat.org
                  </a>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-xl mb-4 text-[#D4A017]">Follow Us</h3>
              <div className="flex gap-4">
                <a 
                  href="https://www.instagram.com/trustnoorehayat" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#1FA6B8] p-3 rounded-full hover:bg-[#178a9a] transition-colors"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href="https://www.facebook.com/trustnoorehayat" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#1FA6B8] p-3 rounded-full hover:bg-[#178a9a] transition-colors"
                >
                  <Facebook size={20} />
                </a>
                <a 
                  href="https://www.linkedin.com/company/trustnoorehayat/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#1FA6B8] p-3 rounded-full hover:bg-[#178a9a] transition-colors"
                >
                  <Linkedin size={20} />
                </a>
                <a 
                  href="https://www.youtube.com/@TrustNooreHayat" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#1FA6B8] p-3 rounded-full hover:bg-[#178a9a] transition-colors"
                >
                  <Youtube size={20} />
                </a>
              </div>
            </div>

            {/* Bank Details */}
            <div>
              <h3 className="text-xl mb-4 text-[#D4A017]">Quick Donate</h3>
              <div className="text-sm space-y-2">
                <p className="text-gray-300">Bank: Meezan Bank</p>
                <p className="text-gray-300">IBAN: PK44MEZN0010520114578698</p>
                <button 
                  onClick={() => document.getElementById('donate')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-3 bg-[#D4A017] text-white px-6 py-2 rounded-full hover:bg-[#c39315] transition-colors inline-block"
                >
                  View Full Details
                </button>
              </div>
            </div>
          </div>

          {/* Legal */}
          <div className="border-t border-white/20 pt-8 text-center text-sm text-gray-300">
            <p>
              Noor-e-Hayat Trust is a registered non-profit under the Sindh Trusts Act 2020.
            </p>
            <p className="mt-2">
              © {new Date().getFullYear()} Noor-e-Hayat Trust. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}