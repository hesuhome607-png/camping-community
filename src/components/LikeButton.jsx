import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import { useDemoAuth } from '../hooks/demoAuthContext.js'
import { pop } from '../animations.js'
import { formatCount } from '../utils/format.js'

// 좋아요 토글. 초안이라 화면 안에서만 바뀌고 저장되지 않는다.
function LikeButton({ count = 0, initialLiked = false, size = 'medium', target = '글' }) {
  const { requireLogin } = useDemoAuth()
  const [liked, setLiked] = useState(initialLiked)
  const [bump, setBump] = useState(0)
  const shown = count + (liked && !initialLiked ? 1 : 0) - (!liked && initialLiked ? 1 : 0)
  const small = size === 'small'

  const toggle = () => {
    if (!requireLogin(`${target}에 좋아요를 남기려면 로그인해 주세요.`)) return
    setLiked((v) => !v)
    setBump((n) => n + 1)
  }

  const Icon = liked ? FavoriteRoundedIcon : FavoriteBorderRoundedIcon
  return (
    <Button
      onClick={toggle}
      aria-pressed={liked}
      aria-label={`좋아요 ${shown}개${liked ? ', 누름' : ''}`}
      size={small ? 'small' : 'medium'}
      variant={small ? 'text' : 'outlined'}
      color={liked ? 'secondary' : 'inherit'}
      startIcon={
        <Box component="span" key={bump} sx={{ display: 'flex', animation: bump ? `${pop} 0.35s ease-out` : 'none' }}>
          <Icon fontSize={small ? 'small' : 'medium'} />
        </Box>
      }
      sx={{
        minWidth: 0,
        color: liked ? 'secondary.main' : 'text.secondary',
        borderColor: liked ? 'secondary.main' : 'divider',
        bgcolor: liked && !small ? 'secondary.light' : 'transparent',
        px: small ? 1 : 2,
      }}
    >
      {formatCount(shown)}
    </Button>
  )
}

export default LikeButton
