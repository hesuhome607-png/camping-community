import { useState } from 'react'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded'
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded'
import Photo from './Photo.jsx'
import PhotoCredit from './PhotoCredit.jsx'

// 글 상세 사진 슬라이드. 좌우 버튼, 점, 키보드 화살표로 넘긴다.
function ImageSlider({ images }) {
  const [index, setIndex] = useState(0)
  if (!images.length) return null
  const count = images.length
  const move = (step) => setIndex((i) => (i + step + count) % count)
  const current = images[index]

  const navButton = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    bgcolor: (t) => alpha(t.palette.background.paper, 0.85),
    '&:hover': { bgcolor: 'background.paper' },
  }

  return (
    <Box component="figure" sx={{ m: 0 }}>
      <Box
        component="section"
        aria-roledescription="carousel"
        aria-label="첨부 사진"
        tabIndex={count > 1 ? 0 : undefined}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') move(-1)
          if (e.key === 'ArrowRight') move(1)
        }}
        sx={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', outlineOffset: 4 }}
      >
        <Photo key={current.photo} name={current.photo} alt={current.alt} ratio="16 / 10" eager={index === 0} sizes="(min-width: 900px) 800px, 100vw" widths={[600, 800, 1200, 1600]} />
        {count > 1 && (
          <>
            <IconButton aria-label="이전 사진" onClick={() => move(-1)} sx={{ ...navButton, left: 12 }}>
              <ChevronLeftRoundedIcon />
            </IconButton>
            <IconButton aria-label="다음 사진" onClick={() => move(1)} sx={{ ...navButton, right: 12 }}>
              <ChevronRightRoundedIcon />
            </IconButton>
            <Box sx={{ position: 'absolute', bottom: 12, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 0.75 }}>
              {images.map((img, i) => (
                <Box
                  key={img.alt}
                  component="button"
                  type="button"
                  aria-label={`${i + 1}번째 사진 보기`}
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => setIndex(i)}
                  sx={{
                    width: i === index ? 20 : 8,
                    height: 8,
                    p: 0,
                    border: 0,
                    borderRadius: 999,
                    cursor: 'pointer',
                    bgcolor: i === index ? 'common.white' : (t) => alpha(t.palette.common.white, 0.55),
                    transition: 'width 0.2s',
                  }}
                />
              ))}
            </Box>
            <Typography
              variant="caption"
              aria-live="polite"
              sx={{ position: 'absolute', top: 12, right: 12, px: 1, py: 0.25, borderRadius: 999, color: 'common.white', bgcolor: (t) => alpha(t.palette.common.black, 0.45) }}
            >
              {index + 1} / {count}
            </Typography>
          </>
        )}
      </Box>
      <Box component="figcaption" sx={{ mt: 1, display: 'flex', justifyContent: 'flex-end' }}>
        <PhotoCredit name={current.photo} />
      </Box>
    </Box>
  )
}

export default ImageSlider
