import { useState } from 'react'
import Box from '@mui/material/Box'
import SceneImage from './SceneImage.jsx'
import { photoSrc, photos } from '../data/photos.js'

const defaultWidths = [400, 800, 1200, 1600]

// Unsplash 사진. 화면 크기에 맞는 해상도를 받고, 못 불러오면 SVG 일러스트를 대신 보여 준다.
function Photo({ name, alt, ratio = '4 / 3', radius = 0, sizes = '100vw', widths = defaultWidths, eager, className, sx }) {
  const photo = photos[name]
  const [failed, setFailed] = useState(false)
  const label = alt ?? photo?.alt

  if (!photo || failed) {
    return <SceneImage scene={photo?.fallback} alt={label} ratio={ratio} radius={radius} anchor="bottom" className={className} sx={sx} />
  }

  return (
    <Box className={className} sx={{ position: 'relative', aspectRatio: ratio, overflow: 'hidden', borderRadius: radius, bgcolor: 'sand.main', ...sx }}>
      <Box
        component="img"
        src={photoSrc(photo.id, widths[Math.min(1, widths.length - 1)])}
        srcSet={widths.map((w) => `${photoSrc(photo.id, w)} ${w}w`).join(', ')}
        sizes={sizes}
        alt={label}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        onError={() => setFailed(true)}
        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: photo.position ?? 'center', display: 'block' }}
      />
    </Box>
  )
}

export default Photo
