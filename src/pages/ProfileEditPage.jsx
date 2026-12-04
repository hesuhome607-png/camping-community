import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import FormHelperText from '@mui/material/FormHelperText'
import Paper from '@mui/material/Paper'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined'
import TagChips from '../components/TagChips.jsx'
import UserAvatar from '../components/UserAvatar.jsx'
import { tagGroups } from '../data/categories.js'
import { users } from '../data/users.js'
import { useDemoAuth } from '../hooks/demoAuthContext.js'

const MAX_STYLES = 3
const BIO_MAX = 60
const AVATAR_MAX = 2 * 1024 * 1024

// 프로필 편집. 초안이라 저장하지 않고 마이페이지로 돌아간다.
function ProfileEditPage() {
  const { user } = useDemoAuth()
  const navigate = useNavigate()
  const fileRef = useRef(null)
  const [nickname, setNickname] = useState(user.nickname)
  const [bio, setBio] = useState(user.bio)
  const [styles, setStyles] = useState(user.styles)
  const [avatar, setAvatar] = useState(null)
  const [avatarError, setAvatarError] = useState('')

  useEffect(() => () => avatar && URL.revokeObjectURL(avatar), [avatar])

  // 입력 중 닉네임 검사(더미 회원 목록과 비교)
  const nick = nickname.trim()
  let nickStatus = { ok: true, text: '지금 쓰는 닉네임이에요.' }
  if (nick.length < 2 || nick.length > 20) nickStatus = { ok: false, text: '닉네임은 2~20자로 정해 주세요.' }
  else if (users.some((u) => u.nickname === nick && u.id !== user.id)) nickStatus = { ok: false, text: '이미 쓰는 닉네임이에요.' }
  else if (nick !== user.nickname) nickStatus = { ok: true, text: '쓸 수 있는 닉네임이에요.' }

  const pickAvatar = (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return setAvatarError('이미지 파일만 올릴 수 있어요.')
    if (file.size > AVATAR_MAX) return setAvatarError('2MB 이하 이미지만 올릴 수 있어요.')
    setAvatarError('')
    setAvatar(URL.createObjectURL(file))
  }

  const toggleStyle = (tag) => setStyles((list) => (list.includes(tag) ? list.filter((t) => t !== tag) : list.length < MAX_STYLES ? [...list, tag] : list))

  const save = (e) => {
    e.preventDefault()
    if (!nickStatus.ok) return
    navigate('/me')
  }

  return (
    <Container sx={{ pt: { xs: 4, md: 6 } }}>
      <Box component="form" noValidate onSubmit={save} sx={{ maxWidth: 640, mx: 'auto' }}>
        <Typography variant="h2" component="h1" sx={{ mb: 4 }}>
          프로필 편집
        </Typography>
        <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 4 }, display: 'grid', gap: 4, borderRadius: '20px' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
            <Box sx={{ position: 'relative' }}>
              <UserAvatar user={{ ...user, nickname: nick || user.nickname }} src={avatar ?? undefined} size={96} />
              <Box sx={{ position: 'absolute', right: -4, bottom: -4, width: 34, height: 34, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: 'background.paper', border: 1, borderColor: 'divider' }} aria-hidden>
                <PhotoCameraOutlinedIcon sx={{ fontSize: 18 }} />
              </Box>
            </Box>
            <Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button variant="outlined" onClick={() => fileRef.current?.click()}>
                  사진 바꾸기
                </Button>
                {avatar && (
                  <Button color="inherit" onClick={() => setAvatar(null)}>
                    삭제
                  </Button>
                )}
              </Box>
              <FormHelperText error={Boolean(avatarError)}>{avatarError || '2MB 이하, 정사각형으로 보여요.'}</FormHelperText>
              <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => { pickAvatar(e.target.files[0]); e.target.value = '' }} />
            </Box>
          </Box>

          <TextField
            label="닉네임"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            error={!nickStatus.ok}
            helperText={
              <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, color: nickStatus.ok && nick !== user.nickname ? 'primary.main' : undefined }}>
                {nickStatus.ok && nick !== user.nickname && <CheckCircleRoundedIcon sx={{ fontSize: 14 }} aria-hidden />}
                {nickStatus.text}
              </Box>
            }
            slotProps={{ htmlInput: { maxLength: 20 } }}
          />

          <TextField label="한 줄 소개" value={bio} onChange={(e) => setBio(e.target.value)} helperText={`${bio.length} / ${BIO_MAX}`} slotProps={{ htmlInput: { maxLength: BIO_MAX } }} />

          <Box component="fieldset" sx={{ border: 0, p: 0, m: 0 }}>
            <Typography component="legend" sx={{ fontWeight: 700, mb: 1.25 }}>
              캠핑 스타일 ({styles.length}/{MAX_STYLES})
            </Typography>
            <Box sx={{ display: 'grid', gap: 1.5 }}>
              {tagGroups.map((g) => (
                <Box key={g.label} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                  <Typography variant="caption" color="text.secondary" sx={{ width: 36, flexShrink: 0, pt: 0.5 }}>
                    {g.label}
                  </Typography>
                  <TagChips tags={g.tags} selected={styles} onToggle={toggleStyle} />
                </Box>
              ))}
            </Box>
            <FormHelperText>최대 3개까지 고를 수 있어요.</FormHelperText>
          </Box>
        </Paper>

        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
          <Button color="inherit" size="large" onClick={() => navigate('/me')}>
            취소
          </Button>
          <Button type="submit" variant="contained" size="large" disabled={!nickStatus.ok}>
            저장
          </Button>
        </Box>
      </Box>
    </Container>
  )
}

export default ProfileEditPage
