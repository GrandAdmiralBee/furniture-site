import { motion } from 'motion/react';
import heroSofaImg from '../assets/images/hero-sofa.png';
import CopyPhoneButton from './CopyPhoneButton';

export default function Hero() {
  return (
    <section id="hero" className="relative pt-24 lg:pt-20 min-h-[100svh] lg:min-h-[90vh] flex items-center bg-emerald-950 overflow-hidden">
      {/* Subtle background texture overlay & vector abstract drawing */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <svg width="100%" height="100%" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute object-cover w-full h-full text-gold" preserveAspectRatio="xMidYMid slice">
          <path d="M-100 200 C 300 500 800 -100 1500 300" stroke="currentColor" strokeWidth="2" />
          <path d="M-100 300 C 400 600 900 0 1500 400" stroke="currentColor" strokeWidth="1.5" />
          <path d="M-100 400 C 500 700 1000 100 1500 500" stroke="currentColor" strokeWidth="1" />
          <circle cx="1100" cy="200" r="150" stroke="currentColor" strokeWidth="1" />
          <circle cx="1100" cy="200" r="250" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="300" cy="700" r="300" stroke="currentColor" strokeWidth="0.5" strokeDasharray="10 10" />
          <rect x="150" y="250" width="400" height="400" transform="rotate(45 150 250)" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      {/* Sofa Image Background with responsive fading */}
      <div className="absolute inset-y-0 lg:right-0 w-full lg:w-[65%] z-0 pointer-events-none">
        {/* Mobile: dark gradient mostly at top and bottom, center clearer. Desktop: dark on left, fades to right */}
        <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-emerald-950 via-emerald-950/70 to-emerald-950/30 lg:from-0% lg:via-40% lg:to-100% z-10" />
        <img 
          src={heroSofaImg}
          alt="Green Velvet Sofa Header"
          className="absolute inset-0 w-full h-full object-cover object-[center_70%] lg:object-[20%_center] opacity-40 sm:opacity-60 lg:opacity-80 mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 from-10% lg:from-0% via-transparent via-50% lg:via-20% to-emerald-950/50 z-10" />
      </div>
      
      <div className="max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-20 relative z-10 w-full py-16 lg:py-0 mt-4 lg:mt-0">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-8 pt-4 lg:pt-0"
          >
            <h1 className="font-sans text-[30px] min-[400px]:text-[34px] sm:text-[56px] lg:text-[80px] font-bold text-stone-light leading-[1.1] sm:leading-[1.1] lg:leading-[1.05] mb-4 sm:mb-6 uppercase tracking-wide break-words">
              Профессиональная мебель: <br className="lg:hidden"/> перетяжка <br className="hidden lg:block"/> и создание
            </h1>
            <p className="font-sans text-[15px] sm:text-[18px] lg:text-[36px] leading-[1.5] lg:leading-[1.6] text-white/90 max-w-[100%] sm:max-w-[400px] lg:max-w-[800px] mb-8 lg:mb-10 text-balance">
              Реставрация и изготовление с нуля. Мы открываем «внутрянку» и показываем каждый слой вашего комфорта.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 w-full mx-auto sm:mx-0">
              <CopyPhoneButton className="btn-gold px-6 py-4 text-[14px] lg:px-16 lg:py-8 lg:text-[28px] inline-flex items-center justify-center font-sans tracking-wide min-h-[50px] lg:min-h-[100px] w-full sm:w-auto" />
              <a 
                href="#gallery" 
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-outline px-6 py-4 text-[14px] lg:px-16 lg:py-8 lg:text-[28px] text-center w-full sm:w-auto min-h-[50px] lg:min-h-[100px] flex items-center justify-center"
              >
                Портфолио
              </a>
            </div>
          </motion.div>

          {/* Decorative Number */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center pt-8 sm:pt-14 lg:pt-0"
          >
            <div className="text-center relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140px] h-[140px] sm:w-[180px] sm:h-[180px] lg:w-[350px] lg:h-[350px] bg-white/20 blur-[40px] sm:blur-[50px] lg:blur-[80px] rounded-full z-0 pointer-events-none"></div>
              <div className="font-serif text-[100px] sm:text-[120px] lg:text-[240px] text-white font-bold leading-none relative z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                22
              </div>
              <div className="font-sans text-[12px] sm:text-[14px] lg:text-[28px] font-bold text-white uppercase tracking-[3px] mt-1 lg:mt-4 relative z-10">
                года опыта
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
