// Unsplash 사진 목록(Unsplash License, 무료). 2026-12-04에 사진 페이지를 직접 확인해서 골랐다.
// id: images.unsplash.com 사진 id, position: 잘릴 때 기준점, fallback: 사진을 못 불러올 때 보여 줄 SVG 장면
const unsplash = (slug) => `https://unsplash.com/photos/${slug}`
const profile = (handle) => `https://unsplash.com/@${handle}`

export const photos = {
  hero: {
    id: '1631635589499-afd87d52bf64', fallback: 'hero', position: 'center 65%',
    alt: '해 질 녘 숲속 텐트와 모닥불',
    author: 'Dave Hoefler', authorUrl: profile('iamthedave'), url: unsplash('a-tent-set-up-in-the-woods-at-sunset-a3e7yEtQxJs'),
  },
  night: {
    id: '1478827536114-da961b7f86d2', fallback: 'night',
    alt: '별이 가득한 밤하늘 아래 불 켜진 텐트',
    author: 'Cindy Chen', authorUrl: profile('cindychenc'), url: unsplash('beige-tent-under-starry-skies-EP4VrAn-WaY'),
  },
  nightForest: {
    id: '1537905569824-f89f14cceb68', fallback: 'night', position: 'center bottom',
    alt: '밤 숲속 나무 사이의 텐트',
    author: 'Josh Hild', authorUrl: profile('joshhild'), url: unsplash('brown-dome-tent-near-trees-at-night-8f_VQ3EFbTg'),
  },
  forest: {
    id: '1613487700156-bbde37f69132', fallback: 'forest', position: 'center 80%',
    alt: '키 큰 소나무 숲 아래 텐트들',
    author: 'Olga Budko', authorUrl: profile('budkoolga'), url: unsplash('blue-yellow-and-red-dome-tent-in-forest-during-daytime-Crq3M-1lfvo'),
  },
  forestTarp: {
    id: '1633803504744-1b8a284cd3cc', fallback: 'forest',
    alt: '숲속 타프 아래 친 텐트',
    author: 'Kampbros', authorUrl: profile('kampbros'), url: unsplash('a-tent-is-pitched-up-in-the-woods-_HVNS4F_7a0'),
  },
  bonfire: {
    id: '1475483768296-6163e08872a1', fallback: 'campfire',
    alt: '밤 숲에서 모닥불을 둘러싼 사람들',
    author: 'Mike Erskine', authorUrl: profile('mikejerskine'), url: unsplash('people-having-a-bonfire-S_VbdMTsdiA'),
  },
  fireCooking: {
    id: '1692313532975-513a383c48f7', fallback: 'campfire',
    alt: '모닥불 옆에서 프라이팬으로 요리하는 모습',
    author: 'Conner Baker', authorUrl: profile('connerbaker'), url: unsplash('a-person-cooking-food-over-a-skillet-over-a-campfire-cbvBcRUFWKk'),
  },
  meadow: {
    id: '1628928270737-37b9f05f9827', fallback: 'meadow',
    alt: '산이 보이는 초원 위 주황 텐트',
    author: 'Dmitriy Suponnikov', authorUrl: profile('sdadsp'), url: unsplash('orange-tent-on-green-grass-field-near-mountains-under-blue-and-white-sunny-cloudy-sky-during-rkTt8UtNcgE'),
  },
  campsite: {
    id: '1586758744709-059a69f8206b', fallback: 'meadow', position: 'center 70%',
    alt: '숲으로 둘러싸인 잔디밭 캠핑장',
    author: 'bckfwd', authorUrl: profile('bckfwd'), url: unsplash('white-tent-on-green-grass-field-near-green-trees-under-white-clouds-and-blue-sky-during-t-gwqRtNViA'),
  },
  beachCar: {
    id: '1544791578-98a7557b1933', fallback: 'sea',
    alt: '바닷가 모래사장에 세운 차',
    author: 'Frankie Dixon', authorUrl: profile('frankied123'), url: unsplash('white-vehicle-beside-seashore-during-daytime-ES6Wa87U3c4'),
  },
  vanSunset: {
    id: '1634109725557-d2b8ac9f6c5c', fallback: 'sea', position: 'center 70%',
    alt: '노을 지는 해변에 세운 캠핑카',
    author: 'Daniel J. Schwarz', authorUrl: profile('danieljschwarz'), url: unsplash('a-van-parked-on-the-beach-at-sunset-XxE9dPKnx9A'),
  },
  seaSunset: {
    id: '1503803548695-c2a7b4a5b875', fallback: 'sunset',
    alt: '구름 사이로 해가 지는 바다',
    author: 'Sebastien Gabriel', authorUrl: profile('sgabriel'), url: unsplash('sea-under-white-clouds-at-golden-hour--IMlv9Jlb24'),
  },
  stream: {
    id: '1657664069060-706017d35842', fallback: 'valley', position: 'center top',
    alt: '계곡물 옆 둔덕에 친 텐트',
    author: 'Jasper Gribble', authorUrl: profile('jaspergribble'), url: unsplash('a-tent-in-a-stream-g-26zg4v2Bg'),
  },
  lake: {
    id: '1688599132131-fec54366b46e', fallback: 'lake',
    alt: '숲 사이로 보이는 호수',
    author: 'Mick Kirchman', authorUrl: profile('mickkirch'), url: unsplash('a-tent-pitched-up-in-the-woods-near-a-lake-MKakfI0h5Hw'),
  },
  ridge: {
    id: '1628087235616-4e146afcd061', fallback: 'mountain', position: 'center 70%',
    alt: '해 질 녘 산 능선 위 텐트',
    author: 'Nicola Pavan', authorUrl: profile('pavan_nicola'), url: unsplash('white-tent-on-green-grass-field-during-sunset-cZPQ6RwYwho'),
  },
  rocky: {
    id: '1610312533778-b719a32ecc84', fallback: 'mountain', position: 'center 75%',
    alt: '햇살 비치는 바위 언덕 위 작은 텐트',
    author: 'Diogo Fagundes', authorUrl: profile('diofagundes'), url: unsplash('brown-and-white-tent-on-rocky-ground-near-green-trees-during-daytime-9RYSVuTtwUY'),
  },
  snow: {
    id: '1455496231601-e6195da1f841', fallback: 'snow',
    alt: '눈 덮인 숲속 텐트',
    author: 'David Schultz', authorUrl: profile('davidschultz'), url: unsplash('tent-on-snow-field-f5sdemaT7XE'),
  },
  grill: {
    id: '1466220549276-aef9ce186540', fallback: 'table',
    alt: '숯불 그릴 위에서 익어 가는 고기와 팬',
    author: 'Myles Tan', authorUrl: profile('mylestan'), url: unsplash('selective-focus-photo-of-skillet-and-meat-on-top-of-grill-with-fire-IWCljYv1TJw'),
  },
  skillet: {
    id: '1444228425018-ff8535a55c93', fallback: 'table',
    alt: '장작 옆 무쇠 팬에 볶은 채소',
    author: 'Dan Edwards', authorUrl: profile('de'), url: unsplash('meat-and-vegetable-on-cooking-pan-KwnMOxpHLE4'),
  },
  campTable: {
    id: '1524137224090-114639b09a84', fallback: 'table',
    alt: '캠핑 나무 테이블에 차린 음식',
    author: 'Tom King', authorUrl: profile('tomking'), url: unsplash('person-about-to-cook-food-ab5cYksljk0'),
  },
}

// Unsplash 가이드라인에 따라 출처 링크에 utm 값을 붙인다.
export const withUtm = (url) => `${url}?utm_source=modakbul_camping_community&utm_medium=referral`
export const unsplashHome = withUtm('https://unsplash.com')

export function photoSrc(id, width) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${width}`
}
