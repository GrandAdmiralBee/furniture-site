import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CopyPhoneButton from './CopyPhoneButton';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Услуги', href: '#services' },
    { name: 'Материалы', href: '#materials' },
    { name: 'Примеры работ', href: '#gallery' },
    { name: 'Как работаем', href: '#workflow' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed w-full top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gold/30">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-20">
        <div className="flex justify-between h-[70px] lg:h-[120px] items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <span className="font-logo text-[18px] lg:text-[32px] font-bold text-emerald-950 tracking-[-1px] uppercase">
              Ре-<span className="text-gold">Форма</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 gap-2 lg:gap-4 lg:space-x-12">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-charcoal/70 hover:text-gold transition-colors font-sans text-[10px] lg:text-[13px] font-semibold uppercase tracking-[1px]"
              >
                {link.name}
              </a>
            ))}
            <div className="flex flex-col items-center ml-2 lg:ml-4 gap-1">
              <span className="text-[10px] text-charcoal/60 font-semibold leading-none uppercase tracking-[0.5px]">Мастер Александр</span>
              <CopyPhoneButton className="btn-gold h-[40px] px-6 text-[12px]" />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-charcoal hover:text-gold p-2"
              aria-label="Главное меню"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-stone-50 border-t border-stone-200 overflow-hidden"
          >
            <div className="px-4 pt-2 mb-6 space-y-1">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className="block px-3 py-4 text-base font-medium text-charcoal hover:text-gold border-b border-stone-100"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 pb-2 text-center flex flex-col items-center gap-2">
                <span className="text-[14px] text-charcoal/70 font-semibold uppercase tracking-[0.5px]">Мастер Александр</span>
                <CopyPhoneButton onClick={() => setIsOpen(false)} className="w-[80%] mx-auto btn-gold h-[50px]" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
