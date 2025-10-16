import React, { useRef, useLayoutEffect, useState } from 'react';

interface DecimalDisplayProps {
  numberString: string;
}

const usePrevious = <T,>(value: T): T | undefined => {
  const ref = useRef<T | undefined>(undefined);
  useLayoutEffect(() => {
    ref.current = value;
  });
  return ref.current;
};

interface LabelInfo {
  left: number;
  width: number;
  text: string;
}

const DecimalDisplay: React.FC<DecimalDisplayProps> = ({ numberString }) => {
  const [decimalLeft, setDecimalLeft] = useState<number | null>(null);
  const [labels, setLabels] = useState<LabelInfo[]>([]);
  const digitRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const prevNumberString = usePrevious(numberString);

  const safeNumberString = numberString || '0';
  const hasDecimal = safeNumberString.includes('.');
  const integerPart = hasDecimal ? safeNumberString.split('.')[0] : safeNumberString;
  const fractionalPart = hasDecimal ? safeNumberString.split('.')[1] || '' : '';
  
  const digits = (integerPart + fractionalPart).split('');
  const decimalIndex = integerPart.length;

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    
    digitRefs.current = digitRefs.current.slice(0, digits.length);

    const calculateDecimalLeft = (index: number): number => {
        const prevDigit = digitRefs.current[index - 1];
        const nextDigit = digitRefs.current[index];

        if (index === 0) {
            return nextDigit ? (nextDigit.offsetLeft / 2) - 4 : 0;
        }
        if (index === digits.length) {
            return prevDigit ? (prevDigit.offsetLeft + prevDigit.offsetWidth) : containerRef.current!.scrollWidth;
        }
        if (prevDigit && nextDigit) {
            const prevDigitEnd = prevDigit.offsetLeft + prevDigit.offsetWidth;
            const nextDigitStart = nextDigit.offsetLeft;
            return (prevDigitEnd + nextDigitStart) / 2;
        }
        return 0;
    };
    
    let prevDecimalIndex = -1;
    if (prevNumberString) {
        const prevIntPart = prevNumberString.includes('.') ? prevNumberString.split('.')[0] : prevNumberString;
        prevDecimalIndex = prevIntPart.length;
    }

    if (decimalLeft === null || prevDecimalIndex === -1) {
        const initialLeft = calculateDecimalLeft(decimalIndex);
        setDecimalLeft(initialLeft);
    } else {
        const oldLeft = calculateDecimalLeft(prevDecimalIndex);
        setDecimalLeft(oldLeft);
        requestAnimationFrame(() => {
            const newLeft = calculateDecimalLeft(decimalIndex);
            setDecimalLeft(newLeft);
        });
    }

    const getPlaceValueName = (index: number): string => {
        switch (index) {
            case 0: return '일'; case 1: return '십'; case 2: return '백'; case 3: return '천';
            default: return '';
        }
    };

    const newLabels = digits.map((_, index) => {
        const digitRef = digitRefs.current[index];
        if (!digitRef) return null;
        let labelText = '';
        if (index < integerPart.length) {
            const placeIndex = integerPart.length - 1 - index;
            labelText = getPlaceValueName(placeIndex);
        } else {
            const fractionalIndex = index - integerPart.length;
            if (fractionalIndex === 0) labelText = '소수 첫째';
            else if (fractionalIndex === 1) labelText = '소수 둘째';
            else if (fractionalIndex === 2) labelText = '소수 셋째';
        }
        return {
            left: digitRef.offsetLeft,
            width: digitRef.offsetWidth,
            text: labelText ? `(${labelText} 자리)` : ''
        };
    }).filter((l): l is LabelInfo => l !== null);
    
    setLabels(newLabels);

  }, [numberString, prevNumberString]);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center p-4 pb-10 bg-slate-100 rounded-lg shadow-md min-h-[120px] w-full max-w-3xl overflow-x-auto"
    >
      <div className="flex items-center font-roboto-mono text-5xl md:text-7xl font-bold text-slate-800 tracking-wider">
        {digits.map((digit, index) => (
          <span 
            key={index} 
            ref={el => { digitRefs.current[index] = el; }}
            className="animate-fade-in px-1"
          >
            {digit}
          </span>
        ))}
        {decimalLeft !== null && (
          <div
            className="absolute bottom-6 md:bottom-8 text-red-500 transition-all duration-1000 ease-in-out text-8xl"
            style={{ 
              left: `${decimalLeft}px`,
              transform: 'translateX(-50%)',
              lineHeight: '1'
            }}
          >
            .
          </div>
        )}
      </div>
      {labels.map((label, index) => (
            <div
              key={`label-${index}`}
              className="absolute bottom-1 text-xs md:text-sm text-gray-600 font-semibold"
              style={{
                left: `${label.left}px`,
                width: `${label.width}px`,
                textAlign: 'center'
              }}
            >
              {label.text}
            </div>
      ))}
       <style>{`
          @keyframes fade-in {
            from { opacity: 0; transform: scale(0.8); }
            to { opacity: 1; transform: scale(1); }
          }
          .animate-fade-in {
            animation: fade-in 0.5s ease-out forwards;
          }
        `}</style>
    </div>
  );
};

export default DecimalDisplay;
