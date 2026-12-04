import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import AuthLayout from '../components/AuthLayout.jsx'
import { useDemoAuth } from '../hooks/demoAuthContext.js'
import { emailPattern } from '../utils/validation.js'

// 로그인 화면. 초안이라 형식만 확인하고 데모 계정으로 로그인한다.
function LoginPage() {
  const { login } = useDemoAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from ?? '/'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!emailPattern.test(email)) next.email = '이메일 형식을 확인해 주세요.'
    if (password.length < 8) next.password = '비밀번호는 8자 이상이에요.'
    setErrors(next)
    if (Object.keys(next).length) return
    login()
    navigate(from, { replace: true })
  }

  return (
    <AuthLayout title="다시 만나서 반가워요" subtitle="로그인하고 캠핑 이야기를 나눠요.">
      <Box component="form" noValidate onSubmit={submit} sx={{ display: 'grid', gap: 2.5 }}>
        <TextField label="이메일" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={Boolean(errors.email)} helperText={errors.email} autoFocus />
        <TextField label="비밀번호" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} error={Boolean(errors.password)} helperText={errors.password} />
        <Button type="submit" variant="contained" size="large" fullWidth>
          로그인
        </Button>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: 'center' }}>
        아직 회원이 아니신가요?{' '}
        <Link component={RouterLink} to="/signup" state={{ from }} sx={{ fontWeight: 700 }}>
          회원가입
        </Link>
      </Typography>
    </AuthLayout>
  )
}

export default LoginPage
