import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'
import EmptyState from '../components/EmptyState.jsx'

function NotFoundPage() {
  return (
    <EmptyState
      title="길을 잃었어요"
      description="찾는 페이지가 없어요. 모닥불이 있는 곳으로 돌아가요."
      action={
        <Button component={RouterLink} to="/" variant="contained">
          홈으로
        </Button>
      }
    />
  )
}

export default NotFoundPage
