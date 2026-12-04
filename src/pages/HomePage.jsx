import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import Photo from '../components/Photo.jsx'
import PhotoCredit from '../components/PhotoCredit.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import PostCard from '../components/PostCard.jsx'
import PostListItem from '../components/PostListItem.jsx'
import TagChips from '../components/TagChips.jsx'
import CategoryIcon from '../components/CategoryIcon.jsx'
import { campingStyles, categories, popularTags } from '../data/categories.js'
import { queryPosts } from '../utils/posts.js'
import { fadeUp } from '../animations.js'
import { easeOutQuart, serifFont } from '../theme.js'

const sectionGap = { xs: 8, md: 12 }

function HomePage() {
  const latestReviews = queryPosts({ category: 'review' }).slice(0, 4)
  const latestQuestions = queryPosts({ category: 'qna' }).slice(0, 5)
  const popular = queryPosts({ sort: 'popular' }).slice(0, 5)

  return (
    <>
      {/* 히어로 */}
      <Box component="section" aria-labelledby="hero-title" sx={{ position: 'relative', overflow: 'hidden', minHeight: { xs: 460, md: 560 }, display: 'flex', alignItems: 'flex-end' }}>
        <Photo name="hero" ratio="auto" eager widths={[800, 1200, 1600, 2400]} sx={{ position: 'absolute', inset: 0, height: '100%' }} />
        <Box
          aria-hidden
          sx={{ position: 'absolute', inset: 0, background: (t) => `linear-gradient(90deg, ${alpha(t.palette.common.black, 0.55)} 0%, ${alpha(t.palette.common.black, 0.15)} 60%, transparent 100%), linear-gradient(to top, ${alpha(t.palette.common.black, 0.6)} 5%, transparent 55%)` }}
        />
        <PhotoCredit name="hero" overlay sx={{ top: 16, bottom: 'auto', right: 16 }} />
        <Container sx={{ position: 'relative', pb: { xs: 6, md: 10 }, color: 'common.white' }}>
          <Box sx={{ maxWidth: 560, animation: `${fadeUp} 0.8s ${easeOutQuart} both` }}>
            <Typography variant="overline" component="p" sx={{ opacity: 0.85 }}>
              CAMPING COMMUNITY
            </Typography>
            <Typography variant="h1" id="hero-title" sx={{ mt: 1, fontSize: 'clamp(2rem, 5vw, 2.75rem)' }}>
              오늘 밤, 모닥불 앞에서
              <br />
              캠핑 이야기를 나눠요
            </Typography>
            <Typography sx={{ mt: 2, opacity: 0.9 }}>캠핑장 후기, 장비 이야기, 캠핑 요리까지. 다녀온 이야기를 사진과 함께 남겨 주세요.</Typography>
            <Box sx={{ mt: 4, display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <Button component={RouterLink} to="/write" variant="contained" color="secondary" size="large" startIcon={<EditRoundedIcon />}>
                글쓰기
              </Button>
              <Button
                component={RouterLink}
                to="/posts"
                variant="outlined"
                size="large"
                sx={{ color: 'common.white', borderColor: (t) => alpha(t.palette.common.white, 0.6), '&:hover': { borderColor: 'common.white', bgcolor: (t) => alpha(t.palette.common.white, 0.1) } }}
              >
                둘러보기
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container>
        {/* 캠핑 스타일 3갈래 */}
        <Box component="section" aria-labelledby="styles-title" sx={{ mt: { xs: -4, md: -6 }, position: 'relative' }}>
          <Typography id="styles-title" variant="h2" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
            캠핑 스타일로 찾아보기
          </Typography>
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(3, minmax(0, 1fr))' } }}>
            {campingStyles.map((style, i) => (
              <Reveal key={style.tag} delay={i * 0.08}>
                <Box
                  component={RouterLink}
                  to={`/posts?tag=${encodeURIComponent(style.tag)}`}
                  sx={{
                    position: 'relative',
                    display: 'block',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    color: 'common.white',
                    textDecoration: 'none',
                    border: 4,
                    borderColor: 'background.default',
                    '&:hover .scene, &:focus-visible .scene': { transform: 'scale(1.05)' },
                    '&:focus-visible': { outline: 3, outlineColor: 'primary.main', outlineStyle: 'solid' },
                  }}
                >
                  <Photo className="scene" name={style.photo} ratio="16 / 10" sizes="(min-width: 600px) 33vw, 100vw" widths={[400, 600, 800]} sx={{ transition: 'transform 0.6s' }} />
                  <Box sx={{ position: 'absolute', inset: 0, p: 2.5, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', background: (t) => `linear-gradient(to top, ${alpha(t.palette.common.black, 0.55)}, transparent 65%)` }}>
                    <Typography sx={{ fontFamily: serifFont, fontWeight: 700, fontSize: '1.375rem' }}>{style.title}</Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      {style.description} <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} aria-hidden />
                    </Typography>
                  </Box>
                </Box>
              </Reveal>
            ))}
          </Box>
        </Box>

        {/* 카테고리 바로가기 */}
        <Box component="section" aria-labelledby="categories-title" sx={{ mt: sectionGap }}>
          <Reveal>
            <SectionHeader eyebrow="CATEGORY" title="어떤 이야기가 궁금하세요?" id="categories-title" />
          </Reveal>
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: 1.5, gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', sm: 'repeat(3, minmax(0, 1fr))', md: 'repeat(6, minmax(0, 1fr))' } }}>
            {categories.map((c, i) => (
              <Reveal component="li" key={c.slug} delay={i * 0.05}>
                <Box
                  component={RouterLink}
                  to={`/posts?category=${c.slug}`}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.5,
                    p: 2.5,
                    borderRadius: '16px',
                    border: 1,
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                    color: 'text.primary',
                    textDecoration: 'none',
                    transition: 'border-color 0.2s, background-color 0.2s',
                    '&:hover, &:focus-visible': { borderColor: 'primary.main', bgcolor: 'primary.light' },
                    '&:focus-visible': { outline: 'none' },
                  }}
                >
                  <Box sx={{ width: 44, height: 44, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'sand.main', color: 'primary.main' }}>
                    <CategoryIcon slug={c.slug} />
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>{c.label}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {c.description}
                    </Typography>
                  </Box>
                </Box>
              </Reveal>
            ))}
          </Box>

          <Reveal sx={{ mt: 4, display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            <Typography variant="body2" sx={{ fontWeight: 700, flexShrink: 0 }}>
              인기 태그
            </Typography>
            <TagChips tags={popularTags} linkable size="medium" />
          </Reveal>
        </Box>

        {/* 최신 후기 */}
        <Box component="section" aria-labelledby="reviews-title" sx={{ mt: sectionGap }}>
          <Reveal>
            <SectionHeader eyebrow="LATEST REVIEW" title="최신 캠핑장 후기" moreTo="/posts?category=review" id="reviews-title" />
          </Reveal>
          <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' } }}>
            {latestReviews.map((post, i) => (
              <Reveal key={post.id} delay={i * 0.08}>
                <PostCard post={post} showCategory={false} />
              </Reveal>
            ))}
          </Box>
        </Box>

        {/* 최신 질문 + 인기글 */}
        <Box sx={{ mt: sectionGap, display: 'grid', gap: { xs: 8, md: 6 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.4fr) minmax(0, 1fr)' } }}>
          <Box component="section" aria-labelledby="questions-title">
            <Reveal>
              <SectionHeader eyebrow="Q&A" title="최신 질문" moreTo="/posts?category=qna" id="questions-title" />
            </Reveal>
            <Reveal sx={{ borderTop: 1, borderColor: 'divider' }}>
              {latestQuestions.map((post) => (
                <PostListItem key={post.id} post={post} showCategory={false} />
              ))}
            </Reveal>
          </Box>
          <Box component="section" aria-labelledby="popular-title">
            <Reveal>
              <SectionHeader eyebrow="HOT" title="요즘 인기 있는 글" moreTo="/posts?sort=popular" id="popular-title" />
            </Reveal>
            <Reveal>
              <Box component="ol" sx={{ m: 0, p: 2, listStyle: 'none', borderRadius: '20px', bgcolor: 'sand.main' }}>
                {popular.map((post, i) => (
                  <Box component="li" key={post.id} sx={{ display: 'flex', alignItems: 'center', gap: 2, '& + &': { borderTop: 1, borderColor: 'sand.dark' } }}>
                    <Typography sx={{ fontFamily: serifFont, fontWeight: 700, fontSize: '1.5rem', color: i < 3 ? 'secondary.dark' : 'sand.contrastText', width: 24, textAlign: 'center' }}>
                      {i + 1}
                    </Typography>
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <PostListItem post={post} dense showCategory />
                    </Box>
                  </Box>
                ))}
              </Box>
            </Reveal>
          </Box>
        </Box>
      </Container>
    </>
  )
}

export default HomePage
