import { useEffect, useState } from 'react'
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import FormHelperText from '@mui/material/FormHelperText'
import InputBase from '@mui/material/InputBase'
import Paper from '@mui/material/Paper'
import TextField from '@mui/material/TextField'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import CategoryIcon from '../components/CategoryIcon.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ImageUploader from '../components/ImageUploader.jsx'
import TagChips from '../components/TagChips.jsx'
import { categories, tagGroups } from '../data/categories.js'
import { postMap } from '../data/posts.js'
import { useDemoAuth } from '../hooks/demoAuthContext.js'

const MAX_TAGS = 5

function Field({ label, required, hint, error, children }) {
  return (
    <Box component="fieldset" sx={{ border: 0, p: 0, m: 0, minWidth: 0 }}>
      <Typography component="legend" sx={{ fontWeight: 700, mb: 1.25 }}>
        {label}
        {required && (
          <Box component="span" sx={{ color: 'secondary.main', ml: 0.5 }} aria-hidden>
            *
          </Box>
        )}
      </Typography>
      {children}
      {(error || hint) && <FormHelperText error={Boolean(error)}>{error || hint}</FormHelperText>}
    </Box>
  )
}

// 글쓰기·수정. 초안이라 등록해도 저장되지 않는다.
function PostEditorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useDemoAuth()
  const original = id ? postMap[Number(id)] : null
  const [category, setCategory] = useState(original?.category ?? '')
  const [title, setTitle] = useState(original?.title ?? '')
  const [content, setContent] = useState(original?.content ?? '')
  const [images, setImages] = useState(() => original?.images.map((img, i) => ({ ...img, id: `orig-${i}` })) ?? [])
  const [tags, setTags] = useState(original?.tags ?? [])
  const [tagInput, setTagInput] = useState('')
  const [errors, setErrors] = useState({})
  const [leaveOpen, setLeaveOpen] = useState(false)
  const [doneOpen, setDoneOpen] = useState(false)

  const dirty = original
    ? title !== original.title || content !== original.content || category !== original.category || tags.join() !== original.tags.join()
    : Boolean(title || content || category || images.length || tags.length)

  // 작성 중에 탭을 닫거나 새로고침하면 브라우저가 확인한다.
  useEffect(() => {
    if (!dirty || doneOpen) return undefined
    const handler = (e) => e.preventDefault()
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  }, [dirty, doneOpen])

  if (id && !original) {
    return <EmptyState title="글을 찾을 수 없어요" action={<Button component={RouterLink} to="/posts" variant="contained">목록으로</Button>} />
  }
  if (original && original.authorId !== user.id) {
    return (
      <EmptyState
        compact
        title="작성자만 수정할 수 있어요"
        description="데모 계정(숲속곰)이 쓴 글에서 수정 화면을 확인해 보세요."
        action={<Button component={RouterLink} to={`/posts/${original.id}`} variant="contained">글로 돌아가기</Button>}
      />
    )
  }

  const toggleTag = (tag) => {
    setTags((list) => (list.includes(tag) ? list.filter((t) => t !== tag) : list.length < MAX_TAGS ? [...list, tag] : list))
  }

  const addCustomTag = () => {
    const tag = tagInput.trim().replace(/^#/, '').replace(/\s+/g, '')
    if (tag && !tags.includes(tag) && tags.length < MAX_TAGS) setTags([...tags, tag])
    setTagInput('')
  }

  const validate = () => {
    const next = {}
    if (!category) next.category = '카테고리를 골라 주세요.'
    if (title.trim().length < 2 || title.trim().length > 80) next.title = '제목은 2~80자로 써 주세요.'
    if (content.trim().length < 10) next.content = '본문은 10자 이상 써 주세요.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = (e) => {
    e.preventDefault()
    if (validate()) setDoneOpen(true)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const cancel = () => (dirty ? setLeaveOpen(true) : navigate(-1))
  const suggested = tagGroups.flatMap((g) => g.tags)
  const customTags = tags.filter((t) => !suggested.includes(t))

  return (
    <Container sx={{ pt: { xs: 4, md: 6 } }}>
      <Box component="form" noValidate onSubmit={submit} sx={{ maxWidth: 760, mx: 'auto' }}>
        <Typography variant="h2" component="h1">
          {original ? '글 수정' : '글쓰기'}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5, mb: 4 }}>
          다녀온 캠핑 이야기를 들려주세요.
        </Typography>

        {Object.keys(errors).length > 0 && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: '12px' }}>
            입력하지 않은 항목이 있어요. 빨간 안내를 확인해 주세요.
          </Alert>
        )}

        <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 4 }, display: 'grid', gap: 4, borderRadius: '20px' }}>
          <Field label="카테고리" required error={errors.category}>
            <ToggleButtonGroup
              exclusive
              value={category}
              onChange={(_, v) => v && setCategory(v)}
              aria-label="카테고리 선택"
              sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', sm: 'repeat(3, minmax(0, 1fr))' }, gap: 1, '& .MuiToggleButtonGroup-grouped': { border: 1, borderColor: 'divider', borderRadius: '12px !important', m: 0 } }}
            >
              {categories.map((c) => (
                <ToggleButton
                  key={c.slug}
                  value={c.slug}
                  sx={{ justifyContent: 'flex-start', gap: 1, py: 1.25, textTransform: 'none', '&.Mui-selected': { bgcolor: 'primary.light', color: 'primary.main', borderColor: 'primary.main' } }}
                >
                  <CategoryIcon slug={c.slug} fontSize="small" />
                  {c.label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </Field>

          <TextField
            label="제목"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            error={Boolean(errors.title)}
            helperText={errors.title ?? `${title.length} / 80`}
            slotProps={{ htmlInput: { maxLength: 80 } }}
            placeholder="예) 가평 ○○캠핑장 1박 후기"
          />

          <TextField
            label="본문"
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            error={Boolean(errors.content)}
            helperText={errors.content ?? '10자 이상 써 주세요.'}
            multiline
            minRows={10}
            placeholder="캠핑장 분위기, 시설, 좋았던 점과 아쉬웠던 점을 남겨 주세요."
          />

          <Field label="사진" hint="디자인 초안이라 사진은 이 화면에서만 미리 보여요.">
            <ImageUploader images={images} onChange={setImages} />
          </Field>

          <Field label={`태그 (${tags.length}/${MAX_TAGS})`} hint="추천 태그를 누르거나 직접 입력하고 Enter를 눌러 주세요.">
            <Box sx={{ display: 'grid', gap: 1.5 }}>
              {tagGroups.map((g) => (
                <Box key={g.label} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                  <Typography variant="caption" color="text.secondary" sx={{ width: 36, flexShrink: 0, pt: 0.5 }}>
                    {g.label}
                  </Typography>
                  <TagChips tags={g.tags} selected={tags} onToggle={toggleTag} />
                </Box>
              ))}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', p: 1, pl: 1.5, borderRadius: '12px', border: 1, borderColor: 'divider', '&:focus-within': { borderColor: 'primary.main' } }}>
                {customTags.map((t) => (
                  <Chip key={t} label={`#${t}`} size="small" onDelete={() => toggleTag(t)} color="primary" />
                ))}
                <InputBase
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                      e.preventDefault()
                      addCustomTag()
                    }
                  }}
                  disabled={tags.length >= MAX_TAGS}
                  placeholder={tags.length >= MAX_TAGS ? '태그는 5개까지예요' : '직접 입력'}
                  inputProps={{ 'aria-label': '태그 직접 입력' }}
                  sx={{ flexGrow: 1, minWidth: 120 }}
                />
              </Box>
            </Box>
          </Field>
        </Paper>

        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
          <Button color="inherit" size="large" onClick={cancel}>
            취소
          </Button>
          <Button type="submit" variant="contained" color="secondary" size="large">
            {original ? '수정하기' : '등록하기'}
          </Button>
        </Box>
      </Box>

      <Dialog open={leaveOpen} onClose={() => setLeaveOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>작성을 그만둘까요?</DialogTitle>
        <DialogContent>
          <DialogContentText>지금까지 쓴 내용은 사라져요.</DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button color="inherit" onClick={() => setLeaveOpen(false)}>
            계속 쓰기
          </Button>
          <Button color="error" variant="contained" onClick={() => navigate(-1)}>
            나가기
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={doneOpen} maxWidth="xs" fullWidth>
        <DialogTitle>{original ? '수정했어요' : '글을 등록했어요'}</DialogTitle>
        <DialogContent>
          <DialogContentText>디자인 초안이라 실제로 저장되지는 않아요. 예시 글 상세 화면으로 이동할게요.</DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button variant="contained" onClick={() => navigate(`/posts/${original?.id ?? 1}`, { replace: true })} autoFocus>
            확인
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}

export default PostEditorPage
