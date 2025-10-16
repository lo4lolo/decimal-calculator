
import React from 'react';

interface NumberInputProps {
  value: string;
  onChange: (newValue: string) => void;
  onReset: () => void;
}

const NumberInput: React.FC<NumberInputProps> = ({ value, onChange, onReset }) => {
  return (
    <div className="flex items-center gap-4 bg-white/50 p-3 rounded-full shadow-inner w-full max-w-md">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="font-roboto-mono text-2xl text-slate-700 w-full bg-transparent focus:outline-none text-center"
        placeholder="숫자를 입력하세요"
      />
      <button
        onClick={onReset}
        className="px-6 py-2 bg-blue-500 text-white rounded-full font-bold whitespace-nowrap hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
      >
        초기화
      </button>
    </div>
  );
};

export default NumberInput;
