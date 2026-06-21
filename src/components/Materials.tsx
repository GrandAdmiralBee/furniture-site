import { motion } from 'motion/react';
import { Layers, Box, Scissors, Settings2 } from 'lucide-react';

const materials = [
  {
    title: 'Каркас',
    desc: 'Натуральное дерево (ель) и березовая фанера. Никакого хрупкого ДСП — основа должна выдерживать десятилетия нагрузки.',
    icon: Box
  },
  {
    title: 'Наполнитель',
    desc: 'Высокоэластичный поролон плотности 35 и выше (HR, EL). Профессиональный класс: упругий, не проседает годами и сохраняет форму.',
    icon: Layers
  },
  {
    title: 'Ткань',
    desc: 'Более 350 образцов от проверенных фабрик (Китай, Турция). Антикоготь, водоотталкивающие и легкоочищаемые покрытия для любых нужд.',
    icon: Scissors
  },
  {
    title: 'Фурнитура',
    desc: 'Надёжные стальные механизмы, усиленные пружинные блоки (змейка и боннель), корсажные ремни высокой плотности.',
    icon: Settings2
  }
];

export default function Materials() {
  return (
    <section id="materials" className="py-24 bg-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-10 lg:px-20">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 lg:mb-24"
        >
          <div className="flex items-center gap-4 lg:gap-8">
            <h2 className="font-serif text-[28px] lg:text-[56px] text-emerald-950 whitespace-nowrap">Что внутри?</h2>
            <div className="h-[1px] bg-gold/30 flex-1"></div>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-[15px] lg:gap-[30px] bg-emerald-950 p-[30px] lg:p-[60px] rounded-[12px] text-white">
          {materials.map((mat, idx) => (
            <motion.div 
              key={mat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col items-center text-center p-4 lg:p-8 hover:bg-emerald-900/50 rounded-lg transition-colors border border-transparent hover:border-gold/20"
            >
              <mat.icon className="text-gold mb-4 lg:mb-8 opacity-80 group-hover:opacity-100 transition-opacity w-[28px] h-[28px] lg:w-[56px] lg:h-[56px]" strokeWidth={1.5} />
              <h3 className="font-sans text-[14px] lg:text-[28px] font-bold text-gold mb-[5px] lg:mb-[10px]">{mat.title}</h3>
              <p className="font-sans text-[11px] lg:text-[22px] text-white/70 leading-[1.6]">{mat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
