// 더미 회원. 이메일 같은 비공개 정보는 넣지 않는다.
export const users = [
  { id: 'u1', nickname: '숲속곰', bio: '주말마다 가평과 홍천을 오가는 오토캠퍼', styles: ['오토캠핑', '숲', '아이와함께'], joinedAt: '2025-03-14' },
  { id: 'u2', nickname: '솔캠러', bio: '혼자 조용히, 불멍이 제일 좋아요', styles: ['솔캠', '백패킹', '미니멀'], joinedAt: '2025-07-02' },
  { id: 'u3', nickname: '바다차박', bio: '동해안 차박 포인트 기록 중', styles: ['차박', '바다'], joinedAt: '2025-11-20' },
  { id: 'u4', nickname: '캠핑요리사', bio: '더치오븐 하나로 다 만들어요', styles: ['오토캠핑', '글램핑'], joinedAt: '2024-09-08' },
  { id: 'u5', nickname: '초보캠퍼', bio: '첫 텐트 고르는 중이에요', styles: ['오토캠핑'], joinedAt: '2026-10-30' },
  { id: 'u6', nickname: '멍멍캠프', bio: '댕댕이와 함께하는 캠핑', styles: ['반려견동반', '계곡'], joinedAt: '2025-05-17' },
]

export const userMap = Object.fromEntries(users.map((u) => [u.id, u]))

export function findUserByNickname(nickname) {
  return users.find((u) => u.nickname === nickname)
}

// 데모 로그인에 쓰는 회원
export const demoUserId = 'u1'
