import { useState } from 'react'
import Box from '@mui/material/Box'
import Pagination from '@mui/material/Pagination'
import PostCard from './PostCard.jsx'

const PER_PAGE = 8

// 프로필·마이페이지의 카드 그리드 + 페이지 나눔
function PostGrid({ posts, savedIds = [] }) {
  const [page, setPage] = useState(1)
  const pageCount = Math.ceil(posts.length / PER_PAGE)
  const shown = posts.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  return (
    <>
      <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' } }}>
        {shown.map((post) => (
          <PostCard key={post.id} post={post} saved={savedIds.includes(post.id)} />
        ))}
      </Box>
      {pageCount > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination count={pageCount} page={page} onChange={(_, p) => setPage(p)} shape="rounded" color="primary" />
        </Box>
      )}
    </>
  )
}

export default PostGrid
