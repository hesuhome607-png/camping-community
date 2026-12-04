import Box from '@mui/material/Box'
import { useTheme } from '@mui/material/styles'
import { flicker } from '../animations.js'

// 사진 대신 쓰는 캠핑 풍경 일러스트. 실제 사진은 나중에 이 자리를 바꾸면 된다.
// scene: hero | forest | campfire | meadow | sea | sunset | valley | lake | mountain | snow | table | night
const config = {
  hero: { sky: 'skyNight', stars: true, moon: [330, 50], trees: 'side', tent: [330, 238], fire: [250, 254], glow: true },
  forest: { sky: 'sky', trees: 'dense', tent: [250, 238] },
  campfire: { sky: 'skySunset', trees: 'side', tent: [270, 236], fire: [170, 250] },
  meadow: { sky: 'sky', sun: [320, 70], tent: [200, 240], hills: true },
  sea: { sky: 'skySunset', sun: [200, 175], water: 170, car: [250, 262] },
  sunset: { sky: 'skySunset', sun: [200, 168], water: 170 },
  valley: { sky: 'sky', river: true, trees: 'side', tent: [120, 232] },
  lake: { sky: 'sky', water: 205, trees: 'side', sun: [90, 70] },
  mountain: { sky: 'sky', peaks: true, tent: [212, 182], sun: [320, 60] },
  snow: { sky: 'sky', snow: true, trees: 'dense', tent: [210, 240] },
  table: { sky: 'skySunset', trees: 'side', table: true, fire: [300, 250] },
  night: { sky: 'skyNight', stars: true, tent: [200, 240], glow: true, moon: [310, 60] },
}

const stars = [
  [40, 40], [90, 80], [140, 30], [190, 60], [240, 25], [270, 90], [350, 110], [370, 30], [60, 120], [210, 110],
]

function Tree({ x, y, s = 1, color, cap }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <polygon points="0,-60 -18,-20 18,-20" fill={color} />
      <polygon points="0,-42 -24,0 24,0" fill={color} />
      {cap && <polygon points="0,-60 -8,-42 8,-42" fill={cap} />}
      <rect x="-3" y="0" width="6" height="10" fill={color} />
    </g>
  )
}

