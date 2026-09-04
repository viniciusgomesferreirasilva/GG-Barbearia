import React, { useState } from 'react';
import { Camera, Eye, X } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/barberData';

export const GallerySection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="espaco" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#0c0c0f] relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18181b] border border-[#d4af37]/30 text-[#d4af37] text-xs font-semibold uppercase tracking-widest mb-4">
            <Camera className="w-3.5 h-3.5" />
            <span>Nossa Atmosfera</span>
          </div>

          <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-[#fafafa] tracking-tight mb-4">
            O AMBIENTE & A ARTE DA{' '}
            <span className="gold-gradient-text font-serif-luxury italic font-normal">
              GG Barbearia
            </span>
          </h2>

          <p className="font-sans-body text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
            Um refúgio clássico e moderno em Santana de Parnaíba. Iluminação quente, poltronas confortáveis e ferramentas de alta precisão.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_IMAGES.map((img, index) => (
            <div
              key={index}
              onClick={() => setSelectedImage(img.url)}
              className="group relative h-64 sm:h-72 rounded-xl overflow-hidden cursor-pointer border border-[#222228] bg-[#141418]"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 contrast-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Hover Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#d4af37] mb-1">
                  {img.category}
                </span>
                <h3 className="font-display text-base font-bold text-[#fafafa] flex items-center justify-between">
                  <span>{img.title}</span>
                  <Eye className="w-4 h-4 text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <div className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-xl border border-[#d4af37]/40 shadow-2xl">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/70 text-white hover:text-[#d4af37] flex items-center justify-center transition-colors"
              aria-label="Fechar visualização"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedImage}
              alt="Visualização ampliada GG Barbearia"
              className="w-full h-full object-contain max-h-[80vh]"
            />
          </div>
        </div>
      )}
    </section>
  );
};
