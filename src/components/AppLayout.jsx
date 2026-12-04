import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Box from '@mui/material/Box'
import AppHeader from './AppHeader.jsx'
import SiteFooter from './SiteFooter.jsx'
import WriteFab from './WriteFab.jsx'

const fabPaths = ['/', '/posts']

function AppLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Box sx={{ minHeight: '100svh', display: 'flex', flexDirection: 'column' }}>
      <Box
        component="a"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        sx={{
          position: 'absolute',
          left: 16,
          top: -48,
          zIndex: 'tooltip',
          px: 2,
          py: 1,
          borderRadius: 999,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          '&:focus': { top: 12 },
        }}
      >
        본문으로 건너뛰기
      </Box>
      <AppHeader />
      <Box component="main" id="main" tabIndex={-1} sx={{ flexGrow: 1, outline: 'none' }}>
        <Outlet />
      </Box>
      <SiteFooter />
      {fabPaths.includes(pathname) && <WriteFab />}
    </Box>
  )
}

export default AppLayout
