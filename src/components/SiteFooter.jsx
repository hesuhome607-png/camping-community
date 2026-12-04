import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import BrandLogo from './BrandLogo.jsx'
import { categories } from '../data/categories.js'
import { unsplashHome } from '../data/photos.js'

function SiteFooter() {
  return (
    <Box component="footer" sx={{ mt: { xs: 8, md: 12 }, py: 6, borderTop: 1, borderColor: 'divider', bgcolor: 'sand.main' }}>
      <Container sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.4fr) minmax(0, 1fr)' } }}>
        <Box>
          <BrandLogo />
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2, maxWidth: 360 }}>
            캠핑장 후기, 장비 이야기, 캠핑 요리를 나누는 모닥불 같은 커뮤니티예요.
          </Typography>
          <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 2 }}>
            디자인 초안 · 모든 글과 회원은 예시 데이터예요. 사진은{' '}
            <Link href={unsplashHome} target="_blank" rel="noopener noreferrer" color="inherit" underline="always">
              Unsplash
            </Link>{' '}
            작가들의 작품이에요(Unsplash License).
          </Typography>
        </Box>
        <Box component="nav" aria-label="바닥글 카테고리">
          <Typography variant="overline" component="p" color="text.secondary">
            카테고리
          </Typography>
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link component={RouterLink} to={`/posts?category=${c.slug}`} color="text.primary" variant="body2">
                  {c.label}
                </Link>
              </li>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default SiteFooter
