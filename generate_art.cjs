const fs = require('fs');

class Canvas {
  constructor(size) {
    this.size = size;
    this.grid = Array(size).fill(0).map(() => Array(size).fill(' '));
  }
  
  rect(x, y, w, h, char) {
    for (let i = Math.max(0, y); i < Math.min(this.size, y + h); i++) {
      for (let j = Math.max(0, x); j < Math.min(this.size, x + w); j++) {
        this.grid[i][j] = char;
      }
    }
  }

  circle(cx, cy, r, char) {
    for (let i = 0; i < this.size; i++) {
      for (let j = 0; j < this.size; j++) {
        if (Math.pow(j - cx, 2) + Math.pow(i - cy, 2) <= Math.pow(r, 2)) {
          this.grid[i][j] = char;
        }
      }
    }
  }

  ring(cx, cy, r, thickness, char) {
    for (let i = 0; i < this.size; i++) {
      for (let j = 0; j < this.size; j++) {
        const d = Math.sqrt(Math.pow(j - cx, 2) + Math.pow(i - cy, 2));
        if (d >= r - thickness && d <= r) {
          this.grid[i][j] = char;
        }
      }
    }
  }

  toStringArray() {
    return this.grid.map(row => `"${row.join('')}"`);
  }
}

const size = 64;
const arts = {};

// t_aayar (Cowherd - Cow Face)
let c = new Canvas(size);
c.rect(16, 20, 32, 28, 'c'); // head base
// ears
c.rect(8, 22, 8, 6, 'c');
c.rect(48, 22, 8, 6, 'c');
c.rect(10, 24, 4, 2, 'p');
c.rect(50, 24, 4, 2, 'p');
// horns
c.rect(12, 12, 6, 12, 'h');
c.rect(46, 12, 6, 12, 'h');
c.rect(14, 8, 4, 4, 'h');
c.rect(46, 8, 4, 4, 'h');
// eyes
c.rect(20, 28, 8, 8, 'w');
c.rect(36, 28, 8, 8, 'w');
c.rect(22, 30, 4, 4, 'b');
c.rect(38, 30, 4, 4, 'b');
// snout
c.rect(18, 38, 28, 14, 'p');
c.rect(22, 42, 6, 6, 'd');
c.rect(36, 42, 6, 6, 'd');

arts.t_aayar = {
  art: c.toStringArray(),
  colorMap: "{ c: '#8d6e63', w: '#ffffff', b: '#000000', p: '#f48fb1', d: '#c2185b', h: '#d7ccc8' }"
};

// t_kalasam (Kumbh - detailed pot, coconut, leaves)
c = new Canvas(size);
c.circle(32, 44, 16, 'g');
c.circle(32, 44, 12, 'y'); // highlight
c.circle(32, 44, 8, 'g'); 
c.rect(26, 24, 12, 6, 'g'); // neck
c.rect(22, 20, 20, 4, 'g'); // rim
c.circle(32, 12, 8, 'e'); // brown coconut
c.circle(32, 12, 6, 'o'); // lighter brown
c.circle(20, 16, 6, 'l');
c.circle(44, 16, 6, 'l');
c.circle(16, 22, 4, 'l');
c.circle(48, 22, 4, 'l');
c.rect(24, 34, 16, 2, 'd'); 
c.rect(20, 42, 24, 2, 'd'); 
c.rect(26, 50, 12, 2, 'd'); 

arts.t_kalasam = {
  art: c.toStringArray(),
  colorMap: "{ g: '#fbc02d', y: '#fff59d', l: '#4caf50', o: '#795548', e: '#5d4037', d: '#f57f17' }"
};

// t_thief (Thief - money bag + coin)
c = new Canvas(size);
c.circle(32, 38, 20, 's'); // sack
c.rect(24, 18, 16, 6, 'd'); // sack tie
c.rect(20, 12, 24, 6, 's'); // sack top opening
c.circle(32, 38, 10, 'g');
c.rect(30, 32, 4, 12, 'b'); 
c.rect(28, 34, 8, 4, 'b'); 
c.rect(28, 38, 8, 4, 'b'); 

arts.t_thief = {
  art: c.toStringArray(),
  colorMap: "{ s: '#8d6e63', d: '#5d4037', g: '#fbc02d', b: '#3e2723' }"
};

