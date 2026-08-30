import { motion } from 'motion/react';
import { ShieldPlus, Activity, Stethoscope, Dna } from 'lucide-react';
import percaleSheets from '../assets/images/product_percale_sheets_1787777429414.jpg';

export function HealthMetrics() {
  const metrics = [
    {
      icon: <ShieldPlus className="w-5 h-5 text-white/70" />,
      label: "Efficacy",
      value: "Physical Barrier",
      desc: "Helps retain mite-derived allergen particles inside enclosed bedding."
    },
    {
      icon: <Activity className="w-5 h-5 text-white/70" />,
      label: "Airflow",
      value: "Breathable Comfort",
      desc: "Microchannels allow air and water vapour to move through the textile."
    },
    {
      icon: <Stethoscope className="w-5 h-5 text-white/70" />,
      label: "Sensory",
      value: "Soft & Quiet",
      desc: "Uncoated construction avoids the stiff or rustling sensation associated with plastic films."
    },
    {
      icon: <Dna className="w-5 h-5 text-white/70" />,
      label: "Longevity",
      value: "Washable & Durable",
      desc: "Designed to retain its structure through repeated laundering."
    }
  ];

  return (
    <section className="w-full bg-[#050505] text-white py-32 border-y border-white/5 relative overflow-hidden">
      <div className="max-w-[2000px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Details */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-white/70"></span>
              <span className="text-[11px] tracking-widest uppercase text-white/70">
                Core Benefits
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-[4.5vw] font-light tracking-tight leading-[1.05] mb-8 text-white max-w-2xl">
              Tested Quality. Proven Comfort.
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-12 max-w-lg font-normal">
              ECARF-certified and OEKO-TEX® STANDARD 100, Product Class 1. AllerSafe provides peace of mind while retaining a textile-like sleeping experience.
            </p>
            
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0A0A] rounded-2xl border border-white/10">
              <img 
                src={percaleSheets} 
                alt="Precision Woven Fabric" 
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute top-6 right-6 flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                <span className="text-[10px] tracking-widest text-white/70 uppercase">Laboratory Tested</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {metrics.map((metric, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.76, 0, 0.24, 1] }}
                className="bg-[#0A0A0A] border border-white/10 p-8 flex flex-col justify-between aspect-square rounded-2xl group hover:border-white/20 transition-colors relative"
              >
                <div className="flex justify-between items-center border-b border-white/10 pb-4 relative z-10">
                  <span className="text-[11px] tracking-widest uppercase text-white/50">
                    {metric.label}
                  </span>
                  {metric.icon}
                </div>
                <div className="mt-auto relative z-10">
                  <div className="text-3xl md:text-4xl font-light tracking-tight text-white mb-2 leading-[1.1]">
                    {metric.value}
                  </div>
                  <p className="text-[11px] text-white/50 uppercase tracking-widest mt-4 max-w-[200px] leading-relaxed">
                    {metric.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
