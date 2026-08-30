import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

export function Capabilities() {
  const doesList = [
    "Creates a mechanical barrier around the allergen reservoir.",
    "Reduces exposure to mite-derived particles from the enclosed bedding.",
    "Allows air and water vapour to pass through the material.",
    "Avoids the need for a pesticide or mite-killing finish."
  ];

  const doesNotList = [
    "Remove allergens already present elsewhere in the room.",
    "Instantly eliminate every dust mite in the bedroom.",
    "Replace normal sheets and pillowcases.",
    "Guarantee relief from asthma, rhinitis or eczema.",
    "Replace medical diagnosis or treatment.",
    "Work properly if only the top of the mattress is covered."
  ];

  return (
    <section className="w-full bg-[#F4F3F0] text-[#111] py-32 border-t border-[#111]/10">
      <div className="max-w-[2000px] mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="flex flex-col items-center justify-center"
        >
          <div className="flex items-center justify-center gap-3 mb-12 text-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#111]/70"></span>
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#111]/70">
              Expectation Management
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-center mb-24 max-w-3xl leading-[1.1]">
            What the encasing does—and does not do.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
          {/* Capabilities Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="bg-white rounded-[2rem] p-8 md:p-12 lg:p-16 border border-[#111]/5 shadow-sm"
          >
            <div className="flex items-center gap-4 mb-16 pb-8 border-b border-[#111]/10">
              <div className="w-12 h-12 rounded-full bg-[#111] flex items-center justify-center shrink-0">
                <Check className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-3xl font-light tracking-tight">Primary Capabilities</h3>
            </div>
            
            <ul className="flex flex-col gap-10">
              {doesList.map((item, idx) => (
                <li key={idx} className="flex items-start gap-6 group">
                  <div className="w-6 h-6 rounded-full border border-[#111]/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#111] transition-colors duration-300">
                    <span className="text-[10px] font-mono text-[#111]/40 group-hover:text-[#111] transition-colors duration-300">{idx + 1}</span>
                  </div>
                  <p className="text-[#111]/80 font-light leading-relaxed text-lg group-hover:text-[#111] transition-colors duration-300">{item}</p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Limitations Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
            className="bg-white/40 rounded-[2rem] p-8 md:p-12 lg:p-16 border border-[#111]/5"
          >
            <div className="flex items-center gap-4 mb-16 pb-8 border-b border-[#111]/10">
              <div className="w-12 h-12 rounded-full border border-[#111]/20 flex items-center justify-center shrink-0">
                <X className="w-5 h-5 text-[#111]/50" />
              </div>
              <h3 className="text-3xl font-light tracking-tight text-[#111]/60">Clinical Limitations</h3>
            </div>
            
            <ul className="flex flex-col gap-10">
              {doesNotList.map((item, idx) => (
                <li key={idx} className="flex items-start gap-6 group">
                  <div className="w-6 h-6 rounded-full border border-[#111]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[10px] font-mono text-[#111]/30">{idx + 1}</span>
                  </div>
                  <p className="text-[#111]/60 font-light leading-relaxed text-lg">{item}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
