# 인브리프 홈페이지

## 폴더 구조

```
index.html          ← 페이지 뼈대 (거의 안 건드림)
css/style.css        ← 디자인/레이아웃
js/data.js           ← ★ 포트폴리오·도서·클라이언트 로고 내용 (여기만 주로 수정)
js/app.js            ← 렌더링/인터랙션 로직 (거의 안 건드림)
images/portfolio/    ← 포트폴리오 사진 (proj1.jpg, proj2.jpg ...)
images/books/        ← 도서 표지 (book1.jpg ...)
images/logos/        ← 클라이언트 로고 (logo1.jpg ...)
```

## 포트폴리오 새로 추가하기

1. 사진 파일을 `images/portfolio/` 폴더에 넣는다.
2. `js/data.js`를 열어 `PROJECTS` 배열 맨 아래에 항목 하나를 추가한다.
3. 저장 → 그리드/필터/모달에 자동 반영.

## Claude Code에게 시킬 때 프롬프트 예시

> `images/portfolio/proj19.jpg`로 사진 저장해뒀어.
> `js/data.js`의 `PROJECTS` 배열에 새 항목 추가해줘.
> 제목 "OO 프로젝트", 클라이언트 "OO기관", 카테고리는 콘텐츠 제작(`content`),
> 설명은 "..." 로 해줘.

기존 포트폴리오 수정/삭제, 도서·로고 추가도 같은 방식으로 요청하면 됩니다.
(`js/data.js` 파일 맨 위에 자세한 설명이 주석으로 적혀 있습니다.)

## 배포

빌드 과정이 필요 없는 순수 정적 사이트입니다. GitHub에 올리고 Vercel과
연결해두면(기존과 동일한 방식) 커밋할 때마다 자동 배포됩니다.

## 참고

이 사이트는 원래 Claude Design에서 만든 번들(base64 이미지 포함) 파일을
Claude Code로 유지보수하기 쉽도록 이미지·데이터·코드를 분리해 재구성한
버전입니다. 디자인/카피는 원본과 동일하고, 현재 포트폴리오/로고 사진은
아직 최종본이 아닌 자리표시자(placeholder) 이미지입니다.
