import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import Snackbar from '@mui/material/Snackbar'
import CommentItem from './CommentItem.jsx'
import CommentForm from './CommentForm.jsx'
import { commentsForPost } from '../data/comments.js'
import { userMap } from '../data/users.js'
import { useDemoAuth } from '../hooks/demoAuthContext.js'

const PAGE = 20
const REPLY_PREVIEW = 3

// 댓글 영역: 댓글 수와 정렬 → 입력창 → 목록. 초안이라 바뀐 내용은 새로고침하면 사라진다.
function CommentSection({ post }) {
  const { user } = useDemoAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [items, setItems] = useState(() => commentsForPost(post.id))
  const [sort, setSort] = useState('oldest')
  const [visible, setVisible] = useState(PAGE)
  const [expanded, setExpanded] = useState({})
  const [toast, setToast] = useState('')

  const total = items.filter((c) => !c.deleted).length

  const threads = useMemo(() => {
    const roots = items.filter((c) => !c.parentId)
    roots.sort((a, b) => (sort === 'oldest' ? 1 : -1) * (new Date(a.createdAt) - new Date(b.createdAt)))
    return roots.map((root) => ({
      root,
      replies: items.filter((c) => c.parentId === root.id).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
    }))
  }, [items, sort])

  const add = (content, parentId = null) => {
    setItems((list) => [...list, { id: Date.now(), postId: post.id, parentId, authorId: user.id, content, createdAt: new Date().toISOString(), likes: 0 }])
    setToast('등록했어요 (초안이라 저장되지는 않아요)')
  }

  // 답글에 답글을 달면 같은 묶음 맨 아래에 @닉네임을 붙여 넣는다(1단계 깊이).
  const reply = (target, content) => {
    const parentId = target.parentId ?? target.id
    const prefix = target.parentId ? `@${userMap[target.authorId]?.nickname} ` : ''
    add(prefix + content, parentId)
    setExpanded((e) => ({ ...e, [parentId]: true }))
  }

  const edit = (id, content) => {
    setItems((list) => list.map((c) => (c.id === id ? { ...c, content, updatedAt: new Date().toISOString() } : c)))
  }

  // 답글이 있으면 "삭제된 댓글입니다"로 남기고, 없으면 지운다.
  const remove = (id) => {
    setItems((list) => {
      const hasReplies = list.some((c) => c.parentId === id)
      return hasReplies ? list.map((c) => (c.id === id ? { ...c, deleted: true, content: '' } : c)) : list.filter((c) => c.id !== id)
    })
    setToast('댓글을 삭제했어요')
  }

  return (
    <Box component="section" aria-labelledby="comments-title" sx={{ mt: 6 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h3" component="h2" id="comments-title">
          댓글{' '}
          <Box component="span" sx={{ color: 'primary.main' }}>
            {total}
          </Box>
        </Typography>
        <ToggleButtonGroup size="small" exclusive value={sort} onChange={(_, v) => v && setSort(v)} aria-label="댓글 정렬">
          <ToggleButton value="oldest" sx={{ px: 1.5, borderRadius: 999 }}>
            등록순
          </ToggleButton>
          <ToggleButton value="latest" sx={{ px: 1.5, borderRadius: 999 }}>
            최신순
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {user ? (
        <CommentForm onSubmit={(text) => add(text)} />
      ) : (
        <Button
          fullWidth
          variant="outlined"
          size="large"
          onClick={() => navigate('/login', { state: { from: location.pathname } })}
          sx={{ borderStyle: 'dashed', borderRadius: '12px', py: 2.5 }}
        >
          로그인하고 댓글 남기기
        </Button>
      )}

      {threads.length === 0 ? (
        <Typography color="text.secondary" sx={{ py: 6, textAlign: 'center' }}>
          아직 댓글이 없어요. 첫 댓글을 남겨 주세요.
        </Typography>
      ) : (
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, mt: 2 }}>
          {threads.slice(0, visible).map(({ root, replies }) => {
            const open = expanded[root.id]
            const shown = open ? replies : replies.slice(0, REPLY_PREVIEW)
            return (
              <Box component="li" key={root.id} sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <CommentItem comment={root} postAuthorId={post.authorId} onReply={reply} onEdit={edit} onDelete={remove} />
                {replies.length > 0 && (
                  <Box component="ol" sx={{ listStyle: 'none', m: 0, mb: 2, ml: { xs: 2, sm: 5 }, pl: 2, borderLeft: 2, borderColor: 'sand.main' }}>
                    {shown.map((r) => (
                      <li key={r.id}>
                        <CommentItem comment={r} postAuthorId={post.authorId} isReply onReply={reply} onEdit={edit} onDelete={remove} />
                      </li>
                    ))}
                    {!open && replies.length > REPLY_PREVIEW && (
                      <li>
                        <Button size="small" onClick={() => setExpanded((e) => ({ ...e, [root.id]: true }))}>
                          답글 {replies.length - REPLY_PREVIEW}개 더 보기
                        </Button>
                      </li>
                    )}
                  </Box>
                )}
              </Box>
            )
          })}
        </Box>
      )}

      {threads.length > visible && (
        <Button fullWidth color="inherit" onClick={() => setVisible((v) => v + PAGE)} sx={{ mt: 2, color: 'text.secondary' }}>
          댓글 더 보기
        </Button>
      )}

      <Snackbar open={Boolean(toast)} autoHideDuration={2500} onClose={() => setToast('')} message={toast} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }} />
    </Box>
  )
}

export default CommentSection
