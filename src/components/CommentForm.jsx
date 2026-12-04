import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

const MAX = 1000

// 댓글·답글·수정 입력창. Ctrl+Enter(맥은 Cmd+Enter)로 등록한다.
function CommentForm({ onSubmit, onCancel, initialValue = '', placeholder = '따뜻한 댓글을 남겨 주세요', submitLabel = '등록', autoFocus, label = '댓글 입력' }) {
  const [value, setValue] = useState(initialValue)
  const trimmed = value.trim()
  const valid = trimmed.length >= 1 && value.length <= MAX

  const submit = () => {
    if (!valid) return
    onSubmit(trimmed)
    setValue('')
  }

  return (
    <Box
      component="form"
      onSubmit={(e) => {
        e.preventDefault()
        submit()
      }}
      sx={{ border: 1, borderColor: 'divider', borderRadius: '12px', bgcolor: 'background.paper', transition: 'border-color 0.2s', '&:focus-within': { borderColor: 'primary.main' } }}
    >
      <TextField
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault()
            submit()
          }
          if (e.key === 'Escape' && onCancel) onCancel()
        }}
        placeholder={placeholder}
        multiline
        minRows={2}
        autoFocus={autoFocus}
        slotProps={{ htmlInput: { maxLength: MAX, 'aria-label': label } }}
        variant="standard"
        sx={{ px: 2, pt: 1.5, '& .MuiInput-underline:before, & .MuiInput-underline:after': { display: 'none' } }}
      />
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1.5, pb: 1.25, pt: 0.5 }}>
        <Typography variant="caption" color="text.secondary" sx={{ flexGrow: 1 }}>
          {value.length} / {MAX} · Ctrl+Enter로 등록
        </Typography>
        {onCancel && (
          <Button size="small" color="inherit" onClick={onCancel}>
            취소
          </Button>
        )}
        <Button size="small" type="submit" variant="contained" disabled={!valid}>
          {submitLabel}
        </Button>
      </Box>
    </Box>
  )
}

export default CommentForm
