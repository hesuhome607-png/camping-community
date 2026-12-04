// 카테고리 6개와 추천 태그(planning.md 2장). photo가 있으면 홈 카테고리 섹션에서 사진 카드로 보여 준다.
export const categories = [
  { slug: 'review', label: '캠핑장 후기', description: '다녀온 캠핑장 이야기', layout: 'grid' },
  { slug: 'gear', label: '장비 이야기', description: '텐트·타프, 침낭, 화기', layout: 'grid', photo: 'rocky' },
  { slug: 'recipe', label: '캠핑 요리', description: '레시피, 오늘의 메뉴', layout: 'grid' },
  { slug: 'qna', label: '질문 있어요', description: '초보 질문, 날씨 질문', layout: 'list', photo: 'nightForest' },
  { slug: 'tip', label: '꿀팁', description: '정리법, 안전 수칙', layout: 'list' },
  { slug: 'free', label: '자유', description: '잡담, 캠핑 인증샷', layout: 'list', photo: 'bonfire' },
]

export const categoryMap = Object.fromEntries(categories.map((c) => [c.slug, c]))

export const tagGroups = [
  { label: '스타일', tags: ['오토캠핑', '백패킹', '차박', '글램핑', '미니멀'] },
  { label: '입지', tags: ['숲', '계곡', '바다', '산', '호수'] },
  { label: '조건', tags: ['반려견동반', '아이와함께', '솔캠', '겨울캠핑'] },
]

export const popularTags = ['오토캠핑', '숲', '겨울캠핑', '차박', '계곡', '솔캠', '반려견동반', '바다']

// 홈 히어로 아래 캠핑 스타일 3갈래
export const campingStyles = [
  { tag: '오토캠핑', title: '오토캠핑', description: '차에 가득 싣고 넉넉하게', photo: 'meadow' },
  { tag: '백패킹', title: '백패킹', description: '배낭 하나로 산 위에서', photo: 'ridge' },
  { tag: '차박', title: '차박', description: '트렁크를 열면 바로 바다', photo: 'vanSunset' },
]

export const sortOptions = [
  { value: 'latest', label: '최신순' },
  { value: 'popular', label: '인기순' },
]
