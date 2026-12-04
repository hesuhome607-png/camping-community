// 더미 댓글. parentId가 있으면 답글이다(1단계까지).
export const comments = [
  { id: 101, postId: 1, parentId: null, authorId: 'u5', content: '아이랑 가기 좋아 보여요! 사이트 간격은 어느 정도였나요?', createdAt: '2026-12-03T20:02:00+09:00', likes: 3 },
  { id: 102, postId: 1, parentId: 101, authorId: 'u1', content: '옆 사이트와 5m 정도 떨어져 있었어요. 데크 사이트가 특히 넓어요.', createdAt: '2026-12-03T20:30:00+09:00', likes: 2 },
  { id: 103, postId: 1, parentId: 101, authorId: 'u6', content: '@숲속곰 혹시 반려견도 되나요?', createdAt: '2026-12-03T21:10:00+09:00', likes: 0 },
  { id: 104, postId: 1, parentId: null, authorId: 'u2', content: '잣나무숲은 겨울에 가도 분위기가 좋더라고요.', createdAt: '2026-12-03T22:00:00+09:00', updatedAt: '2026-12-03T22:05:00+09:00', likes: 5 },
  { id: 105, postId: 1, parentId: null, authorId: 'u3', content: '', deleted: true, createdAt: '2026-12-04T07:40:00+09:00', likes: 0 },
  { id: 106, postId: 1, parentId: 105, authorId: 'u4', content: '저도 궁금했는데 다음 후기 기대할게요!', createdAt: '2026-12-04T08:00:00+09:00', likes: 1 },
  { id: 201, postId: 5, parentId: null, authorId: 'u1', content: '비교표 정말 유용해요. 저장해 둘게요.', createdAt: '2026-12-02T08:00:00+09:00', likes: 4 },
  { id: 202, postId: 5, parentId: 201, authorId: 'u2', content: '도움이 됐다니 다행이에요!', createdAt: '2026-12-02T09:12:00+09:00', likes: 1 },
  { id: 901, postId: 9, parentId: null, authorId: 'u1', content: '4인 가족이면 거실형을 추천해요. 비 올 때 차이가 커요.', createdAt: '2026-12-04T09:40:00+09:00', likes: 6 },
  { id: 902, postId: 9, parentId: null, authorId: 'u4', content: '설치가 쉬운 걸 원하시면 에어텐트도 한 번 보세요.', createdAt: '2026-12-04T10:05:00+09:00', likes: 2 },
  { id: 141, postId: 14, parentId: null, authorId: 'u1', content: '경보기는 정말 필수예요. 좋은 글 감사합니다.', createdAt: '2026-11-27T09:00:00+09:00', likes: 9 },
  { id: 61, postId: 6, parentId: null, authorId: 'u2', content: '저는 전기장판 + 동계 침낭 조합이 제일 편했어요.', createdAt: '2026-11-29T12:00:00+09:00', likes: 3 },
]

export function commentsForPost(postId) {
  return comments.filter((c) => c.postId === postId)
}
