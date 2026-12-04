import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import { alpha } from '@mui/material/styles'
import { photos, unsplashHome, withUtm } from '../data/photos.js'

// "Photo by 작가 on Unsplash" 출처 표기. overlay는 사진 위 구석에 작게 올린다.
function PhotoCredit({ name, overlay, sx }) {
  const photo = photos[name]
  if (!photo) return null
  const linkSx = { color: 'inherit', textDecorationColor: 'inherit' }
  return (
    <Box
      component="p"
      sx={{
        m: 0,
        fontSize: '0.75rem',
        lineHeight: 1.5,
        color: overlay ? 'common.white' : 'text.secondary',
        ...(overlay && {
          position: 'absolute',
          right: 12,
          bottom: 12,
          zIndex: 1,
          px: 1,
          py: 0.25,
          borderRadius: 999,
          bgcolor: (t) => alpha(t.palette.common.black, 0.4),
          backdropFilter: 'blur(4px)',
        }),
        ...sx,
      }}
    >
      Photo by{' '}
      <Link href={withUtm(photo.authorUrl)} target="_blank" rel="noopener noreferrer" underline="always" sx={linkSx}>
        {photo.author}
      </Link>{' '}
      on{' '}
      <Link href={unsplashHome} target="_blank" rel="noopener noreferrer" underline="always" sx={linkSx}>
        Unsplash
      </Link>
    </Box>
  )
}

export default PhotoCredit
