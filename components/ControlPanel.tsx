
import React from 'react';

interface ControlPanelProps {
  onOperate: (direction: 'left' | 'right', places: number) => void;
  disabled: boolean;
}

const OperationButton: React.FC<{onClick: () => void, disabled: boolean, children: React.ReactNode, className?: string}> = ({ onClick, disabled, children, className = '' }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`w-full px-4 py-3 rounded-lg text-lg font-bold transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-opacity-75 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 ${className}`}
    >
        {children}
    </button>
);

const ControlPanel: React.FC<ControlPanelProps> = ({ onOperate, disabled }) => {
  return (
    <div className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-3xl">
      <div className="flex flex-col gap-3 p-4 bg-green-100/50 border-2 border-green-200 rounded-xl">
        <h3 className="text-xl font-bold text-green-800 mb-2 text-center">커지는 수 (곱하기)</h3>
        <OperationButton onClick={() => onOperate('right', 1)} disabled={disabled} className="bg-green-500 text-white hover:bg-green-600 active:scale-95 focus:ring-green-400">× 10</OperationButton>
        <OperationButton onClick={() => onOperate('right', 2)} disabled={disabled} className="bg-green-500 text-white hover:bg-green-600 active:scale-95 focus:ring-green-400">× 100</OperationButton>
        <OperationButton onClick={() => onOperate('right', 3)} disabled={disabled} className="bg-green-500 text-white hover:bg-green-600 active:scale-95 focus:ring-green-400">× 1000</OperationButton>
      </div>
      <div className="flex flex-col gap-3 p-4 bg-orange-100/50 border-2 border-orange-200 rounded-xl">
        <h3 className="text-xl font-bold text-orange-800 mb-2 text-center">작아지는 수 (나누기)</h3>
        <OperationButton onClick={() => onOperate('left', 1)} disabled={disabled} className="bg-orange-500 text-white hover:bg-orange-600 active:scale-95 focus:ring-orange-400">× 1/10</OperationButton>
        <OperationButton onClick={() => onOperate('left', 2)} disabled={disabled} className="bg-orange-500 text-white hover:bg-orange-600 active:scale-95 focus:ring-orange-400">× 1/100</OperationButton>
        <OperationButton onClick={() => onOperate('left', 3)} disabled={disabled} className="bg-orange-500 text-white hover:bg-orange-600 active:scale-95 focus:ring-orange-400">× 1/1000</OperationButton>
      </div>
    </div>
  );
};

export default ControlPanel;
