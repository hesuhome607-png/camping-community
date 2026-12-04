import { Navigate, useLocation } from 'react-router-dom'
import { useDemoAuth } from '../hooks/demoAuthContext.js'

// 로그인하지 않았으면 로그인 화면으로 보내고, 로그인 후 원래 화면으로 돌아온다.
function RequireAuth({ children }) {
  const { user } = useDemoAuth()
  const location = useLocation()
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  }
  return children
}

export default RequireAuth
