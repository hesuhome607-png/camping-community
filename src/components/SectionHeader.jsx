import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'

function SectionHeader({ eyebrow, title, moreTo, moreLabel = '더 보기', id }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 2, mb: 3 }}>
      <Box>
        {eyebrow && (
          <Typography variant="overline" color="primary" component="p">
            {eyebrow}
          </Typography>
        )}
        <Typography variant="h2" id={id}>
          {title}
        </Typography>
      </Box>
      {moreTo && (
        <Button component={RouterLink} to={moreTo} color="inherit" endIcon={<ArrowForwardRoundedIcon />} sx={{ flexShrink: 0, color: 'text.secondary' }}>
          {moreLabel}
        </Button>
      )}
    </Box>
  )
}

export default SectionHeader
