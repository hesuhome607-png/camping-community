import { Link as RouterLink, useParams, useSearchParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import EmptyState from '../components/EmptyState.jsx'
import PostGrid from '../components/PostGrid.jsx'
import ProfileHeader from '../components/ProfileHeader.jsx'
import UserCommentList from '../components/UserCommentList.jsx'
import { findUserByNickname } from '../data/users.js'
import { useDemoAuth } from '../hooks/demoAuthContext.js'
import { commentsByUser, queryPosts, userStats } from '../utils/posts.js'

// 공개 프로필. 이메일, 저장한 글, 좋아요 누른 글은 보여 주지 않는다.
function ProfilePage() {
  const { nickname } = useParams()
  const [params, setParams] = useSearchParams()
  const { user: me } = useDemoAuth()
  const user = findUserByNickname(nickname)
  const tab = params.get('tab') === 'comments' ? 'comments' : 'posts'

  if (!user) {
    return (
      <EmptyState
        title="찾을 수 없는 캠퍼예요"
        description="닉네임이 바뀌었거나 없는 회원이에요."
        scene="mountain"
        action={
          <Button component={RouterLink} to="/" variant="contained">
            홈으로
          </Button>
        }
      />
    )
  }

  const posts = queryPosts({ authorId: user.id })
  const comments = commentsByUser(user.id)
  const isMe = me?.id === user.id

  return (
    <Container sx={{ pt: { xs: 3, md: 5 } }}>
      <ProfileHeader
        user={user}
        stats={userStats(user.id)}
        actions={
          isMe && (
            <Button component={RouterLink} to="/me/edit" variant="outlined" startIcon={<EditOutlinedIcon />}>
              프로필 편집
            </Button>
          )
        }
      />
      <Tabs value={tab} onChange={(_, v) => setParams(v === 'posts' ? {} : { tab: v })} aria-label="프로필 활동" sx={{ mt: 4, mb: 3, borderBottom: 1, borderColor: 'divider' }}>
        <Tab value="posts" label={`작성한 글 ${posts.length}`} />
        <Tab value="comments" label={`댓글 ${comments.length}`} />
      </Tabs>
      <Box role="tabpanel" aria-label={tab === 'posts' ? '작성한 글' : '댓글'}>
        {tab === 'posts' &&
          (posts.length ? <PostGrid posts={posts} /> : <EmptyState compact title="아직 작성한 글이 없어요" />)}
        {tab === 'comments' &&
          (comments.length ? <UserCommentList comments={comments} /> : <EmptyState compact title="아직 남긴 댓글이 없어요" />)}
      </Box>
    </Container>
  )
}

export default ProfilePage
