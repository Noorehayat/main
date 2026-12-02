import { useState } from 'react';
import { LucideIcon, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/app/components/ui/dialog';

interface ImpactCardProps {
  title: string;
  description: string;
  imageUrl: string;
  icon: LucideIcon;
}

const detailedContent: Record<string, { sections: { heading: string; content: string }[]; initiatives: string[] }> = {
  "Clean Water & Sanitation for Life": {
    sections: [
      {
        heading: "Why It Matters",
        content: "Over 21 million people in Pakistan lack access to safe drinking water, and inadequate sanitation is a leading cause of preventable disease and child mortality. For communities already facing poverty, the burden of illness compounds existing vulnerabilities."
      },
      {
        heading: "Our Approach",
        content: "We install hand pumps, solar-powered tube wells, and filtration systems in areas facing extreme water scarcity. Each project is designed with sustainability in mind—community ownership, easy maintenance, and long-term functionality."
      },
      {
        heading: "Impact So Far",
        content: "Since 2010, Noor-e-Hayat has installed water systems across multiple districts in Sindh, with a particular focus on Tharparkar and Umerkot—regions where water scarcity defines daily survival. Families now have access to clean water within their own communities, reducing illness and freeing children (especially girls) to attend school instead of walking miles to fetch water."
      }
    ],
    initiatives: [
      "Installation of solar-powered tube wells",
      "Community-managed hand pumps",
      "Household water filtration systems",
      "Sanitation awareness programs"
    ]
  },
  "Education & Vocational Training": {
    sections: [
      {
        heading: "Why It Matters",
        content: "Education is not just about literacy—it's about empowerment, economic independence, and the confidence to shape one's future. In underserved communities, lack of access to quality education perpetuates cycles of poverty."
      },
      {
        heading: "Our Approach",
        content: "We integrate Islamic education with modern literacy and vocational skills training. This includes support for Madaris (religious schools), provision of educational materials, and skill development programs that enable youth and women to earn dignified livelihoods."
      },
      {
        heading: "Our Vision",
        content: "We envision learning environments that nurture both spiritual and worldly knowledge—where children can recite the Quran and also gain the tools to support their families with dignity."
      }
    ],
    initiatives: [
      "Support for Madaris and religious schools",
      "Vocational training in tailoring, embroidery, and handicrafts",
      "Distribution of educational supplies and uniforms",
      "Scholarship programs for underprivileged students",
      "Computer and digital literacy programs"
    ]
  },
  "Shelter with Dignity and Care": {
    sections: [
      {
        heading: "Why It Matters",
        content: "Safe and dignified housing is a basic human right. Yet many communities lack secure shelter, living in structures that cannot withstand harsh weather or seasonal flooding. This insecurity affects not only physical safety but also mental well-being and social cohesion."
      },
      {
        heading: "Our Approach",
        content: "We construct and rehabilitate homes, community shelters, and shared spaces that provide safety and foster belonging. Each project is carried out with respect for local culture and in consultation with community members."
      },
      {
        heading: "Long-term Impact",
        content: "Beyond providing physical shelter, these spaces become centers of community life—places where people gather, children learn, and families feel rooted and secure."
      }
    ],
    initiatives: [
      "Construction of family homes for displaced communities",
      "Community shelter rehabilitation",
      "Emergency housing for disaster-affected families",
      "Safe spaces for women and children"
    ]
  },
  "Development of Faith-based Centres": {
    sections: [
      {
        heading: "Why It Matters",
        content: "Mosques and religious centers are more than places of prayer—they are hubs of learning, spiritual guidance, and social support. In many rural areas, these spaces serve as the only communal infrastructure available to residents."
      },
      {
        heading: "Our Approach",
        content: "We support the construction and maintenance of mosques, madaris, and community religious centers that serve as anchors for faith and social unity. These spaces are designed to be inclusive, accessible, and sustainable."
      },
      {
        heading: "Community Benefit",
        content: "These centers provide a place for worship, Quranic education, and community gatherings—strengthening spiritual bonds and reinforcing shared values of compassion, justice, and care for one another."
      }
    ],
    initiatives: [
      "Mosque construction and renovation",
      "Establishment of Quran learning centers",
      "Support for Imam and religious teacher training",
      "Development of multi-purpose Islamic community centers",
      "Installation of wudu (ablution) facilities"
    ]
  },
  "Humanitarian Response & Community Recovery": {
    sections: [
      {
        heading: "Why It Matters",
        content: "Natural disasters—floods, droughts, earthquakes—strike without warning and devastate entire communities. In Pakistan, where climate vulnerability is rising, the need for rapid, compassionate response is more urgent than ever."
      },
      {
        heading: "Our Approach",
        content: "Noor-e-Hayat mobilizes quickly to provide immediate relief—food, shelter, medical aid, and clean water—followed by long-term recovery support to help families rebuild their lives with dignity."
      },
      {
        heading: "Recent Response",
        content: "During the 2022 Pakistan floods, we responded to communities in Sindh, providing emergency rations, hygiene kits, and temporary shelter. Our work continues as families slowly rebuild, with support for housing reconstruction and livelihood restoration."
      }
    ],
    initiatives: [
      "Emergency food and medical supplies distribution",
      "Temporary shelter and relief camps",
      "Clean water provision in disaster zones",
      "Livelihood recovery programs",
      "Psychosocial support for affected families",
      "Rehabilitation of damaged infrastructure"
    ]
  }
};

export function ImpactCard({ title, description, imageUrl, icon: Icon }: ImpactCardProps) {
  const [open, setOpen] = useState(false);
  const content = detailedContent[title] || { sections: [], initiatives: [] };

  return (
    <>
      <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
        <div className="relative h-56 overflow-hidden flex-shrink-0">
          <img 
            src={imageUrl} 
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-[#1FA6B8] p-3 rounded-full">
            <Icon className="text-white" size={24} />
          </div>
        </div>
        
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl text-[#4A2F1F] mb-3">{title}</h3>
          <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">{description}</p>
          
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <button className="bg-[#D4A017] text-white px-6 py-2 rounded-full hover:bg-[#c39315] transition-colors w-fit">
                Read On
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl text-[#4A2F1F] pr-8">{title}</DialogTitle>
                <DialogDescription className="text-gray-600 mt-2">
                  {description}
                </DialogDescription>
              </DialogHeader>
              
              <div className="mt-6 space-y-6">
                {/* Image */}
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <img 
                    src={imageUrl} 
                    alt={title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Detailed Content Sections */}
                {content.sections.map((section, idx) => (
                  <div key={idx}>
                    <h3 className="text-lg font-semibold text-[#C14F1A] mb-2">{section.heading}</h3>
                    <p className="text-gray-700 leading-relaxed">{section.content}</p>
                  </div>
                ))}

                {/* Key Initiatives */}
                {content.initiatives.length > 0 && (
                  <div className="bg-[#FFF3EA] rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-[#4A2F1F] mb-3">Key Initiatives</h3>
                    <ul className="space-y-2">
                      {content.initiatives.map((initiative, idx) => (
                        <li key={idx} className="flex gap-3 text-gray-700">
                          <span className="text-[#D4A017] mt-1">•</span>
                          <span>{initiative}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Call to Action */}
                <div className="bg-gradient-to-r from-[#1FA6B8] to-[#178a9a] rounded-lg p-6 text-white text-center">
                  <h3 className="text-xl font-semibold mb-2">Make a Difference Today</h3>
                  <p className="mb-4 text-white/90">Your support helps us continue this vital work</p>
                  <button 
                    onClick={() => {
                      setOpen(false);
                      document.getElementById('donate')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-[#D4A017] text-white px-8 py-3 rounded-full hover:bg-[#c39315] transition-colors"
                  >
                    DONATE NOW
                  </button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </>
  );
}
