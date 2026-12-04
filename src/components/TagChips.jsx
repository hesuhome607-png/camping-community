import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'

// 태그 칩. onToggle을 주면 선택 칩, linkable이면 태그 목록 링크가 된다.
// hash={false}이면 # 없이 보여 준다(카테고리 필터 등).
function TagChips({ tags, selected = [], onToggle, linkable, size = 'small', hash = true, sx }) {
  return (
    <Box component="ul" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, p: 0, m: 0, listStyle: 'none', ...sx }}>
      {tags.map((tag) => {
        const active = selected.includes(tag)
        const common = {
          label: hash ? `#${tag}` : tag,
          size,
          sx: {
            bgcolor: active ? 'primary.main' : 'sand.main',
            color: active ? 'primary.contrastText' : 'sand.contrastText',
            transition: 'background-color 0.2s, color 0.2s',
            '&:hover': { bgcolor: active ? 'primary.dark' : 'sand.dark' },
          },
        }
        let chip = <Chip {...common} />
        if (onToggle) chip = <Chip {...common} clickable aria-pressed={active} onClick={() => onToggle(tag)} />
        else if (linkable) chip = <Chip {...common} clickable component={RouterLink} to={`/posts?tag=${encodeURIComponent(tag)}`} />
        return (
          <li key={tag} style={{ position: 'relative', zIndex: 1 }}>
            {chip}
          </li>
        )
      })}
    </Box>
  )
}

export default TagChips
