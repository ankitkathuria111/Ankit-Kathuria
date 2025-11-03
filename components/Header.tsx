
import React from 'react';
import Countdown from './Countdown';

const EXAM_DATE = '2026-01-01T00:00:00';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm p-4 sticky top-0 z-10">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold text-slate-800 mb-2 md:mb-0">
          ICAI Final G1 - Jan 2026 Prep Tracker
        </h1>
        <Countdown targetDate={EXAM_DATE} />
      </div>
    </header>
  );
};

export default Header;
