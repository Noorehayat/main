import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-[#4A2F1F] hover:text-[#C14F1A] transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-[#4A2F1F] hover:text-[#C14F1A] transition-colors">
              About Us
            </button>
            <button onClick={() => scrollToSection('impact')} className="text-[#4A2F1F] hover:text-[#C14F1A] transition-colors">
              Our Impact
            </button>
            <button onClick={() => scrollToSection('trustees')} className="text-[#4A2F1F] hover:text-[#C14F1A] transition-colors">
              Trustees
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-[#4A2F1F] hover:text-[#C14F1A] transition-colors">
              Contact
            </button>
            <button 
              onClick={() => scrollToSection('donate')}
              className="bg-[#D4A017] text-white px-6 py-2 rounded-full hover:bg-[#c39315] transition-colors"
            >
              DONATE NOW
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[#4A2F1F] hover:text-[#C14F1A] transition-colors"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex items-center">
            <img src="/logo2.png" alt="Noor-E-Hayat Trust" className="h-28" />
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 text-[#4A2F1F] hover:text-[#C14F1A] transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 text-[#4A2F1F] hover:text-[#C14F1A] transition-colors">
              About Us
            </button>
            <button onClick={() => scrollToSection('impact')} className="block w-full text-left py-2 text-[#4A2F1F] hover:text-[#C14F1A] transition-colors">
              Our Impact
            </button>
            <button onClick={() => scrollToSection('trustees')} className="block w-full text-left py-2 text-[#4A2F1F] hover:text-[#C14F1A] transition-colors">
              Trustees
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-[#4A2F1F] hover:text-[#C14F1A] transition-colors">
              Contact
            </button>
            <button 
              onClick={() => scrollToSection('donate')}
              className="block w-full bg-[#D4A017] text-white px-6 py-2 rounded-full hover:bg-[#c39315] transition-colors text-center"
            >
              DONATE NOW
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
