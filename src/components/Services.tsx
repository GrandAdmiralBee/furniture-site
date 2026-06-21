import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sofa, BedDouble, Wrench, PenTool } from 'lucide-react';

const servicesInit = [
  {
    id: 'reupholster',
    title: 'Перетяжка диванов',
    short: 'Старая мебель снова становится любимой.',
    icon: Sofa,
    content: 'Разбираем до основания. Меняем всё изношенное, восстанавливаем геометрию каркаса, обтягиваем свежей тканью. В нашем каталоге более 350 образцов: от практичного микровелюра до антикварного жаккарда.'
  },
  {
    id: 'beds',
    title: 'Кровати и панели с нуля',
    short: 'Изготовим под ваш размер и стиль.',
    icon: BedDouble,
    content: 'Создаём кровати, каретную стяжку, мягкие стеновые панели и изголовья нестандартных форм. Можем по фото повторить дизайн известных брендов — дешевле, надёжнее и с учётом ваших пожеланий по мягкости.'
  },
  {
    id: 'repairs',
    title: 'Ремонт механизмов',
    short: 'Если диван скрипит или провалился — починим.',
    icon: Wrench,
    content: 'Исправляем любые технические поломки. Меняем механизмы трансформации, лопнувшие пружины и ремни, обновляем просевший поролон и укрепляем сломанный брус. Возвращаем мебели жёсткость и ровное спальное место.'
  },
  {
    id: 'custom',
    title: 'Мебель под заказ',
    short: 'Создаём с нуля по вашему желанию.',
    icon: PenTool,
    content: 'Спроектируем пуф, кресло, диван или целый гарнитур по вашему эскизу или референсу. Любые размеры (до миллиметра), формы, наполнители и детали отделки. Эксклюзивное качество ручной сборки.'
  }
];

export default function Services() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-20">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 lg:mb-24"
        >
          <div className="flex items-center gap-4 lg:gap-8">
            <h2 className="font-serif text-[28px] lg:text-[56px] text-emerald-950 whitespace-nowrap">Наши услуги</h2>
            <div className="h-[1px] bg-gold/30 flex-1"></div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {servicesInit.map((service, idx) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-[#EEE] rounded-[8px] p-8 cursor-pointer hover:border-gold transition-colors duration-300"
              onClick={() => toggleExpand(service.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4 mb-4 lg:mb-8">
                  <div className="text-gold shrink-0">
                    <service.icon strokeWidth={1.5} className="w-[28px] h-[28px] lg:w-[56px] lg:h-[56px]" />
                  </div>
                  <h3 className="font-serif text-[18px] lg:text-[36px] text-emerald-950">{service.title}</h3>
                </div>
                <div className="text-gold transform transition-transform duration-300 mt-2 lg:mt-4 lg:scale-150" style={{ transform: expandedId === service.id ? 'rotate(180deg)' : 'rotate(0)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                </div>
              </div>
              
              <p className="text-[#666] font-sans text-[13px] lg:text-[26px] leading-[1.5]">{service.short}</p>
              
              <AnimatePresence>
                {expandedId === service.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 mt-4 lg:pt-8 lg:mt-8 border-t border-[#EEE] text-[#666] font-sans text-[13px] lg:text-[26px] leading-relaxed">
                      {service.content}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
