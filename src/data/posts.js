// 더미 게시글. images의 photo는 data/photos.js의 사진 키다.
export const posts = [
  {
    id: 1, authorId: 'u1', category: 'review', title: '가평 잣나무숲 캠핑장 2박 후기', place: '경기 가평',
    content: '잣나무 사이로 사이트가 넓게 나뉘어 있어서 옆 팀 소리가 거의 안 들렸어요.\n\n개수대는 온수가 잘 나오고, 화장실도 깨끗하게 관리되고 있었어요. 밤에는 기온이 꽤 내려가서 전기장판을 챙기길 잘했다고 생각했어요.\n\n아이들은 숲길 산책로를 제일 좋아했어요. 다음엔 단풍철에 다시 가 보려고요.',
    images: [{ photo: 'forest', alt: '잣나무 숲 사이에 친 텐트' }, { photo: 'bonfire', alt: '저녁 모닥불' }, { photo: 'campsite', alt: '사이트 앞 잔디밭' }],
    tags: ['오토캠핑', '숲', '아이와함께'], createdAt: '2026-12-03T19:20:00+09:00', views: 412, likes: 38, comments: 5,
  },
  {
    id: 2, authorId: 'u3', category: 'review', title: '양양 해변 차박지, 일출이 정말 좋아요', place: '강원 양양',
    content: '평일에 갔더니 자리가 넉넉했어요. 트렁크를 열면 바로 바다가 보여서 아침에 일출 보면서 커피를 마셨어요.\n\n공용 화장실이 가까워서 편했고, 바람이 세니 타프는 꼭 단단히 고정하세요.',
    images: [{ photo: 'beachCar', alt: '해변에 세운 차와 일출' }, { photo: 'seaSunset', alt: '해 질 녘 바다' }],
    tags: ['차박', '바다'], createdAt: '2026-12-02T08:10:00+09:00', views: 655, likes: 52, comments: 4,
  },
  {
    id: 3, authorId: 'u2', category: 'review', title: '홍천 계곡 옆 솔캠, 물소리 들으며 불멍', place: '강원 홍천',
    content: '계곡 바로 옆 사이트를 잡았어요. 밤새 물소리가 들려서 백색소음처럼 잠이 잘 왔어요.\n\n겨울이라 계곡물이 많진 않았지만 그래서 더 조용했어요.',
    images: [{ photo: 'stream', alt: '계곡 옆 작은 텐트' }],
    tags: ['솔캠', '계곡', '겨울캠핑'], createdAt: '2026-11-30T21:00:00+09:00', views: 298, likes: 27, comments: 3,
  },
  {
    id: 4, authorId: 'u6', category: 'review', title: '반려견 동반 가능한 충주 호숫가 캠핑장', place: '충북 충주',
    content: '반려견 동반 사이트가 따로 있어서 마음 편하게 다녀왔어요. 호숫가 산책로가 길어서 아침저녁으로 산책하기 좋아요.',
    images: [{ photo: 'lake', alt: '호숫가 캠핑장 풍경' }, { photo: 'forestTarp', alt: '산책로' }],
    tags: ['반려견동반', '호수', '오토캠핑'], createdAt: '2026-11-28T14:30:00+09:00', views: 520, likes: 61, comments: 8,
  },
  {
    id: 5, authorId: 'u2', category: 'gear', title: '1인용 백패킹 텐트 3종 비교해 봤어요',
    content: '무게, 설치 시간, 전실 크기를 기준으로 비교했어요. 결론은 바람 많은 곳이면 자립형, 가볍게 다니려면 비자립형이 좋아요.',
    images: [{ photo: 'rocky', alt: '산 능선 위 1인용 텐트' }],
    tags: ['백패킹', '솔캠', '미니멀'], createdAt: '2026-12-01T22:40:00+09:00', views: 731, likes: 74, comments: 12,
  },
  {
    id: 6, authorId: 'u1', category: 'gear', title: '겨울 캠핑 난방, 등유 난로 vs 전기장판',
    content: '두 가지를 모두 써 본 경험을 정리했어요. 등유 난로는 일산화탄소 경보기가 필수예요.',
    images: [{ photo: 'snow', alt: '눈 쌓인 사이트의 텐트' }],
    tags: ['겨울캠핑', '오토캠핑'], createdAt: '2026-11-29T10:05:00+09:00', views: 902, likes: 88, comments: 15,
  },
  {
    id: 7, authorId: 'u4', category: 'recipe', title: '더치오븐 하나로 끝내는 통삼겹 수육',
    content: '재료: 통삼겹 600g, 대파, 양파, 된장 한 숟갈, 월계수잎.\n\n1. 더치오븐에 재료를 모두 넣고 물을 자작하게 부어요.\n2. 숯불 위에서 50분, 뚜껑 위에도 숯을 올려요.\n3. 10분 뜸 들이고 썰면 끝!',
    images: [{ photo: 'fireCooking', alt: '모닥불 위 더치오븐' }, { photo: 'campTable', alt: '캠핑 테이블에 차린 수육' }],
    tags: ['오토캠핑', '겨울캠핑'], createdAt: '2026-12-03T12:00:00+09:00', views: 388, likes: 45, comments: 7,
  },
  {
    id: 8, authorId: 'u4', category: 'recipe', title: '아침엔 버터 감자 토스트',
    content: '전날 구워 둔 감자를 으깨 버터에 볶아서 식빵에 올려요. 간단한데 든든해요.',
    images: [{ photo: 'skillet', alt: '아침 식탁' }],
    tags: ['미니멀'], createdAt: '2026-11-27T08:30:00+09:00', views: 211, likes: 19, comments: 2,
  },
  {
    id: 9, authorId: 'u5', category: 'qna', title: '첫 텐트로 거실형이 좋을까요, 돔형이 좋을까요?',
    content: '4인 가족이고 주로 오토캠핑을 갈 예정이에요. 설치가 쉬운 걸 원해요.',
    images: [], tags: ['오토캠핑', '아이와함께'], createdAt: '2026-12-04T09:15:00+09:00', views: 120, likes: 4, comments: 9,
  },
  {
    id: 10, authorId: 'u5', category: 'qna', title: '12월에 동계 침낭 없이 가도 될까요?',
    content: '전기 사이트이고 전기장판은 있어요. 3계절 침낭만 있는데 괜찮을지 궁금해요.',
    images: [], tags: ['겨울캠핑'], createdAt: '2026-12-03T23:02:00+09:00', views: 95, likes: 2, comments: 5,
  },
  {
    id: 11, authorId: 'u6', category: 'qna', title: '반려견 동반 캠핑 때 꼭 챙기는 것 있나요?',
    content: '이번 주말에 처음으로 강아지와 캠핑을 가요. 체크리스트가 있으면 공유 부탁드려요.',
    images: [], tags: ['반려견동반'], createdAt: '2026-12-02T17:45:00+09:00', views: 143, likes: 6, comments: 7,
  },
  {
    id: 12, authorId: 'u3', category: 'qna', title: '차박 매트 두께는 몇 cm가 적당한가요?',
    content: 'SUV 2열을 접으면 바닥이 조금 울퉁불퉁해요.',
    images: [], tags: ['차박'], createdAt: '2026-11-30T11:20:00+09:00', views: 176, likes: 3, comments: 4,
  },
  {
    id: 13, authorId: 'u1', category: 'tip', title: '철수가 빨라지는 수납 박스 정리법',
    content: '박스마다 용도별 색 테이프를 붙이고, 마지막에 쓰는 물건을 맨 아래에 넣어요.',
    images: [], tags: ['오토캠핑'], createdAt: '2026-12-01T09:00:00+09:00', views: 340, likes: 33, comments: 3,
  },
  {
    id: 14, authorId: 'u2', category: 'tip', title: '텐트 안 일산화탄소, 이것만은 꼭 지켜요',
    content: '난로를 켤 때는 환기구를 열고, 경보기는 머리 높이에 달아요. 잘 때는 난로를 꺼요.',
    images: [], tags: ['겨울캠핑', '솔캠'], createdAt: '2026-11-26T20:10:00+09:00', views: 1204, likes: 120, comments: 11,
  },
  {
    id: 15, authorId: 'u3', category: 'free', title: '오늘 본 별이 너무 많아서 공유해요',
    content: '영월 산꼭대기에서 찍었어요. 사진으로는 반도 안 담겨요.',
    images: [{ photo: 'night', alt: '별이 가득한 밤하늘과 텐트' }],
    tags: ['산'], createdAt: '2026-12-02T23:50:00+09:00', views: 260, likes: 41, comments: 5,
  },
  {
    id: 16, authorId: 'u6', category: 'free', title: '우리 댕댕이 첫 캠핑 인증',
    content: '처음엔 낯설어하더니 금방 의자 위를 차지했어요.',
    images: [{ photo: 'meadow', alt: '잔디밭의 캠핑 의자' }],
    tags: ['반려견동반'], createdAt: '2026-11-29T16:00:00+09:00', views: 188, likes: 29, comments: 4,
  },
  {
    id: 17, authorId: 'u5', category: 'free', title: '캠핑 입문 한 달 차, 장비가 자꾸 늘어요',
    content: '처음엔 텐트만 사려고 했는데요… 다들 그러셨죠?',
    images: [], tags: ['오토캠핑'], createdAt: '2026-11-27T13:30:00+09:00', views: 150, likes: 12, comments: 6,
  },
  {
    id: 18, authorId: 'u4', category: 'gear', title: '무쇠 그리들 길들이기, 처음 한 번이 중요해요',
    content: '세척 → 건조 → 기름 얇게 → 굽기를 3번 반복했어요.',
    images: [{ photo: 'grill', alt: '그리들 위 요리' }],
    tags: ['오토캠핑'], createdAt: '2026-11-25T18:20:00+09:00', views: 267, likes: 22, comments: 3,
  },
]

export const postMap = Object.fromEntries(posts.map((p) => [p.id, p]))

// 데모 회원(u1)이 저장한 글
export const demoBookmarkIds = [5, 14, 2, 7]
