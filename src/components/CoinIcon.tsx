import React from 'react';

export const CoinIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={`${className} inline-block drop-shadow-md text-amber-400`} style={{ shapeRendering: 'crispEdges' }}>
     <path fill="currentColor" d="M4 0h8v2h2v2h2v8h-2v2H4v2H2v-2H0V4h2V2h2V0z"/>
     <path fill="#271410" d="M6 6h4v4H6V6z"/>
  </svg>
);
