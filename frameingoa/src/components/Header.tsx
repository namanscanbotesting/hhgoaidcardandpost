import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center mb-8">
      {/* Logo/Brand */}
      <div className="mb-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-hh-orange/20 border border-hh-orange/30 rounded-full mb-4">
          <span className="text-hh-orange font-mono text-sm">#FrameInGoa</span>
        </div>
      </div>

      {/* Main Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
        HACKER HOUSE <span className="text-hh-orange">GOA</span> 2026
      </h1>

      {/* Subtitle */}
      <p className="text-xl text-gray-400 mb-4">
        GOA, INDIA · 28–31 OCT 2026
      </p>

      {/* Tagline */}
      <div className="flex items-center justify-center gap-4 text-sm text-gray-500 mb-6">
        <span className="uppercase tracking-widest">Less Noise</span>
        <span className="w-px h-4 bg-gray-700"></span>
        <span className="uppercase tracking-widest text-hh-teal">More Signal</span>
      </div>

      {/* Value Prop */}
      <p className="text-lg text-gray-300 max-w-md mx-auto">
        Drop your photo. Frame it. Ship it.<br />
        <span className="text-gray-500 text-sm">Make your Goa builder identity in seconds.</span>
      </p>
    </header>
  );
};
