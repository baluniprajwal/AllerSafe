import { useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import bedImg from '../assets/images/full_width_bed_1787775659090.jpg';

gsap.registerPlugin(ScrollTrigger);

export function FullWidthShowcase() {
  const container = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    gsap.fromTo(imageRef.current, 
      {
        yPercent: -15,
        scale: 1.1
      },
      {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom", 
          end: "bottom top",
          scrub: true
        }
      }
    );
  }, { scope: container });

  return (
    <section ref={container} className="w-full pt-32 pb-16 px-6 md:px-12 max-w-[2000px] mx-auto flex flex-col items-center text-center">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        className="max-w-3xl mb-16"
      >
        <h2 className="text-4xl md:text-5xl lg:text-[4.5vw] font-light tracking-tight leading-[1.05] mb-6">
          Thousands of kilometres of microfilament in every square metre
        </h2>
        <p className="text-[#111]/70 font-light md:text-lg">
          Continuous polyester/polyamide filaments are split and entangled by high-pressure water jets. The result is a compact, multidirectional textile with microscopic channels for breathability and moisture transport.
        </p>
      </motion.div>

      <div className="w-full relative overflow-hidden h-[50vh] md:h-[70vh] rounded-2xl border border-[#111]/10">
        <img 
          ref={imageRef}
          src={bedImg} 
          alt="Lumina Bed System"
          className="w-full h-[130%] object-cover absolute top-0 left-0"
        />
      </div>
    </section>
  );
}
