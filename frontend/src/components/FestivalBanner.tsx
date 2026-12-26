import React from 'react';
import { GET_ACTIVE_FESTIVAL } from '../constants';

export const FestivalBanner: React.FC = () => {
  const festival = GET_ACTIVE_FESTIVAL();
  if (!festival || !festival.isActive) return null;

  return (
    <div
      className={`bg-gradient-to-r ${festival.colors.from} ${festival.colors.to} ${festival.colors.text} py-2 px-4 text-center text-xs sm:text-sm font-semibold shadow-sm`}
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2">
        <span>{festival.icons.slice(0, 2).join(' ')}</span>
        <span>{festival.greeting}</span>
        {festival.offer && <span className="opacity-90 hidden md:inline">• {festival.offer}</span>}
        <span>{festival.icons.slice(2, 4).join(' ')}</span>
      </div>
    </div>
  );
};
