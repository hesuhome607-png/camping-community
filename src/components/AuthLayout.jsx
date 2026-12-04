import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Alert from '@mui/material/Alert'
import Link from '@mui/material/Link'
import { alpha } from '@mui/material/styles'
import BrandLogo from './BrandLogo.jsx'
import Photo from './Photo.jsx'
import PhotoCredit from './PhotoCredit.jsx'
import { serifFont } from '../theme.js'

// 로그인·회원가입 화면. 데스크톱은 왼쪽 그림 + 오른쪽 카드, 모바일은 카드 하나.
function AuthLayout({ title, subtitle, children }) {
  return (
    <Box component="main" sx={{ minHeight: '100svh', display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr 1fr' }, bgcolor: 'background.default' }}>
      <Box sx={{ position: 'relative', display: { xs: 'none', md: 'block' }, overflow: 'hidden' }}>
        <Photo name="nightForest" ratio="auto" eager sizes="50vw" widths={[800, 1200, 1600]} sx={{ position: 'absolute', inset: 0, height: '100%' }} />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            p: 6,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            color: 'common.white',
            background: (t) => `linear-gradient(to top, ${alpha(t.palette.common.black, 0.6)}, transparent 60%)`,
          }}
        >
          <Typography sx={{ fontFamily: serifFont, fontSize: '2rem', fontWeight: 700, lineHeight: 1.4 }}>
            불 앞에 둘러앉아
            <br />
            오늘의 캠핑을 이야기해요
          </Typography>
        </Box>
        <PhotoCredit name="nightForest" overlay sx={{ top: 16, bottom: 'auto' }} />
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', px: 2, py: 6 }}>
        <Box sx={{ mb: 4 }}>
          <BrandLogo size="large" />
        </Box>
        <Paper variant="outlined" sx={{ width: '100%', maxWidth: 420, p: { xs: 3, sm: 4 }, borderRadius: '20px' }}>
          <Typography variant="h2" component="h1" sx={{ fontSize: '1.5rem', mb: 0.5 }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography color="text.secondary" variant="body2" sx={{ mb: 3 }}>
              {subtitle}
            </Typography>
          )}
          <Alert severity="info" sx={{ mb: 3, borderRadius: '12px', bgcolor: 'sand.main', color: 'sand.contrastText', '& .MuiAlert-icon': { color: 'primary.main' } }}>
            디자인 초안이에요. 형식만 맞으면 데모 계정(숲속곰)으로 로그인돼요.
          </Alert>
          {children}
        </Paper>
        <Link component={RouterLink} to="/" color="text.secondary" variant="body2" sx={{ mt: 3 }}>
          홈으로 돌아가기
        </Link>
      </Box>
    </Box>
  )
}

export default AuthLayout
