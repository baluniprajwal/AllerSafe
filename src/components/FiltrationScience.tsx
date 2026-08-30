import { motion } from 'motion/react';

export function FiltrationScience() {
  const stats = [
    { value: ">99%", label: "Allergen Impenetrability", desc: "Blocks measured passage of major dust-mite allergens Der p 1 and Der f 1." },
    { value: ">90%", label: "5µm Particle Separation", desc: "Exceeds ECARF minimum criteria for containing larger allergen-carrying particles." },
    { value: ">70%", label: "1µm Particle Separation", desc: "Rigorous filtration performance even at microscopic, deep-penetrating levels." },
    { value: "<4%", label: "Dust Leakage", desc: "Maintains structural integrity and containment across seams and zippers." }
  ];

  return (
    <section className="w-full bg-[#F4F3F0] text-[#111] py-32 border-t border-[#111]/10">
      <div className="max-w-[2000px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Left: Context */}
        <div className="w-full lg:w-1/3 flex flex-col">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#111]/70"></span>
              <span className="text-[11px] font-mono tracking-widest uppercase text-[#111]/70">
                Performance Metrics
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.05] mb-6">
              Why pore size alone is not enough.
            </h2>
            <p className="text-[#111]/60 font-light leading-relaxed mb-8">
              A single average pore-size figure does not fully describe an encasing's performance. AllerSafe is evaluated on completed-product filtration tests—including the zipper, seams, and depth of the particle pathway.
            </p>
          </motion.div>
        </div>
        
        {/* Right: Data Grid */}
        <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.76, 0, 0.24, 1] }}
              className="border border-[#111]/10 p-8 rounded-2xl bg-white flex flex-col justify-between"
            >
              <div>
                <h3 className="text-5xl font-light tracking-tight mb-4 text-[#111]">{stat.value}</h3>
                <h4 className="text-xl font-light tracking-tight mb-3 text-[#111]/90">{stat.label}</h4>
              </div>
              <p className="text-sm font-light text-[#111]/60 leading-relaxed">{stat.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
