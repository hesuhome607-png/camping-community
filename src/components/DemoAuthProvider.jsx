import { useCallback, useMemo, useState } from 'react'
import { DemoAuthContext } from '../hooks/demoAuthContext.js'
import { demoUserId, userMap } from '../data/users.js'
import LoginPrompt from './LoginPrompt.jsx'

const STORAGE_KEY = 'modakbul-demo-login'

function DemoAuthProvider({ children }) {
  const [loggedIn, setLoggedIn] = useState(() => sessionStorage.getItem(STORAGE_KEY) === '1')
  const [prompt, setPrompt] = useState(null)

  const login = useCallback(() => {
    sessionStorage.setItem(STORAGE_KEY, '1')
    setLoggedIn(true)
  }, [])

  const logout = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY)
    setLoggedIn(false)
  }, [])

  // 로그인했으면 true, 아니면 로그인 안내를 띄우고 false
  const requireLogin = useCallback(
    (message) => {
      if (loggedIn) return true
      setPrompt(message ?? '로그인하면 이용할 수 있어요.')
      return false
    },
    [loggedIn],
  )

  const value = useMemo(
    () => ({ user: loggedIn ? userMap[demoUserId] : null, login, logout, requireLogin }),
    [loggedIn, login, logout, requireLogin],
  )

  return (
    <DemoAuthContext.Provider value={value}>
      {children}
      <LoginPrompt message={prompt} onClose={() => setPrompt(null)} />
    </DemoAuthContext.Provider>
  )
}

export default DemoAuthProvider
