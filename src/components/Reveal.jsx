import Box from '@mui/material/Box'
import useInView from '../hooks/useInView.js'
import { fadeUp } from '../animations.js'
import { easeOutQuart } from '../theme.js'

// 화면에 들어오면 아래에서 16px 올라오며 나타난다. 움직임 줄이기 설정이면 index.css가 끈다.
function Reveal({ children, delay = 0, sx, component = 'div' }) {
  const [ref, inView] = useInView()
  return (
    <Box
      ref={ref}
      component={component}
      sx={{
        opacity: inView ? undefined : 0,
        animation: inView ? `${fadeUp} 0.8s ${easeOutQuart} ${delay}s both` : 'none',
        '@media (prefers-reduced-motion: reduce)': { opacity: 1 },
        ...sx,
      }}
    >
      {children}
    </Box>
  )
}

export default Reveal
