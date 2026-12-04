import { useState } from 'react'
import { Link as RouterLink, useSearchParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import Typography from '@mui/material/Typography'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded'
import EmptyState from '../components/EmptyState.jsx'
import PostGrid from '../components/PostGrid.jsx'
import ProfileHeader from '../components/ProfileHeader.jsx'
import TagChips from '../components/TagChips.jsx'
import UserCommentList from '../components/UserCommentList.jsx'
import { categories, categoryMap } from '../data/categories.js'
import { demoBookmarkIds, postMap } from '../data/posts.js'
import { useDemoAuth } from '../hooks/demoAuthContext.js'
import { commentsByUser, queryPosts, userStats } from '../utils/posts.js'

const tabs = ['posts', 'comments', 'saved']

// 마이페이지: 내 글, 내 댓글, 저장한 글(본인만 보는 탭)
function MyPage() {
  const { user } = useDemoAuth()
  const [params, setParams] = useSearchParams()
  const [savedFilter, setSavedFilter] = useState('')
  const tab = tabs.includes(params.get('tab')) ? params.get('tab') : 'posts'

  const posts = queryPosts({ authorId: user.id })
  const comments = commentsByUser(user.id)
  const saved = demoBookmarkIds.map((id) => postMap[id]).filter(Boolean)
  const savedShown = savedFilter ? saved.filter((p) => p.category === savedFilter) : saved
  const savedCategories = categories.filter((c) => saved.some((p) => p.category === c.slug)).map((c) => c.label)

  return (
    <Container sx={{ pt: { xs: 3, md: 5 } }}>
      <ProfileHeader
        user={user}
        stats={userStats(user.id)}
        actions={
          <>
            <Button component={RouterLink} to="/me/edit" variant="contained" startIcon={<EditOutlinedIcon />}>
              프로필 편집
            </Button>
            <Button component={RouterLink} to={`/users/${encodeURIComponent(user.nickname)}`} variant="outlined" endIcon={<OpenInNewRoundedIcon />}>
              내 공개 프로필 보기
            </Button>
          </>
        }
      />

      <Tabs value={tab} onChange={(_, v) => setParams(v === 'posts' ? {} : { tab: v })} aria-label="내 활동" variant="scrollable" sx={{ mt: 4, mb: 3, borderBottom: 1, borderColor: 'divider' }}>
        <Tab value="posts" label={`내 글 ${posts.length}`} />
        <Tab value="comments" label={`내 댓글 ${comments.length}`} />
        <Tab value="saved" icon={<LockOutlinedIcon sx={{ fontSize: 16 }} />} iconPosition="end" label={`저장한 글 ${saved.length}`} />
      </Tabs>

      <Box role="tabpanel">
        {tab === 'posts' && (posts.length ? <PostGrid posts={posts} /> : <EmptyState compact title="아직 작성한 글이 없어요" />)}
        {tab === 'comments' && (comments.length ? <UserCommentList comments={comments} /> : <EmptyState compact title="아직 남긴 댓글이 없어요" />)}
        {tab === 'saved' && (
          <>
            <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
              <TagChips
                tags={['전체', ...savedCategories]}
                hash={false}
                selected={[savedFilter ? categoryMap[savedFilter].label : '전체']}
                onToggle={(label) => setSavedFilter(categories.find((c) => c.label === label)?.slug ?? '')}
              />
              <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <LockOutlinedIcon sx={{ fontSize: 14 }} aria-hidden />
                저장한 글은 나만 볼 수 있어요
              </Typography>
            </Box>
            {savedShown.length ? <PostGrid key={savedFilter} posts={savedShown} savedIds={demoBookmarkIds} /> : <EmptyState compact title="저장한 글이 없어요" description="마음에 드는 글의 북마크를 눌러 보세요." />}
          </>
        )}
      </Box>
    </Container>
  )
}

export default MyPage