// t_saaral (Drizzle - rain clouds)
c = new Canvas(size);
c.circle(24, 24, 14, 'w');
c.circle(40, 24, 16, 'w');
c.circle(32, 20, 18, 'w');
c.circle(52, 28, 12, 'w');
c.circle(12, 28, 12, 'w');
c.rect(12, 32, 40, 6, 'h'); 
c.rect(16, 36, 32, 4, 'h');
c.rect(20, 44, 4, 8, 'b');
c.rect(32, 48, 4, 8, 'b');
c.rect(44, 42, 4, 8, 'b');
c.rect(16, 56, 4, 8, 'b');
c.rect(28, 60, 4, 8, 'b');
c.rect(40, 54, 4, 8, 'b');
c.rect(52, 46, 4, 8, 'b');

arts.t_saaral = {
  art: c.toStringArray(),
  colorMap: "{ w: '#ffffff', h: '#b0bec5', b: '#4fc3f7' }"
};

// t_kuberan (Hoarder - majestic closed treasure chest)
c = new Canvas(size);
c.rect(16, 16, 32, 6, 'b'); // lid top
c.rect(14, 22, 36, 6, 'b'); // lid mid
c.rect(12, 28, 40, 6, 'b'); // lid lower
c.rect(10, 34, 44, 4, 'g'); // gold rim
c.rect(12, 38, 40, 16, 'b'); // chest body
c.rect(12, 54, 40, 4, 'd'); // chest bottom shade

c.rect(12, 42, 40, 2, 'd');
c.rect(12, 48, 40, 2, 'd');

c.rect(20, 16, 6, 42, 'g');
c.rect(38, 16, 6, 42, 'g');
c.rect(22, 16, 2, 42, 'y'); // gold highlight
c.rect(40, 16, 2, 42, 'y');

c.rect(12, 52, 6, 6, 'g');
c.rect(46, 52, 6, 6, 'g');
c.rect(10, 32, 6, 8, 'g');
c.rect(48, 32, 6, 8, 'g');

c.rect(26, 32, 12, 14, 'g');
c.rect(28, 34, 8, 10, 'o'); // darker gold
c.rect(30, 38, 4, 4, 'k'); // keyhole top
c.rect(31, 42, 2, 4, 'k'); // keyhole bottom

c.rect(22, 34, 2, 2, 'r');
c.rect(40, 34, 2, 2, 'r');
c.rect(32, 24, 4, 4, 'r');

arts.t_kuberan = {
  art: c.toStringArray(),
  colorMap: "{ b: '#795548', d: '#5d4037', g: '#fbc02d', y: '#fff59d', k: '#212121', o: '#f57f17', r: '#f44336' }"
};

// t_kasi_greed (Kasi - the central large pit)
c = new Canvas(size);
c.ring(32, 32, 28, 8, 'r'); 
c.circle(32, 32, 20, 'd'); 
c.circle(24, 24, 5, 's');
c.circle(40, 24, 5, 's');
c.circle(32, 32, 5, 'g'); 
c.circle(24, 40, 5, 's');
c.circle(40, 40, 5, 's');
c.circle(20, 32, 5, 's');
c.circle(44, 32, 5, 's');
c.circle(32, 20, 5, 's');
c.circle(32, 44, 5, 's');

arts.t_kasi_greed = {
  art: c.toStringArray(),
  colorMap: "{ r: '#8d6e63', d: '#3e2723', s: '#f5e6d3', g: '#fbc02d' }"
};

let out = `import React from 'react';

const renderPixels = (art: string[], colorMap: Record<string, string>) => {
  const rects = [];
  for (let y = 0; y < art.length; y++) {
    for (let x = 0; x < art[y].length; x++) {
      const char = art[y][x];
      if (char !== ' ' && char !== '.') {
        const color = colorMap[char];
        if (color) {
          rects.push(<rect key={\`\${x}-\${y}\`} x={x} y={y} width={1} height={1} fill={color} />);
        }
      }
    }
  }
  return rects;
};

export const PixelArt = ({ art, colorMap, className = "w-16 h-16" }: { art: string[], colorMap: Record<string, string>, className?: string }) => (
  <svg viewBox="0 0 ${size} ${size}" className={\`\${className} drop-shadow-md\`} style={{ shapeRendering: 'crispEdges' }}>
    {renderPixels(art, colorMap)}
  </svg>
);

const ARTS = {
`;

for (let key in arts) {
  out += `  ${key}: {\n`;
  out += `    art: [\n      ${arts[key].art.join(',\n      ')}\n    ],\n`;
  out += `    colorMap: ${arts[key].colorMap}\n  },\n`;
}

out += `};

export const TalismanArt = ({ id, className }: { id: string, className?: string }) => {
  const artData = ARTS[id as keyof typeof ARTS];
  if (!artData) return null;
  return <PixelArt art={artData.art} colorMap={artData.colorMap} className={className} />;
};
`;

fs.writeFileSync('src/components/TalismanArts.tsx', out);
console.log("Done");
