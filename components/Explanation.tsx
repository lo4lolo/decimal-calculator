
import React from 'react';

interface ExplanationProps {
  text: string;
}

const Explanation: React.FC<ExplanationProps> = ({ text }) => {
  return (
    <div className="min-h-[50px] flex items-center justify-center p-3 w-full max-w-md bg-white/60 rounded-lg shadow-md">
      <p className="text-xl font-semibold text-slate-700 animate-pop-in">{text}</p>
      <style>{`
          @keyframes pop-in {
            0% { opacity: 0; transform: translateY(10px) scale(0.95); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
          }
          .animate-pop-in {
            animation: pop-in 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          }
        `}</style>
    </div>
  );
};

export default Explanation;
