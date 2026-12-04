import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import InputBase from '@mui/material/InputBase'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded'
import BookmarkBorderRoundedIcon from '@mui/icons-material/BookmarkBorderRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import BrandLogo from './BrandLogo.jsx'
import UserAvatar from './UserAvatar.jsx'
import CategoryIcon from './CategoryIcon.jsx'
import { categories } from '../data/categories.js'
import { useDemoAuth } from '../hooks/demoAuthContext.js'

function AppHeader() {
  const { user, logout } = useDemoAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [menuAnchor, setMenuAnchor] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const currentCategory = location.pathname === '/posts' ? params.get('category') : null

  const submitSearch = (event) => {
    event.preventDefault()
    const q = query.trim()
    if (!q) return
    navigate(`/posts?q=${encodeURIComponent(q)}`)
    setSearchOpen(false)
    setQuery('')
  }

  const go = (to) => {
    setMenuAnchor(null)
    setDrawerOpen(false)
    navigate(to)
  }

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        borderBottom: 1,
        borderColor: 'divider',
        bgcolor: (t) => alpha(t.palette.background.default, 0.88),
        backdropFilter: 'blur(12px)',
      }}
    >
      <Container>
        <Toolbar disableGutters sx={{ gap: { xs: 1, md: 3 }, minHeight: { xs: 64 } }}>
          <IconButton edge="start" aria-label="메뉴 열기" onClick={() => setDrawerOpen(true)} sx={{ display: { md: 'none' } }}>
            <MenuRoundedIcon />
          </IconButton>
          <BrandLogo />

          {searchOpen ? (
            <Box
              component="form"
              role="search"
              onSubmit={submitSearch}
              sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 1, px: 2, height: 44, borderRadius: 999, bgcolor: 'sand.main' }}
            >
              <SearchRoundedIcon fontSize="small" sx={{ color: 'text.secondary' }} aria-hidden />
              <InputBase
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Escape' && setSearchOpen(false)}
                placeholder="제목, 본문 키워드로 검색"
                inputProps={{ 'aria-label': '검색어' }}
                sx={{ flexGrow: 1 }}
              />
              <IconButton size="small" aria-label="검색 닫기" onClick={() => setSearchOpen(false)}>
                <CloseRoundedIcon fontSize="small" />
              </IconButton>
            </Box>
          ) : (
            <>
              <Box component="nav" aria-label="카테고리" sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, flexGrow: 1 }}>
                {categories.map((c) => {
                  const active = currentCategory === c.slug
                  return (
                    <Button
                      key={c.slug}
                      component={RouterLink}
                      to={`/posts?category=${c.slug}`}
                      color="inherit"
                      aria-current={active ? 'page' : undefined}
                      sx={{ px: 1.5, color: active ? 'primary.main' : 'text.secondary', bgcolor: active ? 'primary.light' : 'transparent', '&:hover': { color: 'text.primary' } }}
                    >
                      {c.label}
                    </Button>
                  )
                })}
              </Box>
              <Box sx={{ flexGrow: { xs: 1, md: 0 } }} />
              <IconButton aria-label="검색 열기" onClick={() => setSearchOpen(true)}>
                <SearchRoundedIcon />
              </IconButton>
            </>
          )}

          {user ? (
            <>
              <IconButton
                aria-label="내 메뉴"
                aria-haspopup="menu"
                aria-expanded={Boolean(menuAnchor)}
                onClick={(e) => setMenuAnchor(e.currentTarget)}
                sx={{ p: 0.5 }}
              >
                <UserAvatar user={user} size={36} />
              </IconButton>
              <Menu
                anchorEl={menuAnchor}
                open={Boolean(menuAnchor)}
                onClose={() => setMenuAnchor(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                slotProps={{ paper: { sx: { mt: 1, minWidth: 200, borderRadius: '12px' } } }}
              >
                <Box sx={{ px: 2, py: 1 }}>
                  <Typography sx={{ fontWeight: 700 }}>{user.nickname}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    데모 계정
                  </Typography>
                </Box>
                <Divider />
                <MenuItem onClick={() => go('/me')}>
                  <ListItemIcon><PersonOutlineRoundedIcon fontSize="small" /></ListItemIcon>
                  마이페이지
                </MenuItem>
                <MenuItem onClick={() => go('/me?tab=saved')}>
                  <ListItemIcon><BookmarkBorderRoundedIcon fontSize="small" /></ListItemIcon>
                  저장한 글
                </MenuItem>
                <Divider />
                <MenuItem
                  onClick={() => {
                    setMenuAnchor(null)
                    logout()
                  }}
                >
                  <ListItemIcon><LogoutRoundedIcon fontSize="small" /></ListItemIcon>
                  로그아웃
                </MenuItem>
              </Menu>
            </>
          ) : (
            <Button
              component={RouterLink}
              to="/login"
              state={{ from: location.pathname + location.search }}
              variant="contained"
              sx={{ flexShrink: 0 }}
            >
              로그인
            </Button>
          )}
        </Toolbar>
      </Container>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} slotProps={{ paper: { sx: { width: 280, bgcolor: 'background.default' } } }}>
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <BrandLogo />
          <IconButton aria-label="메뉴 닫기" onClick={() => setDrawerOpen(false)}>
            <CloseRoundedIcon />
          </IconButton>
        </Box>
        <Box component="nav" aria-label="카테고리">
          <List>
            <ListItemButton onClick={() => go('/posts')} selected={location.pathname === '/posts' && !currentCategory}>
              <ListItemIcon><CategoryIcon slug="all" /></ListItemIcon>
              <ListItemText primary="전체 글" />
            </ListItemButton>
            {categories.map((c) => (
              <ListItemButton key={c.slug} onClick={() => go(`/posts?category=${c.slug}`)} selected={currentCategory === c.slug}>
                <ListItemIcon><CategoryIcon slug={c.slug} /></ListItemIcon>
                <ListItemText primary={c.label} secondary={c.description} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}

export default AppHeader
