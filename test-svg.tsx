const TossingShell = ({ faceUp }: { faceUp: boolean }) => (
  <svg width="48" height="64" viewBox="0 0 12 16" className="text-[#f5e6d3] drop-shadow-[4px_4px_0_rgba(0,0,0,0.5)]" style={{ shapeRendering: 'crispEdges' }}>
     <path fill="#000" d="M4 0h4v2h2v2h2v8h-2v2H8v2H4v-2H2v-2H0V4h2V2h2V0z"/>
     <path fill="currentColor" d="M4 2h4v2h2v8H8v2H4v-2H2V4h2V2z"/>
     {faceUp && <path fill="#000" d="M5 4h2v8H5V4z"/>}
  </svg>
);
