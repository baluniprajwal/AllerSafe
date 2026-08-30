import { motion } from 'motion/react';
import bedImg from '../assets/images/feature_3_img_1787775185596.jpg';

export function HowItWorks() {
  const layers = [
    {
      title: "1. Inside the mattress",
      desc: "Mites and allergen-containing dust accumulate over time."
    },
    {
      title: "2. AllerSafe® barrier",
      desc: "Densely entangled microfilaments retain microscopic particles."
    },
    {
      title: "3. Sleep surface",
      desc: "Air and water vapour pass through freely for continuous comfort."
    }
  ];

  return (
    <section className="w-full bg-white text-[#111] py-32 border-y border-[#111]/10">
      <div className="max-w-[2000px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Left Side: Illustration / Image */}
        <div className="w-full lg:w-1/2 relative h-[50vh] md:h-[70vh] rounded-2xl overflow-hidden border border-[#111]/10">
          <img src={bedImg} alt="Layered cutaway illustration" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
        </div>

        {/* Right Side: Text */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#111]"></span>
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#111]/60">
              How it works
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.05] mb-12">
            A three-layer approach to allergen defense.
          </h2>

          <div className="flex flex-col gap-10">
            {layers.map((layer, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                className="flex flex-col border-l-2 border-[#111]/20 pl-6 relative"
              >
                <div className="absolute left-[-2px] top-0 bottom-0 w-0.5 bg-[#111] origin-top scale-y-0 transition-transform duration-700 group-hover:scale-y-100" />
                <h3 className="text-xl font-light tracking-tight mb-2">{layer.title}</h3>
                <p className="text-[#111]/60 text-base leading-relaxed">{layer.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <p className="mt-12 text-sm font-mono text-[#111]/50 uppercase tracking-widest">
            * The fabric contains particles mechanically rather than "killing" mites with biocides.
          </p>
        </div>
      </div>
    </section>
  );
}
