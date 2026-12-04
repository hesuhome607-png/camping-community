import { createContext, useContext } from 'react'

// 디자인 초안용 가짜 로그인 상태. 실제 인증은 하지 않는다.
export const DemoAuthContext = createContext(null)

export function useDemoAuth() {
  return useContext(DemoAuthContext)
}
