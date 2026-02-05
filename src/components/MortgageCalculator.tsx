import React, { useState } from 'react';
import { DollarSign, Percent, Calendar, Calculator } from 'lucide-react';

const MortgageCalculator = () => {
  const [homePrice, setHomePrice] = useState(1200000);
  const [downPayment, setDownPayment] = useState(240000);
  const [interestRate, setInterestRate] = useState(5.5);
  const [loanTerm, setLoanTerm] = useState(30);

  const calculateMonthlyPayment = () => {
    const principal = homePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;
    
    if (monthlyRate === 0) return principal / numberOfPayments;
    
    const x = Math.pow(1 + monthlyRate, numberOfPayments);
    const monthly = (principal * x * monthlyRate) / (x - 1);
    return Math.round(monthly);
  };

  const monthlyPayment = calculateMonthlyPayment();

  return (
    <div className="bg-indigo-900 rounded-[2.5rem] p-8 md:p-12 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-800 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
      
      <div className="relative z-10 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Mortgage Calculator</h2>
          <p className="text-indigo-200 mb-8 max-w-md">
            Estimate your monthly payments and see how much you can afford. Adjust the numbers to fit your budget.
          </p>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-indigo-200">Home Price</label>
                <span className="font-bold">${homePrice.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="100000" 
                max="10000000" 
                step="50000"
                value={homePrice} 
                onChange={(e) => setHomePrice(Number(e.target.value))}
                className="w-full h-2 bg-indigo-700 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-indigo-800/50 p-4 rounded-2xl border border-indigo-700">
                <label className="text-xs text-indigo-300 block mb-1">Down Payment</label>
                <div className="flex items-center">
                  <span className="mr-1">$</span>
                  <input 
                    type="number" 
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="bg-transparent border-none outline-none font-bold w-full"
                  />
                </div>
              </div>
              <div className="bg-indigo-800/50 p-4 rounded-2xl border border-indigo-700">
                <label className="text-xs text-indigo-300 block mb-1">Interest Rate</label>
                <div className="flex items-center">
                  <input 
                    type="number" 
                    value={interestRate}
                    step="0.1"
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="bg-transparent border-none outline-none font-bold w-full"
                  />
                  <span>%</span>
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-indigo-200 mb-2 block">Loan Term</label>
              <div className="flex gap-2">
                {[15, 20, 30].map((years) => (
                  <button
                    key={years}
                    onClick={() => setLoanTerm(years)}
                    className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all ${loanTerm === years ? 'bg-white text-indigo-900' : 'bg-indigo-800 text-indigo-300 hover:bg-indigo-700'}`}
                  >
                    {years} Years
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center md:items-end">
          <div className="bg-white text-indigo-900 p-8 md:p-12 rounded-[2rem] text-center w-full max-w-sm shadow-2xl">
            <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calculator size={32} className="text-indigo-600" />
            </div>
            <p className="text-indigo-600 font-bold uppercase tracking-widest text-xs mb-2">Estimated Monthly Payment</p>
            <div className="text-5xl font-extrabold mb-6">
              ${monthlyPayment.toLocaleString()}
            </div>
            <div className="space-y-3 mb-8">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Principal & Interest</span>
                <span className="font-bold text-gray-900">${monthlyPayment.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Property Taxes</span>
                <span className="font-bold text-gray-900">${Math.round(homePrice * 0.001).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Insurance</span>
                <span className="font-bold text-gray-900">$150</span>
              </div>
            </div>
            <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
              Get Pre-Approved
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MortgageCalculator;