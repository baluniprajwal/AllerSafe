import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import bento1 from '../assets/images/bento_sleep_analysis_1787775607625.jpg';
import bento2 from '../assets/images/bento_fabric_tech_1787775633794.jpg';

gsap.registerPlugin(ScrollTrigger);

export function BentoStats() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray<HTMLElement>('.counter');
      
      counters.forEach((counter) => {
        const target = parseFloat(counter.getAttribute('data-target') || '0');
        gsap.to(counter, {
          innerHTML: target,
          duration: 2.5,
          ease: "power2.out",
          snap: { innerHTML: 1 },
          scrollTrigger: {
            trigger: counter,
            start: "top 85%",
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-[#111] text-[#F4F3F0] py-32">
      {/* Intro Dark Section */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        className="max-w-[2000px] mx-auto px-6 md:px-12 mb-32 text-center flex flex-col items-center"
      >
        <h2 className="text-4xl md:text-6xl font-light tracking-tight mb-8">
          Clinically proven to<br/>reduce allergic symptoms
        </h2>
        <p className="text-[#F4F3F0]/60 text-lg max-w-md mx-auto mb-16 leading-relaxed">
          The scientific fundamental is simple: AllerSafe prevents patients from getting exposed to house dust mites.
        </p>
        
        <div className="flex justify-center gap-16 md:gap-32 border-b border-[#F4F3F0]/10 pb-16 w-full max-w-3xl">
          <div className="flex flex-col items-center text-center">
            <span className="text-[#F4F3F0]/50 text-sm font-medium mb-2">Significant</span>
            <span className="text-2xl md:text-3xl font-light">Reduction in<br/>Rhinitis</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-[#F4F3F0]/50 text-sm font-medium mb-2">Immediate</span>
            <span className="text-2xl md:text-3xl font-light">Relief from<br/>Dermatitis</span>
          </div>
        </div>
      </motion.div>

      {/* Bento Grid */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="text-3xl md:text-5xl font-light text-center mb-16 tracking-tight"
        >
          Genuine laboratory credentials.<br/>Precision manufacturing.
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {/* Large Left Block */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="relative h-[60vh] md:h-[80vh] overflow-hidden group border border-white/10 bg-[#0A0A0A] rounded-2xl"
          >
            <img src={bento1} alt="Sleep analysis" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12">
              <div className="flex justify-between items-start w-full mb-auto">
                <span className="text-[11px] tracking-widest uppercase text-white/50">Filament Density</span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/70"></span>
              </div>
              <div className="flex flex-col items-center text-center w-full relative z-10">
                <span className="text-[12vw] md:text-[8vw] font-light leading-none tracking-tight text-white">
                  <span className="counter" data-target="6600">0</span>
                  <span className="text-[6vw] md:text-[4vw] text-white/80">km</span>
                </span>
                <span className="text-[12px] tracking-widest uppercase mt-4 text-white/70">of microfilament per m²</span>
              </div>
            </div>
          </motion.div>

          {/* Right Blocks */}
          <div className="flex flex-col gap-6">
            {/* Top Right Block */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
              className="relative h-[40vh] overflow-hidden group border border-white/10 bg-[#0A0A0A] rounded-2xl"
            >
              <img src={bento2} alt="Fabric Tech" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex flex-col justify-between p-8">
                <div className="flex justify-between items-start w-full">
                  <span className="text-[11px] tracking-widest uppercase text-white/50">Microfilament Size</span>
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-7xl font-light tracking-tight text-white">
                      <span className="counter" data-target="200">0</span>
                    </span>
                    <span className="text-4xl text-white/80 font-light">x</span>
                  </div>
                  <span className="text-[12px] tracking-widest uppercase mt-4 text-white/70 block">finer than a human hair</span>
                </div>
              </div>
            </motion.div>
            
            {/* Bottom Right Block */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
              className="relative h-[40vh] bg-[#0A0A0A] flex flex-col justify-between p-8 border border-white/10 rounded-2xl group overflow-hidden"
            >
              <div className="flex justify-between items-start w-full z-10">
                <span className="text-[11px] tracking-widest uppercase text-white/50">Thermal Durability</span>
              </div>

              <div className="z-10">
                <div className="flex items-baseline gap-2 z-10">
                  <span className="text-7xl font-light tracking-tight text-white">
                    <span className="counter" data-target="95">0</span>
                  </span>
                  <span className="text-4xl text-white/80 font-light">°C</span>
                </div>
                <span className="text-[12px] tracking-widest uppercase mt-4 text-white/70">Washable at high temperatures</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
