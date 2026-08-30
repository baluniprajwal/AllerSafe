import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      className={`absolute top-0 w-full px-6 md:px-12 py-8 flex justify-between items-center z-50 max-w-[2000px] mx-auto left-0 right-0 pointer-events-auto ${isHome ? 'text-white' : 'text-[#111]'}`}
    >
      <div className="flex gap-8 text-[10px] font-mono tracking-widest uppercase">
        <Link to="/" className="hover:opacity-70 transition-opacity hidden md:block">The Science</Link>
        <Link to="/shop" className="hover:opacity-70 transition-opacity hidden md:block">Encasings</Link>
        <Link to="/" className="hover:opacity-70 transition-opacity hidden md:block">Clinical Data</Link>
      </div>
      
      <Link to="/" className="font-black text-2xl tracking-tighter absolute left-1/2 -translate-x-1/2 cursor-pointer uppercase">
        AllerSafe
      </Link>
      
      <div className="flex items-center gap-6 text-[10px] font-mono tracking-widest uppercase">
        <a href="#" className="hover:opacity-70 transition-opacity hidden lg:block">Patient Portal</a>
        <div className="flex items-center gap-2">
          <span className="text-base">🇮🇳</span>
        </div>
        <ShoppingCart className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
        <Link to="/shop" className={`px-6 py-2.5 font-bold transition-colors ml-2 ${isHome ? 'bg-white text-black hover:bg-gray-100' : 'bg-[#111] text-white hover:bg-black'}`}>
          Shop AllerSafe
        </Link>
      </div>
    </motion.nav>
  );
}
