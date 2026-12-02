import { Droplets, BookOpen, Home, Building2, HeartHandshake } from 'lucide-react';

interface StatItemProps {
  icon: React.ElementType;
  number: string;
  label: string;
  color: string;
}

function StatItem({ icon: Icon, number, label, color }: StatItemProps) {
  return (
    <div className="group relative">
      <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full">
        {/* Icon */}
        <div className={`${color} w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="text-white" size={32} />
        </div>
        
        {/* Number */}
        <div className="text-center mb-3">
          <span className="text-4xl md:text-5xl font-bold text-[#4A2F1F] block mb-1">
            {number}
          </span>
        </div>
        
        {/* Label */}
        <p className="text-gray-600 text-center text-sm md:text-base font-medium px-2">
          {label}
        </p>
        
        {/* Decorative element */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl`}></div>
      </div>
    </div>
  );
}

export function ImpactStatistics() {
  const stats = [
    {
      icon: Droplets,
      number: "9500+",
      label: "People with Clean Water",
      color: "bg-[#1FA6B8]"
    },
    {
      icon: BookOpen,
      number: "700+",
      label: "Students Educated",
      color: "bg-[#D4A017]"
    },
    {
      icon: Home,
      number: "40",
      label: "Orphans Sheltered",
      color: "bg-[#C14F1A]"
    },
    {
      icon: Building2,
      number: "7000+",
      label: "Lives Touched by Centers",
      color: "bg-[#1FA6B8]"
    },
    {
      icon: HeartHandshake,
      number: "36000+",
      label: "Lives in Emergency Relief",
      color: "bg-[#D4A017]"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#FFF3EA] via-white to-[#FFF3EA] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#1FA6B8] opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4A017] opacity-5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="bg-[#1FA6B8]/10 text-[#1FA6B8] px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide">
              Our Journey
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#4A2F1F] mb-4">
            Our Impact Till Date
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Together, we're transforming lives and building hope across communities in need
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <StatItem key={index} {...stat} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-700 mb-6 text-lg">
            Every contribution makes a difference. Join us in our mission.
          </p>
          <button 
            onClick={() => document.getElementById('donate')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-[#1FA6B8] to-[#178a9a] text-white px-10 py-4 rounded-full hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-semibold text-lg"
          >
            Support Our Work
          </button>
        </div>
      </div>
    </section>
  );
}
