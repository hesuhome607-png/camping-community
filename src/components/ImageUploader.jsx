import { useEffect, useRef } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import AddPhotoAlternateOutlinedIcon from '@mui/icons-material/AddPhotoAlternateOutlined'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded'
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded'
import Photo from './Photo.jsx'

const MAX = 5

// 사진 미리보기, 순서 변경, 삭제. 초안이라 브라우저 안에서만 보여 주고 업로드하지 않는다.
// images: [{ id, url?, photo?, alt }]
function ImageUploader({ images, onChange }) {
  const inputRef = useRef(null)
  const urlsRef = useRef([])

  useEffect(() => () => urlsRef.current.forEach((url) => URL.revokeObjectURL(url)), [])

  const addFiles = (fileList) => {
    const files = Array.from(fileList).filter((f) => f.type.startsWith('image/')).slice(0, MAX - images.length)
    const added = files.map((file) => {
      const url = URL.createObjectURL(file)
      urlsRef.current.push(url)
      return { id: `${file.name}-${url}`, url, alt: file.name }
    })
    onChange([...images, ...added])
  }

  const move = (i, step) => {
    const next = [...images]
    ;[next[i], next[i + step]] = [next[i + step], next[i]]
    onChange(next)
  }

  const smallButton = {
    width: 28,
    height: 28,
    color: 'common.white',
    bgcolor: (t) => alpha(t.palette.common.black, 0.5),
    '&:hover': { bgcolor: (t) => alpha(t.palette.common.black, 0.7) },
  }

  return (
    <Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(3, minmax(0, 1fr))', sm: 'repeat(5, minmax(0, 1fr))' }, gap: 1.5 }}>
        {images.map((img, i) => (
          <Box key={img.id} sx={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', aspectRatio: '1 / 1', border: 1, borderColor: 'divider' }}>
            {img.url ? (
              <Box component="img" src={img.url} alt={img.alt} sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            ) : (
              <Photo name={img.photo} alt={img.alt} ratio="1 / 1" sizes="140px" widths={[200, 300]} />
            )}
            {i === 0 && (
              <Typography variant="caption" sx={{ position: 'absolute', left: 6, top: 6, px: 0.75, borderRadius: 999, fontWeight: 700, bgcolor: 'secondary.main', color: 'secondary.contrastText' }}>
                대표
              </Typography>
            )}
            <IconButton size="small" aria-label={`${i + 1}번째 사진 삭제`} onClick={() => onChange(images.filter((x) => x.id !== img.id))} sx={{ ...smallButton, position: 'absolute', right: 6, top: 6 }}>
              <CloseRoundedIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <Box sx={{ position: 'absolute', bottom: 6, left: 6, right: 6, display: 'flex', justifyContent: 'space-between' }}>
              <IconButton size="small" aria-label={`${i + 1}번째 사진 앞으로`} disabled={i === 0} onClick={() => move(i, -1)} sx={{ ...smallButton, visibility: i === 0 ? 'hidden' : 'visible' }}>
                <ChevronLeftRoundedIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton size="small" aria-label={`${i + 1}번째 사진 뒤로`} disabled={i === images.length - 1} onClick={() => move(i, 1)} sx={{ ...smallButton, visibility: i === images.length - 1 ? 'hidden' : 'visible' }}>
                <ChevronRightRoundedIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>
          </Box>
        ))}
        {images.length < MAX && (
          <Button
            variant="outlined"
            color="inherit"
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              addFiles(e.dataTransfer.files)
            }}
            sx={{ aspectRatio: '1 / 1', borderRadius: '12px', borderStyle: 'dashed', borderColor: 'divider', flexDirection: 'column', gap: 0.5, color: 'text.secondary', minWidth: 0 }}
          >
            <AddPhotoAlternateOutlinedIcon />
            <Typography variant="caption">
              {images.length} / {MAX}
            </Typography>
          </Button>
        )}
      </Box>
      <input ref={inputRef} type="file" accept="image/*" multiple hidden onChange={(e) => { addFiles(e.target.files); e.target.value = '' }} />
      <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 1 }}>
        최대 5장, 첫 번째 사진이 대표 사진이 돼요. 화살표로 순서를 바꿀 수 있어요.
      </Typography>
    </Box>
  )
}

export default ImageUploader
