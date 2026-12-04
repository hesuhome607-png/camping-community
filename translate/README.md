# 모닥불 · 캠핑 커뮤니티 (디자인 초안)

캠핑장 후기, 장비 이야기, 캠핑 요리를 나누는 캠핑 커뮤니티의 디자인 초안이에요.
백엔드 없이 더미 데이터로 화면만 확인할 수 있어요.

```bash
npm install
npm run dev
```

기획안: [references/camping-community/planning.md](references/camping-community/planning.md)

## 사진 출처

사진은 모두 [Unsplash](https://unsplash.com)의 무료 사진이에요([Unsplash License](https://unsplash.com/license)).
`images.unsplash.com`에서 직접 불러오고, 불러오지 못하면 직접 그린 SVG 일러스트를 대신 보여 줘요.
사진 목록과 작가 정보는 `src/data/photos.js`에 있어요.

| 키 | 장면 | 작가 | 출처 |
|---|---|---|---|
| hero | 해 질 녘 숲속 텐트와 모닥불 | [Dave Hoefler](https://unsplash.com/@iamthedave) | [사진 페이지](https://unsplash.com/photos/a-tent-set-up-in-the-woods-at-sunset-a3e7yEtQxJs) |
| night | 별이 가득한 밤하늘 아래 불 켜진 텐트 | [Cindy Chen](https://unsplash.com/@cindychenc) | [사진 페이지](https://unsplash.com/photos/beige-tent-under-starry-skies-EP4VrAn-WaY) |
| nightForest | 밤 숲속 나무 사이의 텐트 | [Josh Hild](https://unsplash.com/@joshhild) | [사진 페이지](https://unsplash.com/photos/brown-dome-tent-near-trees-at-night-8f_VQ3EFbTg) |
| forest | 키 큰 소나무 숲 아래 텐트들 | [Olga Budko](https://unsplash.com/@budkoolga) | [사진 페이지](https://unsplash.com/photos/blue-yellow-and-red-dome-tent-in-forest-during-daytime-Crq3M-1lfvo) |
| forestTarp | 숲속 타프 아래 친 텐트 | [Kampbros](https://unsplash.com/@kampbros) | [사진 페이지](https://unsplash.com/photos/a-tent-is-pitched-up-in-the-woods-_HVNS4F_7a0) |
| bonfire | 밤 숲에서 모닥불을 둘러싼 사람들 | [Mike Erskine](https://unsplash.com/@mikejerskine) | [사진 페이지](https://unsplash.com/photos/people-having-a-bonfire-S_VbdMTsdiA) |
| fireCooking | 모닥불 옆에서 프라이팬으로 요리하는 모습 | [Conner Baker](https://unsplash.com/@connerbaker) | [사진 페이지](https://unsplash.com/photos/a-person-cooking-food-over-a-skillet-over-a-campfire-cbvBcRUFWKk) |
| meadow | 산이 보이는 초원 위 주황 텐트 | [Dmitriy Suponnikov](https://unsplash.com/@sdadsp) | [사진 페이지](https://unsplash.com/photos/orange-tent-on-green-grass-field-near-mountains-under-blue-and-white-sunny-cloudy-sky-during-rkTt8UtNcgE) |
| campsite | 숲으로 둘러싸인 잔디밭 캠핑장 | [bckfwd](https://unsplash.com/@bckfwd) | [사진 페이지](https://unsplash.com/photos/white-tent-on-green-grass-field-near-green-trees-under-white-clouds-and-blue-sky-during-t-gwqRtNViA) |
| beachCar | 바닷가 모래사장에 세운 차 | [Frankie Dixon](https://unsplash.com/@frankied123) | [사진 페이지](https://unsplash.com/photos/white-vehicle-beside-seashore-during-daytime-ES6Wa87U3c4) |
| vanSunset | 노을 지는 해변에 세운 캠핑카 | [Daniel J. Schwarz](https://unsplash.com/@danieljschwarz) | [사진 페이지](https://unsplash.com/photos/a-van-parked-on-the-beach-at-sunset-XxE9dPKnx9A) |
| seaSunset | 구름 사이로 해가 지는 바다 | [Sebastien Gabriel](https://unsplash.com/@sgabriel) | [사진 페이지](https://unsplash.com/photos/sea-under-white-clouds-at-golden-hour--IMlv9Jlb24) |
| stream | 계곡물 옆 둔덕에 친 텐트 | [Jasper Gribble](https://unsplash.com/@jaspergribble) | [사진 페이지](https://unsplash.com/photos/a-tent-in-a-stream-g-26zg4v2Bg) |
| lake | 숲 사이로 보이는 호수 | [Mick Kirchman](https://unsplash.com/@mickkirch) | [사진 페이지](https://unsplash.com/photos/a-tent-pitched-up-in-the-woods-near-a-lake-MKakfI0h5Hw) |
| ridge | 해 질 녘 산 능선 위 텐트 | [Nicola Pavan](https://unsplash.com/@pavan_nicola) | [사진 페이지](https://unsplash.com/photos/white-tent-on-green-grass-field-during-sunset-cZPQ6RwYwho) |
| rocky | 햇살 비치는 바위 언덕 위 작은 텐트 | [Diogo Fagundes](https://unsplash.com/@diofagundes) | [사진 페이지](https://unsplash.com/photos/brown-and-white-tent-on-rocky-ground-near-green-trees-during-daytime-9RYSVuTtwUY) |
| snow | 눈 덮인 숲속 텐트 | [David Schultz](https://unsplash.com/@davidschultz) | [사진 페이지](https://unsplash.com/photos/tent-on-snow-field-f5sdemaT7XE) |
| grill | 숯불 그릴 위에서 익어 가는 고기와 팬 | [Myles Tan](https://unsplash.com/@mylestan) | [사진 페이지](https://unsplash.com/photos/selective-focus-photo-of-skillet-and-meat-on-top-of-grill-with-fire-IWCljYv1TJw) |
| skillet | 장작 옆 무쇠 팬에 볶은 채소 | [Dan Edwards](https://unsplash.com/@de) | [사진 페이지](https://unsplash.com/photos/meat-and-vegetable-on-cooking-pan-KwnMOxpHLE4) |
| campTable | 캠핑 나무 테이블에 차린 음식 | [Tom King](https://unsplash.com/@tomking) | [사진 페이지](https://unsplash.com/photos/person-about-to-cook-food-ab5cYksljk0) |
