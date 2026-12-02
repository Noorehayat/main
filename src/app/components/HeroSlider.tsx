import Slider from 'react-slick';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SlideData {
  imageUrl: string;
  headline: string;
  subhead: string;
  buttonText: string;
}

function NextArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 md:p-3 transition-all duration-300 group"
      aria-label="Next slide"
    >
      <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:scale-110 transition-transform" />
    </button>
  );
}

function PrevArrow(props: any) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 md:p-3 transition-all duration-300 group"
      aria-label="Previous slide"
    >
      <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:scale-110 transition-transform" />
    </button>
  );
}

export function HeroSlider() {
  const slides: SlideData[] = [
    {
      imageUrl: 'https://images.unsplash.com/photo-1761666507437-9fb5a6ef7b0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxodW1hbml0YXJpYW4lMjBhaWQlMjB3YXRlcnxlbnwxfHx8fDE3Njg3NzYwMDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      headline: 'Nurturing Lives, Empowering Communities.',
      subhead: 'Join us in providing clean water, education, and shelter to the underserved across Sindh and Pakistan.',
      buttonText: 'See Our Work'
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1617080090911-91409e3496ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBoZWxwaW5nJTIwaGFuZHN8ZW58MXx8fHwxNzY4NzE0NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      headline: 'Building Stronger Communities Together.',
      subhead: 'Support our mission to create lasting impact through sustainable development and community empowerment.',
      buttonText: 'Our Impact'
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1767356326735-2da0a10cf1f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBjaGlsZHJlbiUyMGxlYXJuaW5nfGVufDF8fHx8MTc2ODY4MDMwOXww&ixlib=rb-4.1.0&q=80&w=1080',
      headline: 'Education for a Brighter Tomorrow.',
      subhead: 'Empowering the next generation through integrated education combining Islamic values and practical skills.',
      buttonText: 'Learn More'
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true,
    cssEase: 'ease-in-out',
    pauseOnHover: true,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen min-h-[600px]">
      <Slider {...settings} className="h-full hero-slider">
        {slides.map((slide, index) => (
          <div key={index} className="h-screen min-h-[600px]">
            <div className="relative h-screen min-h-[600px] flex items-center">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.imageUrl})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#4A2F1F]/95 via-[#4A2F1F]/70 to-transparent"></div>
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="flex items-center justify-center">
                  {/* Text Content */}
                  <div className="text-white space-y-6 text-center max-w-3xl">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl">
                      {slide.headline}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90">
                      {slide.subhead}
                    </p>
                    <button 
                      onClick={() => scrollToSection('impact')}
                      className="bg-[#D4A017] text-white px-8 py-3 rounded-full hover:bg-[#c39315] transition-colors text-lg inline-flex items-center gap-2"
                    >
                      {slide.buttonText}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      <style>{`
        .hero-slider .slick-dots {
          bottom: 30px;
        }
        
        .hero-slider .slick-dots li button:before {
          font-size: 12px;
          color: white;
          opacity: 0.5;
        }
        
        .hero-slider .slick-dots li.slick-active button:before {
          color: #D4A017;
          }
        }
      `}</style>
    </section>
  );
}
