import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import f1 from '../assets/images/feature_1_img_1787775155869.jpg';
import f2 from '../assets/images/feature_2_img_1787775171265.jpg';
import f3 from '../assets/images/feature_3_img_1787775185596.jpg';

export function Reviews() {
  const reviews = [
    {
      name: "Uday",
      img: f1,
      quote: "Within 3 weeks I started to have big improvements in my sleep quality. No more morning congestion."
    },
    {
      name: "Kate",
      img: f2,
      quote: "It really helped my eczema flare-ups. The fabric is surprisingly soft and quiet."
    },
    {
      name: "Austin & Brianna",
      img: f3,
      quote: "We were skeptical, but the difference in my asthma symptoms at night has been remarkable."
    }
  ];

  return (
    <section className="w-full py-32 px-6 md:px-12 max-w-[2000px] mx-auto bg-[#F4F3F0]">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4 text-[#111]">
          Real people.<br/>Real results.
        </h2>
        <p className="text-[#111]/60 text-lg max-w-lg">
          How AllerSafe helps patients sleep deeper, feel better, and wake up without allergic symptoms.
        </p>
      </motion.div>

      <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
        {reviews.map((rev, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: i * 0.15, ease: [0.76, 0, 0.24, 1] }}
            className="min-w-[300px] md:min-w-[400px] flex-shrink-0 snap-start"
          >
            <div className="relative aspect-square mb-6 overflow-hidden bg-black group cursor-pointer border border-[#111]/10">
              <img src={rev.img} alt={rev.name} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 group-hover:bg-white/30 transition-colors">
                  <Play fill="currentColor" className="w-6 h-6 ml-1" />
                </div>
              </div>
            </div>
            <h3 className="text-xl font-light tracking-tight mb-2">{rev.name}</h3>
            <p className="text-[#111]/70 leading-relaxed font-light">
              "{rev.quote}"
            </p>
          </motion.div>
        ))}
      </div>
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
