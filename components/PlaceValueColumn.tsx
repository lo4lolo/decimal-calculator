import React from 'react';

// --- Block Components ---

const HundredthsBlock: React.FC<{ index: number }> = ({ index }) => (
  <div 
    className="w-3 h-3 bg-orange-400 border-orange-500 border animate-block-pop-in"
    style={{ animationDelay: `${index * 20}ms` }}
  ></div>
);

const TenthsBlock: React.FC<{ index: number }> = ({ index }) => (
  <div 
    className="p-0.5 bg-green-200 border border-green-400 animate-block-pop-in"
    style={{ animationDelay: `${index * 20}ms` }}
  >
    <div className="flex flex-col gap-px">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="w-3 h-3 bg-green-500"></div>
      ))}
    </div>
  </div>
);

const OnesBlock: React.FC<{ index: number }> = ({ index }) => (
  <div 
    className="p-0.5 bg-blue-200 border border-blue-400 animate-block-pop-in"
    style={{ animationDelay: `${index * 20}ms` }}
  >
    <div className="flex gap-px">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-px">
          {Array.from({ length: 10 }).map((_, j) => (
            <div key={j} className="w-3 h-3 bg-blue-500"></div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const TensBlock: React.FC<{ index: number }> = ({ index }) => (
    <div 
      className="w-10 h-24 bg-red-500 rounded border-2 border-red-700 animate-block-pop-in"
      style={{ animationDelay: `${index * 20}ms` }}
    ></div>
);


// --- PlaceValueColumn Component ---

interface PlaceValueColumnProps {
  label: string;
  count: number;
  placeValue: string;
}

const PlaceValueColumn: React.FC<PlaceValueColumnProps> = ({ label, count, placeValue }) => {

  const renderBlocks = () => {
    const blocks = [];
    const limitedCount = Math.min(count, 9); // Display up to 9 blocks for clarity

    for (let i = 0; i < limitedCount; i++) {
      switch (placeValue) {
        case 'ones':
          blocks.push(<OnesBlock key={i} index={i} />);
          break;
        case 'tenths':
          blocks.push(<TenthsBlock key={i} index={i} />);
          break;
        case 'hundredths':
          blocks.push(<HundredthsBlock key={i} index={i} />);
          break;
        case 'tens':
          blocks.push(<TensBlock key={i} index={i} />);
          break;
        default:
          // Fallback for other place values
          blocks.push(
            <div 
              key={i} 
              className="w-6 h-6 rounded-full bg-gray-400 animate-block-pop-in"
              style={{ animationDelay: `${i * 20}ms` }}
            ></div>
          );
      }
    }
    return blocks;
  };

  return (
    <div className="flex flex-col items-center gap-2 p-1 md:p-2 min-w-[100px] md:min-w-[150px]">
      <div className="flex flex-col-reverse items-center justify-end bg-slate-200/50 rounded-lg p-2 h-80 w-full border border-slate-300">
        <div className="grid grid-cols-3 gap-1 content-start">
            {renderBlocks()}
        </div>
      </div>
      <div className="font-semibold text-slate-700 text-sm md:text-base text-center h-10">{label}</div>
      <style>{`
        @keyframes block-pop-in {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-block-pop-in {
          animation: block-pop-in 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default PlaceValueColumn;
