import { motion } from 'motion/react';
import dualZoneImg from '../assets/images/showcase_dual_zone_1787775581511.jpg';

export function ProductShowcase() {
  return (
    <section className="w-full py-24 px-6 md:px-12 max-w-[2000px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        
        {/* Left: Typography */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <div className="text-[12vw] lg:text-[6.5vw] font-light tracking-tight leading-[1] flex flex-col gap-1 mb-8">
            <span className="text-[#111]">Allergen</span>
            <span className="text-[#111]/40">Barrier</span>
            <span className="text-[#111]/10">Science</span>
          </div>
          <p className="text-[#111]/70 font-normal max-w-sm text-lg leading-relaxed mt-4 border-l border-[#111]/10 pl-6">
            Combining the beauty and restraint of a luxury bedding brand with the credibility of an allergy-science company. Precision-made to belong in a beautiful, expensive bedroom.
          </p>
        </div>

        {/* Right: Image with UI overlay */}
        <div className="w-full lg:w-1/2 relative h-[60vh] lg:h-[80vh] bg-white border border-[#111]/10 rounded-2xl overflow-hidden">
          <motion.img 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            src={dualZoneImg}
            alt="Dual zone sleep"
            className="w-full h-full object-cover opacity-90"
          />
          
          {/* UI Overlay Mockups */}
          <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-around px-8 pointer-events-none gap-6 md:gap-0">
            {/* Left person UI */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-black/80 backdrop-blur-md border border-white/10 p-5 rounded-2xl flex flex-col gap-4 text-white shadow-2xl w-48"
            >
              <div className="flex justify-between items-center w-full">
                <span className="text-[9px] font-mono tracking-widest uppercase text-white/50">Integrity</span>
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
              </div>
              <div className="flex items-end gap-1">
                <span className="text-4xl font-light tracking-tight">99.9</span>
                <span className="text-sm font-mono text-white/70 mb-1">%</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="w-[99.9%] h-full bg-white/70 rounded-full"></div>
              </div>
            </motion.div>

            {/* Right person UI */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-black/80 backdrop-blur-md border border-white/10 p-5 rounded-2xl flex flex-col gap-4 text-white shadow-2xl w-48"
            >
              <div className="flex justify-between items-center w-full">
                <span className="text-[9px] font-mono tracking-widest uppercase text-white/50">Air Quality</span>
                <span className="text-[9px] font-mono text-white/80">NOMINAL</span>
              </div>
              <div className="flex items-end gap-1">
                <span className="text-4xl font-light tracking-tight">0.0</span>
                <span className="text-sm font-mono text-white/40 mb-1">ppm</span>
              </div>
              <div className="flex gap-1 h-4 items-end">
                {[4, 2, 6, 3, 5, 2, 1, 1, 1].map((val, i) => (
                  <div key={i} className="w-full bg-white opacity-60" style={{ height: `${val * 10}%` }}></div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
