// Illustrated still lifes in the site palette.
const W = '#9a8050', R = '#dcc088', B = '#f3e5bd', N = '#050d0a', C = '#f4eee0'
const seq = n => [...Array(n).keys()]
const Blossom = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M0 90C10 50 30 30 70 0M22 48L8 12M42 24L80 34" stroke="#7d7048" strokeWidth="3" fill="none" />
  {[[70,0],[58,8],[8,12],[16,26],[80,34],[66,30],[40,26],[30,40],[52,14],[4,2],[84,44]].map(([a,b],i) =>
    <g key={i} transform={`translate(${a} ${b})`} fill={i % 3 ? R : W}>{seq(5).map(p => <circle key={p} cx={6 * Math.cos(p * 1.257)} cy={6 * Math.sin(p * 1.257)} r="5" />)}<circle r="2" fill="#fbf2d6" /></g>)}
</g>
const Laptop = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <rect width="160" height="102" rx="8" fill={N} /><rect x="7" y="7" width="146" height="88" rx="3" fill={C} />{children}
  <path d="M-18 102H178L168 114H-8Z" fill="#7d7048" /></g>

const scenes = {
  // Kora: a dome camera watching over a doorway
  lens: <><path d="M80 300V150a70 70 0 01140 0V300Z" fill={W} /><path d="M150 82V300" stroke={R} strokeWidth="3" />
    <path d="M110 112L20 290H210Z" fill={C} opacity=".22" />
    <rect x="52" y="56" width="104" height="22" rx="8" fill={C} /><path d="M62 78a42 42 0 0084 0Z" fill={N} />
    <circle cx="104" cy="92" r="17" fill="#0c1220" /><circle cx="104" cy="92" r="8" fill={B} /><circle cx="100" cy="88" r="3" fill={C} /></>,
  // OMNI: a wearable pendant that listens
  orbit: <><path d="M60 -10Q75 140 150 160Q225 140 240 -10" stroke={W} strokeWidth="6" fill="none" />
    {seq(3).map(i => <circle key={i} cx="150" cy="200" r={68 + i * 26} fill="none" stroke={R} strokeWidth="2" opacity={.6 - i * .17} />)}
    <circle cx="150" cy="200" r="52" fill={W} /><circle cx="150" cy="200" r="42" fill="url(#gem)" />
    {[14,30,44,30,14].map((h,i) => <rect key={i} x={126 + i * 11} y={200 - h / 2} width="5" height={h} rx="2.5" fill={C} />)}</>,
  // Machine learning: a processor with growing connections
  net: <>{seq(5).map(i => <path key={i} d={`M${110 + i * 20} 40V250M45 ${120 + i * 20}H255`} stroke={W} strokeWidth="3" />)}
    {seq(5).flatMap(i => [[110 + i * 20, 40], [45, 120 + i * 20], [255, 120 + i * 20]]).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill={R} />)}
    <rect x="85" y="95" width="130" height="130" rx="16" fill={N} /><rect x="107" y="117" width="86" height="86" rx="10" fill={W} />
    <path d="M150 133l8 19 19 8-19 8-8 19-8-19-19-8 19-8Z" fill={B} /></>,
  // Data science: glass columns and a trend line
  waves: <>{[60,95,80,135,175].map((h,i) => <g key={i}><rect x={45 + i * 44} y={270 - h} width="32" height={h} rx="16" fill={i % 2 ? R : W} /><rect x={51 + i * 44} y={282 - h} width="6" height={h - 24} rx="3" fill={C} opacity=".3" /></g>)}
    <path d="M61 180L105 140L149 158L193 100L237 62" stroke={N} strokeWidth="4" fill="none" />{[[61,180],[105,140],[149,158],[193,100],[237,62]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="7" fill={C} stroke={N} strokeWidth="3" />)}
    <rect x="25" y="268" width="250" height="8" fill={N} /></>,
  // Web: a laptop on a table
  layers: <><Laptop x={70} y={135}><rect x="7" y="7" width="146" height="18" fill={W} /><rect x="18" y="36" width="60" height="46" rx="23" fill={R} /><path d="M90 42H140M90 56H130M90 70H140" stroke={N} strokeWidth="5" /></Laptop>
    <rect x="20" y="249" width="260" height="12" fill={W} /><path d="M228 249c-14-10-14-36 0-44h20c14 8 14 34 0 44Z" fill={N} /><Blossom x={212} y={120} s={.95} /></>,
  // Hackathons: a team around one idea
  converge: <><path d="M150 40a38 38 0 0120 70v18h-40v-18a38 38 0 0120-70Z" fill={C} /><path d="M135 136H165M138 146H162" stroke={N} strokeWidth="6" />
    {seq(7).map(i => <path key={i} d="M150 30V8" stroke={W} strokeWidth="4" transform={`rotate(${-90 + i * 30} 150 80)`} />)}
    {[[30,205],[180,205]].map(([x,y]) => <Laptop key={x} x={x} y={y - 30} s={.56}><path d="M24 36H130M24 56H100M24 76H115" stroke={R} strokeWidth="8" /></Laptop>)}
    <Laptop x={96} y={205} s={.68}><path d="M55 30L28 51L55 72M105 30L132 51L105 72" stroke={W} strokeWidth="9" fill="none" /></Laptop><rect x="15" y="282" width="270" height="10" fill={W} /></>,
}
export default function Art({ name }) {
  return <svg className="art" viewBox="0 0 300 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="wall" x2=".6" y2="1"><stop stopColor="#1f4a35" /><stop offset="1" stopColor="#07150e" /></linearGradient>
      <radialGradient id="gem" cx=".35" cy=".3"><stop stopColor="#ecd9a6" /><stop offset="1" stopColor="#5a4a25" /></radialGradient></defs>
    <rect width="300" height="360" fill="url(#wall)" />
    <path d="M0 0L130 0L0 190Z" fill="#fff" opacity=".07" />
    {scenes[name]}
    {name !== 'layers' && <Blossom x={name === 'orbit' ? 6 : 205} y={name === 'orbit' ? 20 : 6} s={.9} />}
  </svg>
}
