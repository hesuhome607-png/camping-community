import { useLocation, useNavigate } from 'react-router-dom'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded'

// 비회원이 좋아요·저장·댓글을 누를 때 띄우는 로그인 안내
function LoginPrompt({ message, onClose }) {
  const navigate = useNavigate()
  const location = useLocation()

  const goLogin = () => {
    onClose()
    navigate('/login', { state: { from: location.pathname + location.search } })
  }

  return (
    <Dialog open={Boolean(message)} onClose={onClose} maxWidth="xs" fullWidth>
      <Box sx={{ pt: 3, display: 'grid', placeItems: 'center' }}>
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            bgcolor: 'secondary.light',
            color: 'secondary.main',
          }}
        >
          <LocalFireDepartmentRoundedIcon />
        </Box>
      </Box>
      <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>로그인이 필요해요</DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ textAlign: 'center' }}>{message}</DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button fullWidth variant="outlined" color="inherit" onClick={onClose}>
          다음에 할게요
        </Button>
        <Button fullWidth variant="contained" onClick={goLogin} autoFocus>
          로그인하기
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default LoginPrompt
