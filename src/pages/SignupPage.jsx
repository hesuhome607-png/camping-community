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

// 회원가입 화면. 초안이라 형식만 확인하고 데모 계정으로 로그인한다.
function SignupPage() {
  const { login } = useDemoAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from ?? '/'
  const [form, setForm] = useState({ email: '', nickname: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})

  const change = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!emailPattern.test(form.email)) next.email = '이메일 형식을 확인해 주세요.'
    const nick = form.nickname.trim()
    if (nick.length < 2 || nick.length > 20) next.nickname = '닉네임은 2~20자로 정해 주세요.'
    if (form.password.length < 8) next.password = '비밀번호는 8자 이상으로 정해 주세요.'
    if (form.confirm !== form.password) next.confirm = '비밀번호가 서로 달라요.'
    setErrors(next)
    if (Object.keys(next).length) return
    login()
    navigate(from, { replace: true })
  }

  return (
    <AuthLayout title="모닥불에 오신 걸 환영해요" subtitle="닉네임을 정하고 바로 시작해요.">
      <Box component="form" noValidate onSubmit={submit} sx={{ display: 'grid', gap: 2.5 }}>
        <TextField label="이메일" type="email" autoComplete="email" value={form.email} onChange={change('email')} error={Boolean(errors.email)} helperText={errors.email} autoFocus />
        <TextField
          label="닉네임"
          autoComplete="nickname"
          value={form.nickname}
          onChange={change('nickname')}
          error={Boolean(errors.nickname)}
          helperText={errors.nickname ?? '2~20자, 다른 캠퍼에게 보이는 이름이에요.'}
          slotProps={{ htmlInput: { maxLength: 20 } }}
        />
        <TextField label="비밀번호" type="password" autoComplete="new-password" value={form.password} onChange={change('password')} error={Boolean(errors.password)} helperText={errors.password ?? '8자 이상'} />
        <TextField label="비밀번호 확인" type="password" autoComplete="new-password" value={form.confirm} onChange={change('confirm')} error={Boolean(errors.confirm)} helperText={errors.confirm} />
        <Button type="submit" variant="contained" size="large" fullWidth>
          가입하기
        </Button>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: 'center' }}>
        이미 회원이신가요?{' '}
        <Link component={RouterLink} to="/login" state={{ from }} sx={{ fontWeight: 700 }}>
          로그인
        </Link>
      </Typography>
    </AuthLayout>
  )
}

export default SignupPage
