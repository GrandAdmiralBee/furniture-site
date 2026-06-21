import { motion } from 'motion/react';
import { ShieldCheck, Truck, Clock, Wrench } from 'lucide-react';
import CopyPhoneButton from './CopyPhoneButton';

export function Guarantees() {
  const points = [
    "Вызов мастера на дом в черте города — бесплатно.",
    "Грузчики, разборка/сборка, подъём на этаж — бесплатно.",
    "Транспорт до цеха — оплачивается отдельно.",
    "Работаем строго в цехе (в домашних условиях не перетягиваем).",
    "Оценка стоимости — только вживую после осмотра.",
    "Оплата по факту после финальной приёмки работы.",
    "Гарантируем отсутствие скрытых платежей."
  ];

  return (
    <section className="py-24 bg-emerald-950 text-white border-y border-gold/30">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-20">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-5 flex flex-col justify-start">
            <h2 className="font-serif text-[28px] lg:text-[56px] text-white mb-6 lg:mb-12 flex items-center gap-4 lg:gap-8">
              <span>Прозрачные условия</span>
              <div className="h-[1px] bg-gold/30 flex-1"></div>
            </h2>
            <div className="flex items-center gap-[15px] lg:gap-[30px] mt-4 lg:mt-8">
              <span className="font-serif text-[64px] lg:text-[128px] text-gold leading-none">2</span>
              <div className="font-sans text-[13px] lg:text-[26px] leading-[1.3] font-bold tracking-[1px] uppercase text-white">
                Года полной<br/>гарантии
              </div>
            </div>
            <p className="text-white/70 text-[13px] lg:text-[26px] mt-4 lg:mt-8 max-w-sm lg:max-w-xl">Все исправления в этот срок — бесплатно.</p>
          </div>

          <div className="lg:col-span-7">
             <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4 lg:gap-y-8">
              {points.map((point, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-4 lg:gap-8 p-4 lg:p-8 border border-white/10 bg-white/5 rounded-[8px]"
                >
                  <ShieldCheck className="text-gold shrink-0 mt-0.5 w-[18px] h-[18px] lg:w-[36px] lg:h-[36px]" />
                  <span className="text-white/80 font-sans text-[13px] lg:text-[26px] leading-[1.5]">{point}</span>
                </motion.li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export function Workflow() {
  const steps = [
    { num: '01', title: 'Вызов', desc: 'Бесплатный приезд в удобное для вас время для осмотра и замеров.' },
    { num: '02', title: 'Оценка', desc: 'Изучаем лекала, подбираем материал из 350+ образцов, фиксируем цену.' },
    { num: '03', title: 'Цех', desc: 'Бесплатная разборка и спуск. До 2 недель реставрации в профильных условиях.' },
    { num: '04', title: 'Приёмка', desc: 'Привозим, собираем, вы проверяете качество, и только потом оплачиваете.' },
  ];

  return (
    <section id="workflow" className="py-24 bg-stone-light border-b border-gold/30">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 lg:mb-32"
        >
          <div className="flex items-center gap-4 lg:gap-8">
            <h2 className="font-serif text-[28px] lg:text-[56px] text-emerald-950 whitespace-nowrap">Как мы работаем</h2>
            <div className="h-[1px] bg-gold/30 flex-1"></div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8 lg:gap-16">
          {steps.map((step, idx) => (
            <motion.div 
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="flex flex-col items-center text-center relative"
            >
              <div className="w-[32px] h-[32px] lg:w-[64px] lg:h-[64px] border border-gold text-gold rounded-full flex flex-col items-center justify-center font-sans text-[12px] lg:text-[24px] font-bold mb-4 lg:mb-8">
                {step.num}
              </div>
              <h3 className="font-sans text-[11px] lg:text-[22px] font-bold tracking-[0.5px] uppercase text-emerald-950 mb-3 lg:mb-6">{step.title}</h3>
              <p className="text-[#666] text-[13px] lg:text-[26px] leading-[1.5] max-w-[250px] lg:max-w-[500px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  const features = [
    { icon: ShieldCheck, text: "Без предоплаты" },
    { icon: Clock, text: "22 года опыта" },
    { icon: Wrench, text: "Гарантия 2 года" },
    { icon: Truck, text: "Свой транспорт" },
  ];

  return (
    <section className="py-24 bg-emerald-950 text-white relative flex justify-center items-center">
      <div className="max-w-[1400px] lg:max-w-[1600px] mx-auto px-4 text-center">
        <h2 className="font-serif text-[42px] lg:text-[84px] leading-[1.2] mb-8 lg:mb-16">
          Ваш диван снова станет любимым
        </h2>
        
        <div className="flex flex-col items-center gap-2 lg:gap-4 mb-4">
          <span className="text-gold mt-2 font-sans text-[12px] lg:text-[18px] uppercase tracking-[2px] font-semibold">Мастер Александр</span>
          <CopyPhoneButton className="btn-gold px-10 py-5 lg:px-20 lg:py-10 text-[14px] lg:text-[28px] mx-auto min-h-[60px] lg:min-h-[120px]" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-12 text-white border-t border-gold/30 pt-12 mt-16 lg:pt-24 lg:mt-32">
          {features.map((feat, idx) => (
            <div key={idx} className="flex flex-col items-center gap-3 lg:gap-6 opacity-80">
              <feat.icon strokeWidth={1} className="text-gold w-[28px] h-[28px] lg:w-[56px] lg:h-[56px]" />
              <span className="font-sans font-medium text-[13px] lg:text-[26px]">{feat.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-stone-light py-8 lg:py-16 border-t border-gold/30">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-20 flex flex-col md:flex-row justify-between items-center gap-6 lg:gap-12">
        
        <div className="flex flex-col items-center md:items-start text-emerald-950">
          <span className="font-logo text-[18px] lg:text-[28px] font-bold uppercase tracking-[-1px]">
            Ре-<span className="text-gold">Форма</span>
          </span>
        </div>

        <div className="text-[#999] text-[11px] lg:text-[22px] text-center md:text-right">
          &copy; {new Date().getFullYear()} Ре-Форма<br />
          22 года в профессии. Традиции качества.
        </div>
      </div>
    </footer>
  );
}
