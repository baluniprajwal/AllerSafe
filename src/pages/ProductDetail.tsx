import { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Check, ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { products } from '../data/products';

export function ProductDetail() {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState('Queen');
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const container = useRef<HTMLDivElement>(null);

  const product = products.find(p => p.id === id);
  const relatedProducts = products.filter(p => p.id !== id).slice(0, 3);

  const toggleAccordion = (title: string) => {
    setOpenAccordion(openAccordion === title ? null : title);
  };

  useGSAP(() => {
    if (!product) return;
    
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo('.pd-back', 
      { opacity: 0, x: -10 },
      { opacity: 1, x: 0, duration: 0.8 }
    )
    .fromTo('.pd-image',
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 1 },
      '-=0.6'
    )
    .fromTo('.pd-detail-element',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
      '-=0.8'
    );
  }, { scope: container, dependencies: [product] });

  if (!product) {
    return (
      <div className="w-full min-h-screen pt-40 px-6 text-center bg-[#F4F3F0] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-light mb-6">Product not found</h1>
        <Link to="/shop" className="text-[11px] font-mono tracking-widest uppercase text-[#111] border-b border-[#111] pb-1 hover:opacity-70 transition-opacity">Return to Collection</Link>
      </div>
    );
  }

  const accordions = [
    {
      title: "Care & Maintenance",
      content: "Wash every 4–6 weeks at 60°C (140°F) to eliminate accumulated allergens. Do not use bleach or fabric softeners. Tumble dry on low heat or air dry. Do not iron."
    },
    {
      title: "Material & Construction",
      content: "Proprietary woven microfilament textile (70% Polyester, 30% Polyamide). OEKO-TEX® Standard 100 Class 1 certified (safe for babies). Uncoated, chemical-free."
    },
    {
      title: "Shipping & Returns",
      content: "Complimentary clinical shipping on all orders over $100. We offer a 60-night trial—if your symptoms do not improve, return the product for a full refund."
    }
  ];

  return (
    <div ref={container} className="w-full bg-[#F4F3F0] min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-[2000px] mx-auto">
      
      {/* Back Link */}
      <div className="pd-back mb-12">
        <Link to="/shop" className="inline-flex items-center gap-2 text-[11px] font-mono tracking-widest uppercase text-[#111]/60 hover:text-[#111] transition-colors group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Collection
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-32">
        
        {/* Left: Sticky Image */}
        <div className="w-full lg:w-1/2">
          <div className="pd-image lg:sticky lg:top-32 relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-[#111]/10 bg-white">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right: Details */}
        <div className="w-full lg:w-1/2 flex flex-col justify-start py-4 lg:py-12">
          <div>
            <span className="pd-detail-element text-[11px] font-mono tracking-widest uppercase text-[#111]/50 mb-6 block">
              {product.category}
            </span>
            <h1 className="pd-detail-element text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.05] mb-6">
              {product.name}
            </h1>
            <div className="pd-detail-element text-2xl font-mono text-[#111] mb-10">
              ${product.price}
            </div>

            <p className="pd-detail-element text-lg text-[#111]/70 font-light leading-relaxed mb-12">
              {product.description}
            </p>

            <div className="pd-detail-element border-t border-[#111]/10 pt-10 mb-12">
              <h3 className="text-[11px] font-mono tracking-widest uppercase text-[#111]/50 mb-6">Clinical Benefits</h3>
              <ul className="flex flex-col gap-4">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="w-5 h-5 rounded-full bg-white border border-[#111]/10 shadow-sm flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-[#111]" />
                    </div>
                    <span className="text-[#111]/80 font-light">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sizes */}
            <div className="pd-detail-element mb-12">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-[11px] font-mono tracking-widest uppercase text-[#111]/50">Select Size</h3>
                <button className="text-[11px] font-mono uppercase tracking-widest text-[#111]/50 border-b border-[#111]/30 pb-0.5 hover:text-[#111] transition-colors">Size Guide</button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {['Single', 'Queen', 'King'].map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-4 border rounded-xl text-sm font-light transition-all duration-300 ${
                      selectedSize === size 
                        ? 'border-[#111] bg-[#111] text-white shadow-md' 
                        : 'border-[#111]/10 bg-white hover:border-[#111]/30 text-[#111]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button className="pd-detail-element w-full bg-[#111] text-white py-5 rounded-2xl text-[11px] uppercase tracking-widest hover:bg-black transition-transform duration-300 active:scale-[0.98] font-mono shadow-xl shadow-black/10 flex items-center justify-center gap-3 mb-16">
              Add to Cart <span className="opacity-40">|</span> ${product.price}
            </button>

            {/* Accordions */}
            <div className="pd-detail-element border-t border-[#111]/10">
              {accordions.map((acc) => (
                <div key={acc.title} className="border-b border-[#111]/10">
                  <button 
                    onClick={() => toggleAccordion(acc.title)}
                    className="w-full py-6 flex justify-between items-center text-left hover:opacity-70 transition-opacity"
                  >
                    <span className="text-sm tracking-widest uppercase font-mono">{acc.title}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-500 ease-[0.76,0,0.24,1] ${openAccordion === acc.title ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openAccordion === acc.title && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-8 text-[#111]/60 font-light leading-relaxed">
                          {acc.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Complete the Protocol */}
      <div className="pt-24 border-t border-[#111]/10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#111]/50 mb-4 block">Recommended</span>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight">Complete the Protocol</h2>
          </div>
          <Link to="/shop" className="text-[11px] font-mono uppercase tracking-widest text-[#111] border-b border-[#111] pb-1 hover:opacity-70 transition-opacity whitespace-nowrap">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {relatedProducts.map((p, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.76, 0, 0.24, 1] }}
              key={p.id}
            >
              <Link to={`/product/${p.id}`} className="group cursor-pointer flex flex-col h-full">
                <div className="relative w-full aspect-[4/5] bg-white rounded-2xl overflow-hidden mb-6">
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-[0.76,0,0.24,1]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                </div>
                
                <div className="flex flex-col flex-grow px-2">
                  <div className="flex justify-between items-start mb-2 gap-4">
                    <h3 className="text-lg font-light tracking-tight group-hover:text-black transition-colors">{p.name}</h3>
                    <span className="text-sm font-mono text-[#111]/80 mt-1">${p.price}</span>
                  </div>
                  <p className="text-[#111]/50 font-light text-sm line-clamp-1 mt-auto">
                    {p.category}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
