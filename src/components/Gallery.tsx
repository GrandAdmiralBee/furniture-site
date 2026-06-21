import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import divanKrutoy from '../assets/images/диван-крутой.png';
import kreslo from '../assets/images/кресло.png';
import sofa from '../assets/images/софа.png';
import divan from '../assets/images/диван.png';

const galleryImages = [
  divanKrutoy,
  kreslo,
  sofa,
  divan,
  "https://placehold.co/800x600/1c1917/bfa15f?text=УГЛОВОЙ+ДИВАН",
  "https://placehold.co/800x600/1c1917/bfa15f?text=СМЕНА+МЕХАНИЗМА"
];

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const closeLightbox = () => setSelectedImg(null);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 lg:mb-24"
        >
          <div className="flex items-center gap-4 lg:gap-8">
            <h2 className="font-serif text-[28px] lg:text-[56px] text-emerald-950 whitespace-nowrap">Примеры работ</h2>
            <div className="h-[1px] bg-gold/30 flex-1"></div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {galleryImages.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1 }}
              className="aspect-[4/3] overflow-hidden rounded-sm cursor-pointer relative group"
              onClick={() => setSelectedImg(src)}
            >
              <img 
                src={src} 
                alt={`Пример работы ${idx + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-emerald-950/0 group-hover:bg-emerald-950/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <button 
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-stone-400 hover:text-white transition-colors"
              aria-label="Закрыть"
            >
              <X size={40} strokeWidth={1} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              src={selectedImg}
              alt="Увеличенное фото"
              className="max-w-full max-h-[90vh] object-contain rounded-sm shadow-2xl"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
