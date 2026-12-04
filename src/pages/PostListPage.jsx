import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import InputBase from '@mui/material/InputBase'
import IconButton from '@mui/material/IconButton'
import Pagination from '@mui/material/Pagination'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import CategoryTabs from '../components/CategoryTabs.jsx'
import TagChips from '../components/TagChips.jsx'
import PostCard from '../components/PostCard.jsx'
import PostListItem from '../components/PostListItem.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Reveal from '../components/Reveal.jsx'
import { categoryMap, popularTags, sortOptions } from '../data/categories.js'
import { queryPosts } from '../utils/posts.js'

// 게시글 목록. 필터는 모두 URL 쿼리에 담아서 같은 주소로 같은 화면이 다시 열린다.
function PostListPage() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? ''
  const tag = params.get('tag') ?? ''
  const sort = params.get('sort') ?? 'latest'
  const q = params.get('q') ?? ''
  const page = Number(params.get('page') ?? 1)
  const [keyword, setKeyword] = useState(q)
  const [syncedQ, setSyncedQ] = useState(q)
  if (q !== syncedQ) {
    setSyncedQ(q)
    setKeyword(q)
  }

  const info = categoryMap[category]
  const layout = info?.layout ?? 'list'
  const perPage = layout === 'grid' ? 8 : 10
  const posts = queryPosts({ category, tag, sort, q })
  const pageCount = Math.max(1, Math.ceil(posts.length / perPage))
  const shown = posts.slice((page - 1) * perPage, page * perPage)

  // 값이 비면 쿼리에서 뺀다. 필터가 바뀌면 1페이지로 돌아간다.
  const update = (changes) => {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)))
    if (!('page' in changes)) next.delete('page')
    setParams(next)
  }

  const title = q ? `‘${q}’ 검색 결과` : tag && !info ? `#${tag}` : (info?.label ?? '전체 글')
  const description = q || (tag && !info) ? `${posts.length}개의 글을 찾았어요` : (info?.description ?? '모닥불에 올라온 모든 이야기')

  return (
    <Container sx={{ pt: { xs: 4, md: 6 } }}>
      <Box component="header" sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { md: 'flex-end' }, justifyContent: 'space-between', gap: 2, mb: 3 }}>
        <Box>
          <Typography variant="h2" component="h1">
            {title}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            {description}
          </Typography>
        </Box>
        <Box
          component="form"
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
            update({ q: keyword.trim() })
          }}
          sx={{ display: 'flex', alignItems: 'center', gap: 1, pl: 2, pr: 0.5, height: 44, width: { xs: '100%', md: 320 }, borderRadius: 999, border: 1, borderColor: 'divider', bgcolor: 'background.paper', '&:focus-within': { borderColor: 'primary.main' } }}
        >
          <SearchRoundedIcon fontSize="small" sx={{ color: 'text.secondary' }} aria-hidden />
          <InputBase value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="제목, 본문 검색" inputProps={{ 'aria-label': '게시글 검색' }} sx={{ flexGrow: 1 }} />
          {q && (
            <IconButton size="small" aria-label="검색어 지우기" onClick={() => update({ q: '' })}>
              <CloseRoundedIcon fontSize="small" />
            </IconButton>
          )}
        </Box>
      </Box>

      <CategoryTabs value={category} onChange={(v) => update({ category: v })} />

      <Box sx={{ mt: 2.5, mb: 3, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { md: 'center' }, justifyContent: 'space-between', gap: 2 }}>
        <TagChips tags={popularTags} selected={tag ? [tag] : []} onToggle={(t) => update({ tag: t === tag ? '' : t })} />
        <ToggleButtonGroup size="small" exclusive value={sort} onChange={(_, v) => v && update({ sort: v === 'latest' ? '' : v })} aria-label="정렬" sx={{ flexShrink: 0 }}>
          {sortOptions.map((o) => (
            <ToggleButton key={o.value} value={o.value} sx={{ px: 2 }}>
              {o.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>

      {shown.length === 0 ? (
        <EmptyState
          compact
          title="조건에 맞는 글이 없어요"
          description="다른 태그나 검색어로 찾아보세요."
          action={
            <Button variant="outlined" onClick={() => setParams(category ? { category } : {})}>
              필터 초기화
            </Button>
          }
        />
      ) : layout === 'grid' ? (
        <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' } }}>
          {shown.map((post, i) => (
            <Reveal key={post.id} delay={(i % 4) * 0.06}>
              <PostCard post={post} showCategory={!category} />
            </Reveal>
          ))}
        </Box>
      ) : (
        <Box sx={{ borderTop: 1, borderColor: 'divider' }}>
          {shown.map((post) => (
            <PostListItem key={post.id} post={post} showCategory={!category} />
          ))}
        </Box>
      )}

      {pageCount > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
          <Pagination
            count={pageCount}
            page={Math.min(page, pageCount)}
            onChange={(_, p) => {
              update({ page: p > 1 ? String(p) : '' })
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            shape="rounded"
            color="primary"
          />
        </Box>
      )}
    </Container>
  )
}

export default PostListPage
