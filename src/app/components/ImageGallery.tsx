import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react';
import {
  Dialog,
  DialogContent,
} from '@/app/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';

interface GalleryGroup {
  id: string;
  caption: string;
  images: string[];
}

const galleryGroups: GalleryGroup[] = [
  {
    id: "disaster-relief",
    caption: "Disaster relief and rehabilitation",
    images: [
      "https://webtops.dev/noorehayat/1/img-1-1.png",
      "https://webtops.dev/noorehayat/1/img-1-2.png"
    ]
  },
  {
    id: "education",
    caption: "Education and training centres",
    images: Array.from({ length: 14 }, (_, i) => 
      `https://webtops.dev/noorehayat/2/img-2-${i + 1}.png`
    )
  },
  {
    id: "religious",
    caption: "Religious centres",
    images: Array.from({ length: 4 }, (_, i) => 
      `https://webtops.dev/noorehayat/3/img-3-${i + 1}.png`
    )
  },
  {
    id: "water",
    caption: "Water and sanitation",
    images: Array.from({ length: 5 }, (_, i) => 
      `https://webtops.dev/noorehayat/4/img-4-${i + 1}.png`
    )
  },
  {
    id: "other-relief",
    caption: "Other relief work",
    images: Array.from({ length: 4 }, (_, i) => 
      `https://webtops.dev/noorehayat/5/img-5-${i + 1}.png`
    )
  }
];

interface ImageGridProps {
  images: string[];
  onImageClick: (index: number) => void;
}

function ImageGrid({ images, onImageClick }: ImageGridProps) {
  const [loadAll, setLoadAll] = useState(false);
  const displayImages = loadAll ? images : images.slice(0, 6);
  const hasMore = images.length > 6;

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {displayImages.map((image, index) => (
          <div
            key={index}
            onClick={() => onImageClick(index)}
            className="relative aspect-square rounded-lg overflow-hidden cursor-pointer group shadow-md hover:shadow-xl transition-all duration-300"
          >
            <img
              src={image}
              alt={`Gallery image ${index + 1}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
              <ImageIcon className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={32} />
            </div>
          </div>
        ))}
      </div>
      
      {hasMore && !loadAll && (
        <div className="text-center mt-8">
          <button
            onClick={() => setLoadAll(true)}
            className="bg-[#1FA6B8] text-white px-8 py-3 rounded-full hover:bg-[#178a9a] transition-colors shadow-lg hover:shadow-xl"
          >
            Load More ({images.length - 6} more images)
          </button>
        </div>
      )}
    </div>
  );
}

export function ImageGallery() {
  const [selectedGroup, setSelectedGroup] = useState<string>(galleryGroups[0].id);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const currentGroup = galleryGroups.find(g => g.id === selectedGroup) || galleryGroups[0];

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const goToPrevious = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? currentGroup.images.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) => 
      prev === currentGroup.images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="py-16 bg-[#FFF3EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <span className="bg-[#D4A017]/10 text-[#D4A017] px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide">
              Our Work
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#4A2F1F] mb-4">
            Gallery
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Witness the transformation and impact we're creating in communities across Pakistan
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={selectedGroup} onValueChange={setSelectedGroup} className="w-full">
          <div className="w-full overflow-x-auto mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <TabsList className="inline-flex md:flex md:flex-wrap md:justify-center bg-white rounded-xl shadow-md p-2 gap-2 h-auto min-w-full md:min-w-0 md:w-full">
              {galleryGroups.map((group) => (
                <TabsTrigger
                  key={group.id}
                  value={group.id}
                  className="whitespace-nowrap flex-shrink-0 md:flex-1 md:min-w-[140px] data-[state=active]:bg-[#1FA6B8] data-[state=active]:text-white rounded-lg px-3 py-2 md:px-4 md:py-3 text-xs md:text-sm font-medium transition-all"
                >
                  {group.caption}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {galleryGroups.map((group) => (
            <TabsContent key={group.id} value={group.id} className="mt-8">
              <ImageGrid
                images={group.images}
                onImageClick={openLightbox}
              />
            </TabsContent>
          ))}
        </Tabs>

        {/* Lightbox Modal */}
        <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
          <DialogContent className="max-w-[95vw] md:max-w-5xl h-[90vh] p-0 bg-black/95 border-none">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Close Button */}
              <button
                onClick={() => setLightboxOpen(false)}
                className="absolute top-4 right-4 z-50 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
              >
                <X size={24} />
              </button>

              {/* Previous Button */}
              <button
                onClick={goToPrevious}
                className="absolute left-4 z-50 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors"
              >
                <ChevronLeft size={32} />
              </button>

              {/* Image */}
              <div className="w-full h-full flex items-center justify-center p-4 md:p-12">
                <img
                  src={currentGroup.images[currentImageIndex]}
                  alt={`${currentGroup.caption} - Image ${currentImageIndex + 1}`}
                  className="max-w-full max-h-full object-contain"
                />
              </div>

              {/* Next Button */}
              <button
                onClick={goToNext}
                className="absolute right-4 z-50 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-colors"
              >
                <ChevronRight size={32} />
              </button>

              {/* Image Counter */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm">
                {currentImageIndex + 1} / {currentGroup.images.length}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
