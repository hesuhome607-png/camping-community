import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import IconButton from '@mui/material/IconButton'
import Snackbar from '@mui/material/Snackbar'
import Button from '@mui/material/Button'
import Tooltip from '@mui/material/Tooltip'
import { alpha } from '@mui/material/styles'
import BookmarkRoundedIcon from '@mui/icons-material/BookmarkRounded'
import BookmarkBorderRoundedIcon from '@mui/icons-material/BookmarkBorderRounded'
import { useDemoAuth } from '../hooks/demoAuthContext.js'

// 저장(북마크) 토글. 저장 목록은 본인만 보는 비공개 기능이다.
function BookmarkButton({ initialSaved = false, overlay = false, size = 'medium' }) {
  const { requireLogin } = useDemoAuth()
  const navigate = useNavigate()
  const [saved, setSaved] = useState(initialSaved)
  const [toast, setToast] = useState(false)

  const toggle = (event) => {
    event.preventDefault()
    if (!requireLogin('글을 저장하려면 로그인해 주세요.')) return
    setSaved((v) => !v)
    setToast(!saved)
  }

  return (
    <>
      <Tooltip title={saved ? '저장 취소' : '저장하기'}>
        <IconButton
          onClick={toggle}
          aria-pressed={saved}
          aria-label={saved ? '저장 취소' : '저장하기'}
          size={size}
          sx={{
            position: 'relative',
            zIndex: 1,
            color: saved ? 'primary.main' : overlay ? 'common.white' : 'text.secondary',
            ...(overlay && {
              bgcolor: (t) => (saved ? t.palette.background.paper : alpha(t.palette.common.black, 0.32)),
              backdropFilter: 'blur(4px)',
              '&:hover': { bgcolor: (t) => (saved ? t.palette.background.paper : alpha(t.palette.common.black, 0.48)) },
            }),
          }}
        >
          {saved ? <BookmarkRoundedIcon fontSize="small" /> : <BookmarkBorderRoundedIcon fontSize="small" />}
        </IconButton>
      </Tooltip>
      <Snackbar
        open={toast}
        autoHideDuration={3000}
        onClose={() => setToast(false)}
        message="저장했어요"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        action={
          <Button color="secondary" size="small" onClick={() => navigate('/me?tab=saved')}>
            저장 목록 보기
          </Button>
        }
      />
    </>
  )
}

export default BookmarkButton
