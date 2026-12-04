import { useState } from 'react'
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Container from '@mui/material/Container'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Snackbar from '@mui/material/Snackbar'
import Typography from '@mui/material/Typography'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded'
import LinkRoundedIcon from '@mui/icons-material/LinkRounded'
import MoreVertRoundedIcon from '@mui/icons-material/MoreVertRounded'
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded'
import AuthorChip from '../components/AuthorChip.jsx'
import BookmarkButton from '../components/BookmarkButton.jsx'
import CommentSection from '../components/CommentSection.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ImageSlider from '../components/ImageSlider.jsx'
import LikeButton from '../components/LikeButton.jsx'
import PostCard from '../components/PostCard.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import TagChips from '../components/TagChips.jsx'
import CategoryIcon from '../components/CategoryIcon.jsx'
import { categoryMap } from '../data/categories.js'
import { demoBookmarkIds, postMap } from '../data/posts.js'
import { userMap } from '../data/users.js'
import { useDemoAuth } from '../hooks/demoAuthContext.js'
import { formatCount, formatDate } from '../utils/format.js'
import { queryPosts } from '../utils/posts.js'

function PostDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useDemoAuth()
  const [menuAnchor, setMenuAnchor] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [toast, setToast] = useState('')
  const post = postMap[Number(id)]

  if (!post) {
    return (
      <EmptyState
        title="글을 찾을 수 없어요"
        description="삭제되었거나 주소가 잘못되었어요."
        action={
          <Button component={RouterLink} to="/posts" variant="contained">
            목록으로
          </Button>
        }
      />
    )
  }

  const author = userMap[post.authorId]
  const category = categoryMap[post.category]
  const mine = user?.id === post.authorId
  const saved = Boolean(user) && demoBookmarkIds.includes(post.id)
  const related = queryPosts({ category: post.category }).filter((p) => p.id !== post.id).slice(0, 3)

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setToast('링크를 복사했어요')
    } catch {
      setToast('링크를 복사하지 못했어요')
    }
  }

  return (
    <Container sx={{ pt: { xs: 3, md: 5 } }}>
      <Box sx={{ maxWidth: 800, mx: 'auto' }}>
        <Button component={RouterLink} to={`/posts?category=${post.category}`} color="inherit" startIcon={<ArrowBackRoundedIcon />} sx={{ color: 'text.secondary', ml: -1, mb: 2 }}>
          {category.label}
        </Button>

        <Box component="article" aria-labelledby="post-title">
          <Box component="header">
            <Chip icon={<CategoryIcon slug={post.category} />} label={category.label} size="small" sx={{ bgcolor: 'primary.light', color: 'primary.main', '& .MuiChip-icon': { color: 'primary.main' } }} />
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mt: 1.5 }}>
              <Typography variant="h2" component="h1" id="post-title" sx={{ flexGrow: 1, wordBreak: 'keep-all' }}>
                {post.title}
              </Typography>
              <Box sx={{ mt: 0.25 }}>
                <BookmarkButton key={`${post.id}-${saved}`} initialSaved={saved} />
              </Box>
            </Box>
            {post.place && (
              <Typography color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                <PlaceRoundedIcon fontSize="small" aria-hidden />
                {post.place}
              </Typography>
            )}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 3, pb: 3, borderBottom: 1, borderColor: 'divider' }}>
              <AuthorChip user={author} size={44} meta={`${formatDate(post.createdAt)} · 조회 ${formatCount(post.views)}`} sx={{ flexGrow: 1 }} />
              {mine && (
                <>
                  <IconButton aria-label="글 메뉴" aria-haspopup="menu" onClick={(e) => setMenuAnchor(e.currentTarget)}>
                    <MoreVertRoundedIcon />
                  </IconButton>
                  <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}>
                    <MenuItem onClick={() => navigate(`/posts/${post.id}/edit`)}>수정</MenuItem>
                    <MenuItem
                      sx={{ color: 'error.main' }}
                      onClick={() => {
                        setMenuAnchor(null)
                        setConfirmDelete(true)
                      }}
                    >
                      삭제
                    </MenuItem>
                  </Menu>
                </>
              )}
            </Box>
          </Box>

          {post.images.length > 0 && (
            <Box sx={{ mt: 4 }}>
              <ImageSlider key={post.id} images={post.images} />
            </Box>
          )}

          <Typography component="div" sx={{ mt: 4, fontSize: '1.0625rem', lineHeight: 1.85, whiteSpace: 'pre-line', wordBreak: 'keep-all' }}>
            {post.content}
          </Typography>

          <TagChips tags={post.tags} linkable size="medium" sx={{ mt: 4 }} />

          <Box sx={{ mt: 4, py: 2, display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', borderTop: 1, borderBottom: 1, borderColor: 'divider' }}>
            <LikeButton key={post.id} count={post.likes} />
            <Button
              color="inherit"
              startIcon={<ChatBubbleOutlineRoundedIcon />}
              onClick={() => document.getElementById('comments-title')?.scrollIntoView({ behavior: 'smooth' })}
              sx={{ color: 'text.secondary' }}
            >
              댓글 {post.comments}
            </Button>
            <Box sx={{ flexGrow: 1 }} />
            <BookmarkButton key={`${post.id}-${saved}-row`} initialSaved={saved} />
            <IconButton aria-label="링크 복사" onClick={copyLink} sx={{ color: 'text.secondary' }}>
              <LinkRoundedIcon />
            </IconButton>
          </Box>
        </Box>

        <CommentSection key={post.id} post={post} />
      </Box>

      {related.length > 0 && (
        <Box component="section" aria-labelledby="related-title" sx={{ mt: { xs: 8, md: 12 } }}>
          <Divider sx={{ mb: { xs: 6, md: 8 } }} />
          <SectionHeader eyebrow="MORE" title={`${category.label} 더 보기`} moreTo={`/posts?category=${post.category}`} id="related-title" />
          <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(3, minmax(0, 1fr))' } }}>
            {related.map((p) => (
              <PostCard key={p.id} post={p} showCategory={false} />
            ))}
          </Box>
        </Box>
      )}

      <Dialog open={confirmDelete} onClose={() => setConfirmDelete(false)} maxWidth="xs" fullWidth>
        <DialogTitle>글을 삭제할까요?</DialogTitle>
        <DialogContent>
          <DialogContentText>댓글과 답글도 함께 삭제돼요. 디자인 초안이라 실제로 지워지지는 않아요.</DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button color="inherit" onClick={() => setConfirmDelete(false)}>
            취소
          </Button>
          <Button color="error" variant="contained" onClick={() => navigate(`/posts?category=${post.category}`)}>
            삭제
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={Boolean(toast)} autoHideDuration={2500} onClose={() => setToast('')} message={toast} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} />
    </Container>
  )
}

export default PostDetailPage
