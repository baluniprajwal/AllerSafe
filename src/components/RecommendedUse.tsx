import { motion } from 'motion/react';
import roomImg from '../assets/images/feature_2_img_1787775171265.jpg';

export function RecommendedUse() {
  const guidelines = [
    { title: "Encase Everything", desc: "Completely encase the mattress, pillow and comforter." },
    { title: "Secure the Barrier", desc: "Ensure the zipper is fully closed and its protective flap is correctly positioned." },
    { title: "Layer Ordinarily", desc: "Place ordinary washable bed linen over the encasing." },
    { title: "Wash at 60°C", desc: "Wash normal sheets and covers regularly at 60°C or according to care labels." },
    { title: "Control Humidity", desc: "Keep indoor relative humidity around 35–50% where practical." },
    { title: "Reduce Reservoirs", desc: "Minimize heavily upholstered furniture and carpets in the bedroom." }
  ];

  return (
    <section className="w-full bg-[#F4F3F0] text-[#111] py-32 border-t border-[#111]/10">
      <div className="max-w-[2000px] mx-auto px-6 md:px-12 flex flex-col xl:flex-row gap-16 xl:gap-24 items-start">
        
        {/* Left: Sticky Context & Image */}
        <div className="w-full xl:w-5/12 xl:sticky xl:top-32 flex flex-col">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#111]/70"></span>
              <span className="text-[11px] font-mono tracking-widest uppercase text-[#111]/70">
                Clinical Guidelines
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-[4vw] font-light tracking-tight leading-[1.05] mb-8">
              The Complete Protection Protocol
            </h2>
            <p className="text-[#111]/70 font-light leading-relaxed mb-12 max-w-md">
              Encasings are most effective as part of a broader allergen-exposure plan. For the strongest barrier effect, adhere to these recommended environmental controls.
            </p>
            
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#111]/10 hidden xl:block w-full max-w-md">
              <img src={roomImg} alt="Clean Bedroom Environment" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>

        {/* Right: Rich Numbered List */}
        <div className="w-full xl:w-7/12 flex flex-col">
          {guidelines.map((guide, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.76, 0, 0.24, 1] }}
              className="flex flex-col sm:flex-row gap-6 sm:gap-12 items-start py-8 md:py-12 border-t border-[#111]/10 group cursor-default"
            >
              <span className="text-sm font-mono text-[#111]/30 shrink-0 pt-2 transition-colors duration-500 group-hover:text-[#111]/70">
                {(idx + 1).toString().padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="text-2xl md:text-3xl font-light tracking-tight transition-transform duration-500 ease-out group-hover:translate-x-2">
                  {guide.title}
                </h3>
                <p className="text-[#111]/60 font-light leading-relaxed max-w-lg transition-transform duration-500 ease-out delay-75 group-hover:translate-x-2">
                  {guide.desc}
                </p>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-[#111]/10 w-full" />
          
          {/* Mobile Image Fallback */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="relative aspect-video rounded-2xl overflow-hidden border border-[#111]/10 xl:hidden w-full mt-12"
          >
            <img src={roomImg} alt="Clean Bedroom Environment" className="w-full h-full object-cover" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