// anchor='bottom'이면 넓은 화면에서도 땅·텐트·모닥불이 잘리지 않는다.
function SceneImage({ scene = 'forest', alt, ratio = '4 / 3', radius = 0, anchor = 'center', className, sx }) {
  const theme = useTheme()
  const c = theme.palette.scene
  const cfg = config[scene] ?? config.forest
  const isNight = cfg.sky === 'skyNight'
  const groundColor = cfg.snow ? c.snow : c.ground

  return (
    <Box
      className={className}
      role={alt ? 'img' : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
      sx={{ aspectRatio: ratio, overflow: 'hidden', borderRadius: radius, bgcolor: c[cfg.sky], ...sx }}
    >
      <svg viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio={anchor === 'bottom' ? 'xMidYMax slice' : 'xMidYMid slice'}>
        <rect width="400" height="300" fill={c[cfg.sky]} />
        {cfg.stars && stars.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill={c.snow} opacity="0.8" />)}
        {cfg.moon && <circle cx={cfg.moon[0]} cy={cfg.moon[1]} r="16" fill={c.glow} opacity="0.9" />}
        {cfg.sun && <circle cx={cfg.sun[0]} cy={cfg.sun[1]} r={cfg.water ? 34 : 22} fill={c.sun} />}

        {/* 먼 산 */}
        <polygon
          points={cfg.peaks ? '0,200 70,90 120,150 200,40 270,140 330,80 400,170 400,300 0,300' : '0,170 60,115 120,150 190,90 260,140 330,100 400,150 400,300 0,300'}
          fill={c.far}
          opacity={isNight ? 0.7 : 1}
        />
        {cfg.peaks && <polygon points="200,40 182,72 196,66 204,74 218,68" fill={c.snow} />}

        {/* 물 */}
        {cfg.water && (
          <g>
            <rect x="0" y={cfg.water} width="400" height={300 - cfg.water} fill={c.water} />
            {[0, 1, 2].map((i) => (
              <rect key={i} x={150 + i * 12 - i * i * 6} y={cfg.water + 14 + i * 16} width={100 - i * 20} height="3" rx="1.5" fill={c.sun} opacity="0.55" />
            ))}
          </g>
        )}

        {/* 언덕 */}
        {!cfg.water && <path d={cfg.peaks ? 'M0 230 Q120 170 212 186 T400 220 V300 H0Z' : 'M0 205 Q100 165 200 195 T400 185 V300 H0Z'} fill={cfg.snow ? c.snow : c.mid} opacity={cfg.snow ? 0.85 : 1} />}
        {cfg.river && <path d="M260 196 C 230 230 300 250 250 300 L 330 300 C 360 250 290 230 300 196 Z" fill={c.water} />}

        {/* 나무 */}
        {cfg.trees === 'dense' && (
          <g>
            {[30, 70, 110, 150, 330, 370].map((x, i) => (
              <Tree key={x} x={x} y={230 + (i % 2) * 8} s={0.9 + (i % 3) * 0.15} color={c.near} cap={cfg.snow ? c.snow : undefined} />
            ))}
          </g>
        )}
        {cfg.trees === 'side' && (
          <g>
            {[24, 62, 360].map((x, i) => (
              <Tree key={x} x={x} y={cfg.water ? cfg.water + 4 : 232} s={1 + (i % 2) * 0.2} color={c.near} />
            ))}
          </g>
        )}

        {/* 땅 */}
        {!cfg.water && !cfg.peaks && <path d="M0 250 Q200 232 400 252 V300 H0Z" fill={groundColor} />}
        {cfg.water === 170 && <path d="M0 262 Q200 248 400 266 V300 H0Z" fill={c.ground} opacity="0.9" />}

        {/* 텐트 */}
        {cfg.tent && (
          <g transform={`translate(${cfg.tent[0]} ${cfg.tent[1]})`}>
            {cfg.glow && <ellipse cx="0" cy="6" rx="60" ry="14" fill={c.glow} opacity="0.25" />}
            <polygon points="0,-46 -40,8 40,8" fill={c.tent} />
            <polygon points="0,-46 0,8 40,8" fill={c.tentShade} />
            <polygon points="0,-20 -12,8 12,8" fill={cfg.glow ? c.glow : c.near} />
          </g>
        )}

        {/* 차 */}
        {cfg.car && (
          <g transform={`translate(${cfg.car[0]} ${cfg.car[1]})`}>
            <rect x="-56" y="-26" width="112" height="30" rx="10" fill={c.near} />
            <path d="M-36 -26 L-24 -46 H22 L38 -26 Z" fill={c.near} />
            <path d="M-28 -28 L-20 -42 H-2 V-28 Z M4 -28 V-42 H18 L30 -28 Z" fill={c.sky} opacity="0.8" />
            <circle cx="-30" cy="6" r="9" fill={c.ground} />
            <circle cx="30" cy="6" r="9" fill={c.ground} />
          </g>
        )}

        {/* 테이블 */}
        {cfg.table && (
          <g transform="translate(150 250)">
            <rect x="-70" y="-30" width="140" height="10" rx="4" fill={c.wood} />
            <rect x="-60" y="-20" width="6" height="30" fill={c.wood} />
            <rect x="54" y="-20" width="6" height="30" fill={c.wood} />
            <path d="M-30 -30 a22 16 0 0 1 44 0 Z" fill={c.ground} />
            <rect x="-12" y="-50" width="8" height="6" rx="2" fill={c.ground} />
            <circle cx="40" cy="-36" r="8" fill={c.snow} />
          </g>
        )}

        {/* 모닥불 */}
        {cfg.fire && (
          <g transform={`translate(${cfg.fire[0]} ${cfg.fire[1]})`}>
            <ellipse cx="0" cy="0" rx="46" ry="12" fill={c.glow} opacity="0.3" />
            <rect x="-26" y="-6" width="52" height="8" rx="4" fill={c.wood} transform="rotate(12)" />
            <rect x="-26" y="-6" width="52" height="8" rx="4" fill={c.wood} transform="rotate(-12)" />
            <Box
              component="g"
              sx={{ transformBox: 'fill-box', transformOrigin: 'bottom center', animation: `${flicker} 1.6s ease-in-out infinite` }}
            >
              <path d="M0 -52 C 14 -34 22 -24 18 -10 C 15 -2 -15 -2 -18 -10 C -22 -24 -8 -32 0 -52 Z" fill={c.tent} />
              <path d="M0 -32 C 8 -22 11 -16 9 -8 C 7 -3 -7 -3 -9 -8 C -11 -16 -4 -22 0 -32 Z" fill={c.glow} />
            </Box>
          </g>
        )}
      </svg>
    </Box>
  )
}

export default SceneImage
