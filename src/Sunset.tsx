// Coordenadas fixas mantêm as órbitas circulares em qualquer proporção de tela.
const stars = [
  [311, 246, 6],
  [469, 122, 10],
  [750, 111, 4],
  [919, 169, 13],
  [918, 682, 7],
  [797, 783, 10],
  [280, 490, 10],
  [179, 601, 5],
]

const colors = ['#ffca75', '#ff984e', '#f6683e', '#cc4941', '#903951', '#522d4d']
function ridge(layer: number) {
  const y = layer * 53
  return `M-200 ${860 + y} C280 ${890 + y}, 271 ${570 + y}, 563 ${510 + y * 0.8} S840 ${501 + y * 1.2},1160 ${111 + y * 1.12} V1400 H-200 Z`
}

export function Sunset() {
  return (
    <div className="art" aria-hidden="true">
      <svg viewBox="0 0 1000 1280" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="dusk" x1="0" x2="0.1" y1="0" y2="1">
            <stop stopColor="#ffe6a1" />
            <stop offset=".4" stopColor="#ffac54" />
            <stop offset=".74" stopColor="#ff6b36" />
            <stop offset="1" stopColor="#cb413e" />
          </linearGradient>
          <radialGradient id="halo">
            <stop stopColor="#fa7640" stopOpacity=".32" />
            <stop offset="1" stopColor="#ff6c29" stopOpacity="0" />
          </radialGradient>
          <mask id="stripes">
            <circle cx="650" cy="406" r="198" fill="white" />
            {Array.from({ length: 12 }, (_, i) => (
              <rect key={i} x="440" y={368 + i * 18} width="420" height={1 + i * 1.18} fill="black" />
            ))}
          </mask>
        </defs>
        <circle cx="650" cy="406" r="366" fill="url(#halo)" />
        <g stroke="currentColor" strokeWidth=".85">
          <circle cx="650" cy="406" r="252" opacity=".34" />
          <circle cx="650" cy="406" r="276" opacity=".26" strokeDasharray="2 7" />
          <ellipse cx="650" cy="406" rx="382" ry="136" transform="rotate(-31 650 406)" opacity=".54" />
        </g>
        <g className="satellite">
          <circle cx="398" cy="406" r="6" fill="#feb578" />
          <circle cx="398" cy="406" r="12" stroke="#feb578" opacity=".45" />
        </g>
        <g className="sky">
          {Array.from({ length: 112 }, (_, i) => (
            <circle
              key={i}
              cx={218 + ((i * 8311) % 797)}
              cy={58 + (((i + 41) * i * 319) % 715)}
              r={i % 7 === 0 ? 1.65 : 1}
              fill="currentColor"
              opacity={0.18 + (i % 5) / 8}
            />
          ))}
        </g>
        <g fill="currentColor">
          {stars.map(([x, y, s]) => (
            <path
              key={x}
              transform={`translate(${x} ${y}) scale(${s / 10})`}
              d="M0 -14Q1 -1 10 0Q1 1 0 14Q-1 1 -10 0Q-1 -1 0 -14"
            />
          ))}
        </g>
        <rect x="440" y="200" width="420" height="410" fill="url(#dusk)" mask="url(#stripes)" />
        <g className="waves">
          <path d={ridge(-0.56)} stroke="#ffa762" opacity=".43" />
          <path d={ridge(-0.3)} stroke="#ffc677" opacity=".68" />
          {colors.map((color, i) => (
            <path key={color} d={ridge(i)} fill={color} />
          ))}
          <path d={ridge(6)} fill="var(--sky)" />
          <path d={ridge(6.3)} stroke="#ab5676" opacity=".5" />
          <path d={ridge(6.58)} stroke="#9f4c6e" opacity=".32" />
        </g>
      </svg>
    </div>
  )
}
