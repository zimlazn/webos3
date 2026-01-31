import React, { useState } from 'react';

const Calculator: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [isScientific, setIsScientific] = useState(false);
  const [history, setHistory] = useState<string>('');

  const handleNumber = (n: string) => {
    setDisplay(display === '0' ? n : display + n);
  };

  const handleOp = (op: string) => {
    setPrevValue(parseFloat(display));
    setOperator(op);
    setHistory(`${display} ${op}`);
    setDisplay('0');
  };

  const calculate = () => {
    if (prevValue === null || !operator) return;
    const current = parseFloat(display);
    let result = 0;
    switch(operator) {
      case '+': result = prevValue + current; break;
      case '-': result = prevValue - current; break;
      case '*': result = prevValue * current; break;
      case '/': result = prevValue / current; break;
    }
    setDisplay(result.toString());
    setPrevValue(null);
    setOperator(null);
  };

  const handleSci = (fn: string) => {
    const val = parseFloat(display);
    let res = 0;
    switch(fn) {
      case 'sin': res = Math.sin(val); break;
      case 'cos': res = Math.cos(val); break;
      case 'tan': res = Math.tan(val); break;
      case 'sqrt': res = Math.sqrt(val); break;
    }
    setDisplay(res.toString().slice(0, 10));
  };

  const btnClass = theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/5 hover:bg-black/10 text-black';

  return (
    <div className={`h-full flex flex-col p-4 transition-colors bg-transparent backdrop-blur-[60px]`}>
      <div className={`flex-1 flex flex-col justify-end p-4 text-right mb-4 rounded-3xl ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
        <div className={`text-xs opacity-40 h-4 font-mono mb-1 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{history}</div>
        <div className={`text-5xl font-light tracking-tighter truncate leading-none ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{display}</div>
      </div>
      
      <div className={`grid ${isScientific ? 'grid-cols-5' : 'grid-cols-4'} gap-2`}>
        <button onClick={() => setIsScientific(!isScientific)} className={`col-span-full py-2 mb-2 text-[9px] font-black uppercase tracking-widest rounded-xl transition-all ${theme === 'dark' ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-500/10 text-blue-600'}`}>
          {isScientific ? 'Standard' : 'Scientific'}
        </button>
        
        {isScientific && (
          <>
            <button onClick={() => handleSci('sin')} className={`p-4 rounded-xl text-xs font-bold transition-all ${btnClass}`}>sin</button>
            <button onClick={() => handleSci('cos')} className={`p-4 rounded-xl text-xs font-bold transition-all ${btnClass}`}>cos</button>
            <button onClick={() => handleSci('tan')} className={`p-4 rounded-xl text-xs font-bold transition-all ${btnClass}`}>tan</button>
            <button onClick={() => handleSci('sqrt')} className={`p-4 rounded-xl text-xs font-bold transition-all ${btnClass}`}>√</button>
            <button onClick={() => setDisplay(Math.PI.toString().slice(0, 8))} className={`p-4 rounded-xl text-xs font-bold transition-all ${btnClass}`}>π</button>
          </>
        )}

        <button onClick={() => setDisplay('0')} className={`p-4 rounded-xl font-bold transition-all ${btnClass} opacity-60`}>AC</button>
        <button className={`p-4 rounded-xl font-bold transition-all ${btnClass} opacity-60`}>±</button>
        <button className={`p-4 rounded-xl font-bold transition-all ${btnClass} opacity-60`}>%</button>
        <button onClick={() => handleOp('/')} className="p-4 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 shadow-lg shadow-orange-500/20">/</button>

        {[7,8,9].map(n => <button key={n} onClick={() => handleNumber(n.toString())} className={`p-4 rounded-xl font-bold transition-all ${btnClass}`}>{n}</button>)}
        <button onClick={() => handleOp('*')} className="p-4 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 shadow-lg shadow-orange-500/20">×</button>

        {[4,5,6].map(n => <button key={n} onClick={() => handleNumber(n.toString())} className={`p-4 rounded-xl font-bold transition-all ${btnClass}`}>{n}</button>)}
        <button onClick={() => handleOp('-')} className="p-4 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 shadow-lg shadow-orange-500/20">-</button>

        {[1,2,3].map(n => <button key={n} onClick={() => handleNumber(n.toString())} className={`p-4 rounded-xl font-bold transition-all ${btnClass}`}>{n}</button>)}
        <button onClick={() => handleOp('+')} className="p-4 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 shadow-lg shadow-orange-500/20">+</button>

        <button onClick={() => handleNumber('0')} className={`p-4 rounded-xl font-bold col-span-2 text-left px-8 transition-all ${btnClass}`}>0</button>
        <button onClick={() => handleNumber('.')} className={`p-4 rounded-xl font-bold transition-all ${btnClass}`}>.</button>
        <button onClick={calculate} className="p-4 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 shadow-xl shadow-orange-600/30">=</button>
      </div>
    </div>
  );
};

export default Calculator;