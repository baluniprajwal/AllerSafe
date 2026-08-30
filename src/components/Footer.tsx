export function Footer() {
  return (
    <footer className="w-full bg-[#111] text-[#F4F3F0] pt-24 pb-12 px-6 md:px-12 flex flex-col items-center">
      <div className="max-w-[2000px] w-full mx-auto flex flex-col items-center">
        
        <h2 className="text-4xl md:text-6xl font-light tracking-tight text-center mb-8">
          Allergies prevented.<br/>Sleep changed.
        </h2>
        
        <button className="bg-[#F4F3F0] text-[#111] px-8 py-4 rounded-full font-bold uppercase tracking-wide text-sm hover:bg-white transition-colors mb-24">
          Shop Encasings
        </button>
        
        <div className="w-full border-t border-[#F4F3F0]/10 pt-12 flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="flex flex-col gap-4 max-w-sm">
            <span className="font-black tracking-tighter text-2xl uppercase">ALLERSAFE</span>
            <p className="text-sm text-[#F4F3F0]/60 leading-relaxed">
              Join the allergy-free sleep movement.<br/>Sign up to stay updated on the newest in clinical barrier technology.
            </p>
            <div className="flex items-center gap-2 mt-2">
              <input type="email" placeholder="Email address" className="bg-transparent border-b border-[#F4F3F0]/30 pb-2 text-sm focus:outline-none focus:border-[#F4F3F0] w-full" />
              <button className="text-xl">→</button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 text-sm">
            <div className="flex flex-col gap-3 text-[#F4F3F0]/60">
              <span className="text-[#F4F3F0] font-bold mb-2">Shop</span>
              <a href="#" className="hover:text-[#F4F3F0]">Mattress Barriers</a>
              <a href="#" className="hover:text-[#F4F3F0]">Pillow Protectors</a>
              <a href="#" className="hover:text-[#F4F3F0]">Duvet Covers</a>
            </div>
            <div className="flex flex-col gap-3 text-[#F4F3F0]/60">
              <span className="text-[#F4F3F0] font-bold mb-2">Company</span>
              <a href="#" className="hover:text-[#F4F3F0]">About AllerSafe</a>
              <a href="#" className="hover:text-[#F4F3F0]">Precision Manufacturing</a>
              <a href="#" className="hover:text-[#F4F3F0]">The Science</a>
            </div>
            <div className="flex flex-col gap-3 text-[#F4F3F0]/60">
              <span className="text-[#F4F3F0] font-bold mb-2">Support</span>
              <a href="#" className="hover:text-[#F4F3F0]">FAQ</a>
              <a href="#" className="hover:text-[#F4F3F0]">Returns</a>
              <a href="#" className="hover:text-[#F4F3F0]">Contact</a>
            </div>
            <div className="flex flex-col gap-3 text-[#F4F3F0]/60">
              <span className="text-[#F4F3F0] font-bold mb-2">Legal</span>
              <a href="#" className="hover:text-[#F4F3F0]">Privacy</a>
              <a href="#" className="hover:text-[#F4F3F0]">Terms</a>
            </div>
          </div>
        </div>
        
        <div className="w-full flex justify-between items-center mt-12 pt-8 border-t border-[#F4F3F0]/10 text-xs text-[#F4F3F0]/40">
          <span>© 2026 AllerSafe. All rights reserved.</span>
          <div className="flex gap-4">
            <span>Instagram</span>
            <span>Twitter</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
