import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { products } from '../data/products';

export function Shop() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const container = useRef<HTMLDivElement>(null);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo('.shop-header-element',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.1 }
    )
    .fromTo('.shop-search-element',
      { opacity: 0, x: 20 },
      { opacity: 1, x: 0, duration: 1, stagger: 0.1 },
      '-=0.8'
    );
  }, { scope: container });

  return (
    <div ref={container} className="w-full bg-[#F4F3F0] pt-40 pb-32 px-6 md:px-12 max-w-[2000px] mx-auto min-h-screen">
      
      {/* Header & Search */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 md:mb-20 pb-12 gap-12 border-b border-[#111]/10">
        <div className="max-w-2xl">
          <span className="shop-header-element text-[11px] font-mono tracking-widest uppercase text-[#111]/60 mb-6 block">
            Clinical Protection
          </span>
          <h1 className="shop-header-element text-5xl md:text-6xl lg:text-[5vw] font-light tracking-tight leading-[1.05] mb-6">
            Encasings Collection
          </h1>
          <p className="shop-header-element text-[#111]/60 font-light text-lg leading-relaxed max-w-lg">
            Complete protection protocols designed to block allergen exposure without compromising comfort or breathability.
          </p>
        </div>

        <div className="w-full lg:w-80 flex flex-col gap-8">
          <div className="shop-search-element relative w-full">
            <Search className="absolute left-0 bottom-3 w-5 h-5 text-[#111]/40" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-b border-[#111]/20 pb-3 pl-8 text-[#111] placeholder:text-[#111]/40 focus:outline-none focus:border-[#111] transition-colors rounded-none font-light text-lg"
            />
          </div>
          
          <div className="shop-search-element flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-xs tracking-widest font-mono transition-all duration-300 ${
                  activeCategory === category 
                    ? 'bg-[#111] text-white' 
                    : 'bg-white border border-[#111]/10 text-[#111]/60 hover:border-[#111]/30 hover:text-[#111]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      {filteredProducts.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="py-32 flex flex-col items-center justify-center text-center border border-[#111]/10 border-dashed rounded-3xl"
        >
          <p className="text-[#111]/50 font-light text-xl mb-4">No products found matching your criteria</p>
          <button 
            onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
            className="text-[11px] font-mono uppercase tracking-widest text-[#111] border-b border-[#111] pb-1 hover:opacity-70 transition-opacity"
          >
            Clear Filters
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, delay: idx * 0.05, ease: [0.76, 0, 0.24, 1] }}
                key={product.id}
              >
                <Link to={`/product/${product.id}`} className="group cursor-pointer flex flex-col h-full">
                  <div className="relative w-full aspect-[4/5] bg-white rounded-2xl overflow-hidden mb-6">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-[0.76,0,0.24,1]"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                  </div>
                  
                  <div className="flex flex-col flex-grow px-2">
                    <p className="text-[10px] tracking-widest uppercase text-[#111]/50 mb-3">{product.category}</p>
                    <div className="flex justify-between items-start mb-3 gap-4">
                      <h3 className="text-xl font-light tracking-tight group-hover:text-black transition-colors">{product.name}</h3>
                      <span className="text-base font-mono text-[#111]/80 mt-1">${product.price}</span>
                    </div>
                    <p className="text-[#111]/60 font-light text-sm line-clamp-2 mt-auto">
                      {product.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
