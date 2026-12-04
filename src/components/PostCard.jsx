import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded'
import Photo from './Photo.jsx'
import BookmarkButton from './BookmarkButton.jsx'
import UserAvatar from './UserAvatar.jsx'
import CategoryIcon from './CategoryIcon.jsx'
import { categoryMap } from '../data/categories.js'
import { userMap } from '../data/users.js'
import { formatCount, timeAgo } from '../utils/format.js'

// 사진 카드. 제목 링크가 카드 전체를 덮고, 저장 버튼과 작성자는 그 위에 올라온다.
function PostCard({ post, saved = false, showCategory = true }) {
  const author = userMap[post.authorId]
  const cover = post.images[0]

  return (
    <Card
      component="article"
      sx={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '20px',
        transition: 'border-color 0.2s',
        '&:hover': { borderColor: 'primary.main' },
        '&:hover .cover': { transform: 'scale(1.03)' },
        '&:focus-within': { borderColor: 'primary.main' },
      }}
    >
      <Box sx={{ position: 'relative', overflow: 'hidden' }}>
        {cover ? (
          <Photo className="cover" name={cover.photo} alt={cover.alt} sizes="(min-width: 900px) 300px, (min-width: 600px) 50vw, 100vw" widths={[400, 600, 800]} sx={{ transition: 'transform 0.6s' }} />
        ) : (
          <Box
            sx={{
              aspectRatio: '4 / 3',
              bgcolor: 'sand.main',
              color: 'sand.contrastText',
              p: 2.5,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <CategoryIcon slug={post.category} />
            <Typography variant="body2" sx={{ display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {post.content}
            </Typography>
          </Box>
        )}
        <Box sx={{ position: 'absolute', top: 10, right: 10 }}>
          <BookmarkButton initialSaved={saved} overlay={Boolean(cover)} size="small" />
        </Box>
      </Box>

      <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 0.75, flexGrow: 1 }}>
        {showCategory && (
          <Typography variant="overline" color="primary" component="p" sx={{ lineHeight: 1.4 }}>
            {categoryMap[post.category].label}
          </Typography>
        )}
        <Typography variant="h4" component="h3" sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          <Box
            component={RouterLink}
            to={`/posts/${post.id}`}
            sx={{
              color: 'inherit',
              textDecoration: 'none',
              '&::after': { content: '""', position: 'absolute', inset: 0 },
              '&:focus-visible': { outline: 'none' },
              '&:focus-visible::after': { outline: 2, outlineColor: 'primary.main', outlineStyle: 'solid', borderRadius: '20px' },
            }}
          >
            {post.title}
          </Box>
        </Typography>
        {post.place && (
          <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <PlaceRoundedIcon sx={{ fontSize: 16 }} aria-hidden />
            {post.place}
          </Typography>
        )}
        <Box sx={{ mt: 'auto', pt: 1, display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
          <UserAvatar user={author} size={24} />
          <Typography variant="caption" noWrap sx={{ flexGrow: 1, minWidth: 0 }}>
            {author?.nickname} · {timeAgo(post.createdAt)}
          </Typography>
          <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }} aria-label={`좋아요 ${post.likes}개`}>
            <FavoriteBorderRoundedIcon sx={{ fontSize: 16 }} aria-hidden />
            <Typography variant="caption">{formatCount(post.likes)}</Typography>
          </Box>
          <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }} aria-label={`댓글 ${post.comments}개`}>
            <ChatBubbleOutlineRoundedIcon sx={{ fontSize: 15 }} aria-hidden />
            <Typography variant="caption">{formatCount(post.comments)}</Typography>
          </Box>
        </Box>
      </Box>
    </Card>
  )
}

export default PostCard
