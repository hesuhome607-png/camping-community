import { createTheme } from '@mui/material/styles'

// 숲 초록 + 모닥불 주황 + 모래색 면. 값의 근거는 references/camping-community/planning.md 5장.
// 주황(secondary)은 "글쓰기", "좋아요" 같은 핵심 행동에만 쓴다.
export const sansFont =
  '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif'
export const serifFont = '"Nanum Myeongjo", "Noto Serif KR", serif'

// 카드·섹션 등장 곡선(planning.md 5장 움직임)
export const easeOutQuart = 'cubic-bezier(0.25, 1, 0.5, 1)'

const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#3E7A57', light: '#E3EFE7', dark: '#2C5B40', contrastText: '#FFFFFF' },
        secondary: { main: '#E2631F', light: '#FCE9DD', dark: '#B84A10', contrastText: '#FFFFFF' },
        sand: { main: '#EFE6D8', dark: '#D9CBB4', contrastText: '#4A4234' },
        error: { main: '#C8402F' },
        background: { default: '#FBF8F4', paper: '#FFFFFF' },
        text: { primary: '#2E2B22', secondary: '#6C675E' },
        divider: '#E4DDD1',
        scene: {
          sky: '#F6E7D2',
          skySunset: '#F4B98A',
          skyNight: '#2C3550',
          far: '#9FC2A8',
          mid: '#5E9A73',
          near: '#3E7A57',
          ground: '#2C5B40',
          water: '#7FB3C4',
          sun: '#F7C873',
          tent: '#E2631F',
          tentShade: '#B84A10',
          snow: '#F7F5F0',
          glow: '#FBD38D',
          wood: '#8A6A4A',
        },
      },
    },
    dark: {
      palette: {
        primary: { main: '#7DBE95', light: '#2A3A2F', dark: '#5FA27A', contrastText: '#14211A' },
        secondary: { main: '#F28A4C', light: '#3D2A1E', dark: '#E2631F', contrastText: '#1A1C17' },
        sand: { main: '#3A352C', dark: '#4A4438', contrastText: '#E8DFCF' },
        error: { main: '#F0806F' },
        background: { default: '#1A1C17', paper: '#23261F' },
        text: { primary: '#F1EDE4', secondary: '#B5AFA3' },
        divider: '#3A3D35',
        scene: {
          sky: '#2B3040',
          skySunset: '#5A3A35',
          skyNight: '#151A2A',
          far: '#3B4A44',
          mid: '#2F4A3A',
          near: '#243A2D',
          ground: '#1A2A20',
          water: '#2E4A58',
          sun: '#E9B65C',
          tent: '#F28A4C',
          tentShade: '#C76A30',
          snow: '#C9CCD2',
          glow: '#FBD38D',
          wood: '#6E5640',
        },
      },
    },
  },
  typography: {
    fontFamily: sansFont,
    h1: { fontFamily: serifFont, fontSize: 'clamp(1.75rem, 4.5vw, 2.5rem)', fontWeight: 700, lineHeight: 1.35 },
    h2: { fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, lineHeight: 1.3, letterSpacing: '-0.02em' },
    h3: { fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.4, letterSpacing: '-0.01em' },
    h4: { fontSize: '1.0625rem', fontWeight: 700, lineHeight: 1.45 },
    body1: { fontSize: '1rem', lineHeight: 1.7 },
    body2: { fontSize: '0.875rem', lineHeight: 1.6 },
    caption: { fontSize: '0.8125rem' },
    overline: { fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', lineHeight: 1.6 },
    button: { fontWeight: 600, textTransform: 'none' },
  },
  shape: { borderRadius: 16 },
  spacing: 8,
  breakpoints: {
    values: { xs: 0, sm: 600, md: 900, lg: 1232, xl: 1536 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 18, transition: 'background-color 0.2s, color 0.2s, border-color 0.2s' },
        sizeLarge: { paddingInline: 24, minHeight: 48 },
      },
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: 999, fontWeight: 500 } },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: { root: { borderRadius: 16 } },
    },
    MuiPaper: {
      styleOverrides: { outlined: { borderRadius: 16 } },
    },
    MuiTextField: {
      defaultProps: { fullWidth: true },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { borderRadius: 12 } },
    },
    MuiTab: {
      styleOverrides: { root: { textTransform: 'none', fontWeight: 600, minHeight: 48 } },
    },
    MuiLink: {
      defaultProps: { underline: 'hover' },
    },
    MuiContainer: {
      defaultProps: { maxWidth: 'lg' },
      styleOverrides: { root: { paddingInline: 16 } },
    },
  },
})

export default theme
