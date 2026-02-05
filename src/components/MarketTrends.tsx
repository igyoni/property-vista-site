import React from 'react';
import { TrendingUp, PieChart, BarChart3, ArrowUpRight } from 'lucide-react';

const MarketTrends = () => {
  return (
    <div className="py-20 bg-indigo-950 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M0 80 Q 25 20, 50 60 T 100 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8 text-center md:text-left">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Market Trends 2024</h2>
            <p className="text-indigo-200 max-w-xl">Stay ahead with real-time analytics and market insights in your favorite locations.</p>
          </div>
          <div className="bg-indigo-800/50 backdrop-blur-md p-6 rounded-[2rem] border border-indigo-700">
            <div className="flex items-center gap-4">
              <div className="bg-green-400/20 p-3 rounded-2xl">
                <TrendingUp className="text-green-400" size={32} />
              </div>
              <div>
                <div className="text-sm text-indigo-300 font-bold uppercase tracking-widest">Avg. Appreciation</div>
                <div className="text-3xl font-extrabold">+8.4% <span className="text-sm font-normal text-indigo-400">YoY</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {[
            { title: 'Inventory Levels', icon: PieChart, value: 'Low', desc: 'Current market favors sellers with 2.4 months of supply.' },
            { title: 'Median Sale Price', icon: BarChart3, value: '$1.2M', desc: 'Up 12% compared to the same period last year.' },
            { title: 'Days on Market', icon: ArrowUpRight, value: '18 Days', desc: 'Properties are selling faster than historical averages.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-indigo-900/50 border border-indigo-800 p-8 rounded-[2rem] hover:bg-indigo-800/50 transition-all group">
              <item.icon className="text-indigo-400 mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <div className="text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-indigo-400">
                {item.value}
              </div>
              <p className="text-indigo-300 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketTrends;