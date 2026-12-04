import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded'
import { serifFont } from '../theme.js'

// 가칭 "모닥불" 로고. 서비스 이름이 정해지면 이 파일만 바꾸면 된다.
function BrandLogo({ size = 'medium' }) {
  const large = size === 'large'
  return (
    <Box
      component={RouterLink}
      to="/"
      aria-label="모닥불 홈"
      sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, color: 'text.primary', textDecoration: 'none', flexShrink: 0 }}
    >
      <Box
        aria-hidden
        sx={{
          width: large ? 44 : 36,
          height: large ? 44 : 36,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          bgcolor: 'primary.main',
          color: 'secondary.light',
        }}
      >
        <LocalFireDepartmentRoundedIcon fontSize={large ? 'medium' : 'small'} />
      </Box>
      <Typography component="span" sx={{ fontFamily: serifFont, fontWeight: 700, fontSize: large ? '1.5rem' : '1.25rem', letterSpacing: '-0.02em' }}>
        모닥불
      </Typography>
    </Box>
  )
}

export default BrandLogo
