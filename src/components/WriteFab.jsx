import { useNavigate } from 'react-router-dom'
import Fab from '@mui/material/Fab'
import EditRoundedIcon from '@mui/icons-material/EditRounded'

// 홈과 목록 오른쪽 아래에 떠 있는 주황 글쓰기 버튼. 비회원은 RequireAuth가 로그인 화면으로 보낸다.
function WriteFab() {
  const navigate = useNavigate()
  return (
    <Fab
      variant="extended"
      color="secondary"
      onClick={() => navigate('/write')}
      sx={{
        position: 'fixed',
        right: { xs: 16, md: 32 },
        bottom: { xs: 16, md: 32 },
        zIndex: 'speedDial',
        gap: 1,
        px: 2.5,
        fontWeight: 700,
        textTransform: 'none',
        boxShadow: 6,
      }}
    >
      <EditRoundedIcon fontSize="small" />
      글쓰기
    </Fab>
  )
}

export default WriteFab
