import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import HomePage from './pages/HomePage.jsx'
import PostListPage from './pages/PostListPage.jsx'
import PostDetailPage from './pages/PostDetailPage.jsx'
import PostEditorPage from './pages/PostEditorPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import SignupPage from './pages/SignupPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import MyPage from './pages/MyPage.jsx'
import ProfileEditPage from './pages/ProfileEditPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/posts" element={<PostListPage />} />
        <Route path="/posts/:id" element={<PostDetailPage />} />
        {/* 글쓰기와 수정이 같은 컴포넌트를 쓰므로 key로 나눠서 이전 입력값이 남지 않게 한다. */}
        <Route path="/posts/:id/edit" element={<RequireAuth key="edit"><PostEditorPage /></RequireAuth>} />
        <Route path="/write" element={<RequireAuth key="write"><PostEditorPage /></RequireAuth>} />
        <Route path="/users/:nickname" element={<ProfilePage />} />
        <Route path="/me" element={<RequireAuth><MyPage /></RequireAuth>} />
        <Route path="/me/edit" element={<RequireAuth><ProfileEditPage /></RequireAuth>} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
    </Routes>
  )
}

export default App
