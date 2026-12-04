import { keyframes } from '@mui/material/styles'

// 아래에서 16px 올라오며 나타난다(planning.md 5장 움직임).
export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`

// 모닥불 불꽃이 살짝 흔들린다.
export const flicker = keyframes`
  0%, 100% { transform: scaleY(1) rotate(0deg); }
  30% { transform: scaleY(1.06) rotate(-2deg); }
  60% { transform: scaleY(0.96) rotate(2deg); }
`

// 좋아요를 누르면 하트가 한 번 튄다.
export const pop = keyframes`
  0% { transform: scale(1); }
  40% { transform: scale(1.3); }
  100% { transform: scale(1); }
`
