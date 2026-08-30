import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Check } from 'lucide-react';

export function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Initial state setup for video
    gsap.set(videoRef.current, { scale: 1.1, opacity: 0 });

    tl.to(videoRef.current, {
      scale: 1,
      opacity: 0.6,
      duration: 2,
      ease: 'power2.out',
    })
    .fromTo('.hero-badge', 
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 1 },
      '-=1.2'
    )
    .fromTo('.hero-title span',
      { opacity: 0, y: 40, rotation: 2 },
      { 
        opacity: 1, 
        y: 0, 
        rotation: 0, 
        duration: 1.2, 
        stagger: 0.1,
        ease: 'power3.out' 
      },
      '-=0.8'
    )
    .fromTo('.hero-text',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1 },
      '-=0.8'
    )
    .fromTo('.hero-actions',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1 },
      '-=0.8'
    );
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full h-screen min-h-[700px] flex items-center pt-24 pb-12">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 bg-[#0A0A0A] overflow-hidden">
        <video 
          ref={videoRef}
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://www.image2url.com/r2/default/videos/1787948983687-8944427a-d6b5-46d7-aa4d-1a281811454b.mp4" type="video/mp4" />
        </video>
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent md:to-[#0A0A0A]/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[2000px] mx-auto px-6 md:px-12 flex flex-col justify-center">
        <div className="max-w-2xl text-white">
          <div className="hero-badge flex items-center gap-3 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-white/70"></span>
            <p className="text-[11px] font-mono tracking-widest uppercase text-white/70">
              Science-Led Allergy Defense
            </p>
          </div>
          
          <h1 className="hero-title text-5xl md:text-6xl lg:text-[4.5vw] font-light leading-[1.05] tracking-tight mb-8 text-white max-w-4xl flex flex-col">
            <span className="block origin-bottom-left">A physical barrier between</span>
            <span className="block origin-bottom-left">you and dust-mite allergens.</span>
          </h1>
          
          <p className="hero-text text-xl md:text-2xl font-light mb-12 text-white/70 max-w-2xl leading-relaxed">
            AllerSafe® encasings surround mattresses, pillows and comforters with a dense, breathable microfilament textile—helping reduce allergen exposure without biocides or plastic-like coatings.
          </p>

          <div className="hero-actions flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-4">
            <button className="bg-white text-black px-8 py-3.5 rounded-full font-medium text-sm shadow-sm hover:bg-gray-100 transition-colors">
              Explore the Science
            </button>
            <div className="flex items-center gap-3 text-sm font-light text-white/70">
              <Check className="w-4 h-4 text-white/50" strokeWidth={2} />
              <span>Clinically Proven Efficacy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
