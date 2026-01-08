
import React from 'react';

const AfricellBanner: React.FC = () => {
  return (
    <div className="bg-[#FF4D00] py-1 text-center overflow-hidden">
      <div className="whitespace-nowrap animate-marquee flex items-center gap-10">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-[10px] font-black uppercase tracking-[0.2em] text-white">
            Africell Angola — A Rede que te Liga ao Futuro — <span className="opacity-50">#GMCUniversal #MusicExperience</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default AfricellBanner;
