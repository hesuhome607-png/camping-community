import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'
import MoreHorizRoundedIcon from '@mui/icons-material/MoreHorizRounded'
import SubdirectoryArrowRightRoundedIcon from '@mui/icons-material/SubdirectoryArrowRightRounded'
import AuthorChip from './AuthorChip.jsx'
import LikeButton from './LikeButton.jsx'
import CommentForm from './CommentForm.jsx'
import { userMap } from '../data/users.js'
import { useDemoAuth } from '../hooks/demoAuthContext.js'
import { timeAgo } from '../utils/format.js'

// 댓글 한 개: 아바타, 닉네임(+작성자 배지), 시간(+수정됨), 내용, 좋아요, 답글, (본인만) 수정·삭제
function CommentItem({ comment, postAuthorId, isReply, onReply, onEdit, onDelete }) {
  const { user, requireLogin } = useDemoAuth()
  const [menuAnchor, setMenuAnchor] = useState(null)
  const [editing, setEditing] = useState(false)
  const [replying, setReplying] = useState(false)
  const author = userMap[comment.authorId]
  const mine = user?.id === comment.authorId

  if (comment.deleted) {
    return (
      <Box sx={{ py: 2, pl: isReply ? 0 : 0 }}>
        <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
          삭제된 댓글입니다
        </Typography>
      </Box>
    )
  }

  const startReply = () => {
    if (!requireLogin('답글을 남기려면 로그인해 주세요.')) return
    setReplying(true)
  }

  const meta = `${timeAgo(comment.createdAt)}${comment.updatedAt ? ' (수정됨)' : ''}`

  return (
    <Box component="article" sx={{ py: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
        <AuthorChip user={author} size={isReply ? 28 : 32} meta={meta} badge={comment.authorId === postAuthorId ? '작성자' : undefined} sx={{ flexGrow: 1 }} />
        {mine && !editing && (
          <>
            <IconButton size="small" aria-label="댓글 메뉴" aria-haspopup="menu" onClick={(e) => setMenuAnchor(e.currentTarget)}>
              <MoreHorizRoundedIcon fontSize="small" />
            </IconButton>
            <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}>
              <MenuItem
                onClick={() => {
                  setMenuAnchor(null)
                  setEditing(true)
                }}
              >
                수정
              </MenuItem>
              <MenuItem
                sx={{ color: 'error.main' }}
                onClick={() => {
                  setMenuAnchor(null)
                  onDelete(comment.id)
                }}
              >
                삭제
              </MenuItem>
            </Menu>
          </>
        )}
      </Box>

      <Box sx={{ pl: isReply ? 4.5 : 5 }}>
        {editing ? (
          <Box sx={{ mt: 1 }}>
            <CommentForm
              initialValue={comment.content}
              submitLabel="수정"
              label="댓글 수정"
              autoFocus
              onCancel={() => setEditing(false)}
              onSubmit={(text) => {
                onEdit(comment.id, text)
                setEditing(false)
              }}
            />
          </Box>
        ) : (
          <Typography sx={{ mt: 0.75, whiteSpace: 'pre-line', wordBreak: 'break-word' }}>{renderMention(comment.content)}</Typography>
        )}

        {!editing && (
          <Box sx={{ mt: 0.5, ml: -1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <LikeButton count={comment.likes} size="small" target="댓글" />
            <Button size="small" color="inherit" onClick={startReply} sx={{ color: 'text.secondary', minWidth: 0 }}>
              답글
            </Button>
          </Box>
        )}

        {replying && (
          <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
            <SubdirectoryArrowRightRoundedIcon sx={{ color: 'text.secondary', mt: 1.5 }} aria-hidden />
            <Box sx={{ flexGrow: 1 }}>
              <CommentForm
                autoFocus
                label="답글 입력"
                placeholder={`${author?.nickname}님에게 답글 남기기`}
                onCancel={() => setReplying(false)}
                onSubmit={(text) => {
                  onReply(comment, text)
                  setReplying(false)
                }}
              />
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  )
}

// "@닉네임"을 초록 글씨로 강조한다.
function renderMention(text) {
  const match = text.match(/^@(\S+)\s/)
  if (!match) return text
  return (
    <>
      <Box component="span" sx={{ color: 'primary.main', fontWeight: 600 }}>
        @{match[1]}
      </Box>{' '}
      {text.slice(match[0].length)}
    </>
  )
}

export default CommentItem
