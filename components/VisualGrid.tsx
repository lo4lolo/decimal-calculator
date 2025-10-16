import React from 'react';
import PlaceValueColumn from './PlaceValueColumn';

interface VisualGridProps {
  numberString: string;
}

const PLACE_VALUE_LABELS = {
  integer: ['일', '십', '백', '천'],
  fractional: ['소수 첫째', '소수 둘째', '소수 셋째', '소수 넷째'],
};

const INTEGER_PLACE_VALUES = ['ones', 'tens', 'hundreds', 'thousands'];
const FRACTIONAL_PLACE_VALUES = ['tenths', 'hundredths', 'thousandths', 'ten_thousandths'];


const VisualGrid: React.FC<VisualGridProps> = ({ numberString }) => {
  const safeNumberString = numberString || '0';
  const hasDecimal = safeNumberString.includes('.');
  const integerPart = (hasDecimal ? safeNumberString.split('.')[0] : safeNumberString) || '0';
  const fractionalPart = hasDecimal ? safeNumberString.split('.')[1] || '' : '';

  const integerDigits = integerPart.split('').map(Number).reverse(); // reverse for place value mapping
  const fractionalDigits = fractionalPart.split('').map(Number);

  return (
    <div className="flex items-end justify-center p-4 bg-white/70 rounded-lg shadow-lg w-full max-w-6xl overflow-x-auto min-h-[350px]">
      <div className="flex items-end justify-center">
        {integerDigits.map((count, index) => (
          <PlaceValueColumn
            key={`int-${index}-${PLACE_VALUE_LABELS.integer[index]}`}
            label={PLACE_VALUE_LABELS.integer[index] || `${10**index}의 자리`}
            count={count}
            placeValue={INTEGER_PLACE_VALUES[index]}
          />
        )).reverse()}

        {(integerDigits.length > 0 && fractionalDigits.length > 0) && (
          <div className="self-stretch flex flex-col justify-end items-center pb-8 px-3 mx-2">
             <div className="flex-grow w-1.5 bg-slate-400 rounded-full"></div>
             <div className="text-sm font-bold text-slate-600 mt-2">소수점</div>
          </div>
        )}

        {fractionalDigits.map((count, index) => (
          <PlaceValueColumn
            key={`frac-${index}-${PLACE_VALUE_LABELS.fractional[index]}`}
            label={PLACE_VALUE_LABELS.fractional[index] || `소수 ${index+1}째`}
            count={count}
            placeValue={FRACTIONAL_PLACE_VALUES[index]}
          />
        ))}
      </div>
    </div>
  );
};

export default VisualGrid;