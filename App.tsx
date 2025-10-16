import React, { useState, useCallback } from 'react';
import NumberInput from './components/NumberInput';
import DecimalDisplay from './components/DecimalDisplay';
import ControlPanel from './components/ControlPanel';
import Explanation from './components/Explanation';
import VisualGrid from './components/VisualGrid';

const App: React.FC = () => {
  const [numberString, setNumberString] = useState('4.23');
  const [explanation, setExplanation] = useState('시작 숫자를 입력하거나 버튼을 눌러보세요.');
  const [isOperating, setIsOperating] = useState(false);

  const handleReset = useCallback(() => {
    setNumberString('4.23');
    setExplanation('숫자가 초기화되었습니다.');
  }, []);

  const handleNumberChange = useCallback((newValue: string) => {
    // Only allow numbers and a single decimal point
    if (/^[0-9]*\.?[0-9]*$/.test(newValue)) {
      setNumberString(newValue);
      setExplanation('숫자가 변경되었습니다.');
    }
  }, []);

  const operateOnNumber = (numStr: string, direction: 'left' | 'right', places: number): string => {
    let num = parseFloat(numStr);
    if (isNaN(num)) num = 0;

    const factor = Math.pow(10, places);
    let result: number;

    if (direction === 'right') {
      result = num * factor;
    } else {
      result = num / factor;
    }

    // Avoid floating point precision issues and format the number
    // Handle very small numbers going to scientific notation
    if (Math.abs(result) < 1e-6 && result !== 0) {
        return result.toPrecision(15).replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.$/, '');
    }
    
    // Limit decimal places for larger numbers to avoid overly long strings
    let resultString = result.toString();
    if (resultString.includes('.')) {
        const parts = resultString.split('.');
        if (parts[1].length > 10) {
            resultString = result.toFixed(10);
        }
    }
    // Remove trailing zeros and dot if it's an integer
    return parseFloat(resultString).toString();
  };

  const handleOperate = useCallback((direction: 'left' | 'right', places: number) => {
    setIsOperating(true);

    const oldNumber = parseFloat(numberString) || 0;
    const newString = operateOnNumber(numberString, direction, places);
    const newNumber = parseFloat(newString) || 0;
    
    setNumberString(newString);

    let operationText = '';
    const factor = Math.pow(10, places);
    if (direction === 'right') {
        operationText = `${factor}배 커졌습니다. (× ${factor})`;
    } else {
        operationText = `${factor}배 작아졌습니다. (× 1/${factor})`;
    }

    setExplanation(`${oldNumber}에서 소수점이 ${direction === 'right' ? '오른쪽' : '왼쪽'}으로 ${places}칸 이동하여 ${newNumber}이(가) 되고, 숫자는 ${operationText}`);

    setTimeout(() => {
      setIsOperating(false);
    }, 500); // Animation duration
  }, [numberString]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 to-indigo-200 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center gap-6">
        <header className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800">소수점 이동 계산기</h1>
          <p className="mt-2 text-lg text-slate-600">곱셈과 나눗셈에 따라 소수점이 어떻게 움직이는지 배워보세요.</p>
        </header>
        
        <div className="w-full flex justify-center">
          <NumberInput value={numberString} onChange={handleNumberChange} onReset={handleReset} />
        </div>

        <DecimalDisplay numberString={numberString} />

        <Explanation text={explanation} />
        
        <VisualGrid numberString={numberString} />

        <ControlPanel onOperate={handleOperate} disabled={isOperating} />
      </div>
    </div>
  );
};

export default App;