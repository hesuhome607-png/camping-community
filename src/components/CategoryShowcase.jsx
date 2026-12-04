import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import NorthEastRoundedIcon from '@mui/icons-material/NorthEastRounded'
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded'
import Photo from './Photo.jsx'
import Reveal from './Reveal.jsx'
import { categories } from '../data/categories.js'

// 카드끼리 겹치는 폭(px). 한 줄에 놓이는 카드 수는 모바일 2, 태블릿·작은 데스크톱 3, 넓은 데스크톱(lg) 6.
const overlap = { xs: 16, sm: 24, lg: 28 }
const perRow = { xs: 2, sm: 3, lg: 6 }
const stagger = { xs: 36, sm: 48, lg: 64 }
const height = { xs: 200, sm: 240, lg: 300 }

// 반응형 값을 카드 순서에 따라 만든다. pos는 줄 안에서의 위치(0부터).
function byBreakpoint(fn) {
  return Object.fromEntries(Object.keys(perRow).map((bp) => [bp, fn(bp)]))
}

// 홈 카테고리 섹션. 머리는 큰 제목 + "전체 글 보기" 알약 버튼,
// 카드는 주황 그라데이션 카드와 사진 카드가 번갈아 엇갈리며 겹친다.
function CategoryShowcase() {
  return (
    <Box component="section" aria-labelledby="categories-title">
      <Reveal>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { sm: 'flex-end' }, justifyContent: 'space-between', gap: 2, mb: { xs: 4, md: 5 } }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Box aria-hidden sx={{ width: 22, height: 22, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'primary.main', color: 'secondary.light' }}>
                <LocalFireDepartmentRoundedIcon sx={{ fontSize: 14 }} />
              </Box>
              <Typography variant="overline" component="p" sx={{ color: 'text.primary', lineHeight: 1 }}>
                CATEGORY
              </Typography>
            </Box>
            <Typography variant="h2" id="categories-title" sx={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.5rem)', letterSpacing: '-0.03em' }}>
              어떤 이야기가 궁금하세요?
            </Typography>
          </Box>
          <Button
            component={RouterLink}
            to="/posts"
            variant="outlined"
            color="inherit"
            endIcon={
              <Box component="span" sx={{ width: 34, height: 34, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'primary.main', color: 'primary.contrastText', transition: 'transform 0.2s' }}>
                <NorthEastRoundedIcon sx={{ fontSize: 18 }} />
              </Box>
            }
            sx={{
              alignSelf: { xs: 'flex-start', sm: 'auto' },
              flexShrink: 0,
              height: 52,
              pl: 3,
              pr: 0.75,
              fontWeight: 700,
              borderColor: 'divider',
              bgcolor: 'background.paper',
              '& .MuiButton-endIcon': { ml: 2, mr: 0 },
              '&:hover': { borderColor: 'primary.main', bgcolor: 'background.paper' },
              '&:hover .MuiButton-endIcon > span': { transform: 'rotate(45deg)' },
            }}
          >
            전체 글 보기
          </Button>
        </Box>
      </Reveal>

      <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', rowGap: { xs: 2, sm: 3 } }}>
        {categories.map((c, i) => {
          const isPhoto = Boolean(c.photo)
          const pos = (bp) => i % perRow[bp]
          const first = (bp) => pos(bp) === 0
          return (
            <Reveal
              component="li"
              key={c.slug}
              delay={i * 0.07}
              sx={{
                position: 'relative',
                zIndex: 10 - i,
                width: byBreakpoint((bp) => `calc((100% + ${overlap[bp] * (perRow[bp] - 1)}px) / ${perRow[bp]})`),
                ml: byBreakpoint((bp) => (first(bp) ? 0 : `${-overlap[bp]}px`)),
                // 줄 안에서 홀수 번째 카드를 아래로 내려 엇갈리게 한다.
                mt: byBreakpoint((bp) => (pos(bp) % 2 === 1 ? `${stagger[bp]}px` : 0)),
                '&:hover, &:focus-within': { zIndex: 20 },
              }}
            >
              <Box
                component={RouterLink}
                to={`/posts?category=${c.slug}`}
                sx={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  height,
                  overflow: 'hidden',
                  textDecoration: 'none',
                  color: isPhoto ? 'common.white' : 'secondary.contrastText',
                  background: isPhoto ? undefined : (t) => `linear-gradient(120deg, ${t.palette.secondary.dark} 0%, ${t.palette.secondary.main} 100%)`,
                  bgcolor: isPhoto ? 'grey.900' : undefined,
                  // 한쪽만 크게 둥근 비대칭 모서리
                  borderRadius: isPhoto
                    ? { xs: '16px 56px 16px 56px', md: '20px 96px 20px 96px' }
                    : { xs: '16px 56px 56px 16px', md: '20px 96px 96px 20px' },
                  boxShadow: (t) => `0 12px 32px ${alpha(t.palette.common.black, 0.12)}`,
                  transition: 'transform 0.3s',
                  '&:hover, &:focus-visible': { transform: 'translateY(-6px)' },
                  '&:hover .arrow, &:focus-visible .arrow': { transform: 'translateX(4px)' },
                  '&:hover .photo, &:focus-visible .photo': { transform: 'scale(1.05)' },
                  '&:focus-visible': { outline: 3, outlineStyle: 'solid', outlineColor: 'primary.main', outlineOffset: 3 },
                }}
              >
                {isPhoto && (
                  <>
                    <Photo className="photo" name={c.photo} alt="" ratio="auto" sizes="(min-width: 1232px) 240px, (min-width: 600px) 33vw, 50vw" widths={[400, 600]} sx={{ position: 'absolute', inset: 0, height: '100%', transition: 'transform 0.6s' }} />
                    <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: (t) => `linear-gradient(to bottom, ${alpha(t.palette.common.black, 0.62)} 0%, ${alpha(t.palette.common.black, 0.15)} 55%, ${alpha(t.palette.common.black, 0.35)} 100%)` }} />
                  </>
                )}
                <Box
                  sx={{
                    position: 'relative',
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    pt: { xs: 2.25, md: 3.5 },
                    pr: { xs: 2, md: 3 },
                    pb: { xs: 2, md: 3 },
                    // 앞 카드에 가려지는 왼쪽 폭만큼 글을 안쪽으로 민다.
                    pl: byBreakpoint((bp) => `${(first(bp) ? 0 : overlap[bp]) + (bp === 'xs' ? 16 : 24)}px`),
                  }}
                >
                  <Typography component="h3" sx={{ fontWeight: 700, fontSize: { xs: '1.0625rem', md: '1.25rem' }, lineHeight: 1.35, wordBreak: 'keep-all' }}>
                    {c.label}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.5, opacity: 0.9, wordBreak: 'keep-all', display: { xs: 'none', sm: 'block' } }}>
                    {c.description}
                  </Typography>
                  <ArrowForwardRoundedIcon className="arrow" aria-hidden sx={{ mt: 'auto', fontSize: 22, transition: 'transform 0.2s' }} />
                </Box>
              </Box>
            </Reveal>
          )
        })}
      </Box>
    </Box>
  )
}

export default CategoryShowcase
