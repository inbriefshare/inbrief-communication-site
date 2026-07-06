/**
 * ============================================================
 *  인브리프 홈페이지 — 콘텐츠 데이터
 * ============================================================
 *
 * 이 파일 하나만 수정하면 홈페이지 내용이 바뀝니다.
 * (레이아웃/디자인 코드는 건드릴 필요 없음)
 *
 * ── 포트폴리오(작업 사례) 새로 추가하는 방법 ──────────────────
 *   1) 사진 파일을 images/portfolio/ 폴더에 넣는다.
 *      (파일명 예: proj19.jpg — 숫자는 겹치지 않게 아무 숫자나 OK)
 *   2) 아래 PROJECTS 배열 맨 끝에 항목 하나를 복사해서 붙여넣고
 *      img / cat / catLabel / title / client / desc / tags 만
 *      새 내용으로 바꾼다.
 *   3) 저장하면 끝. 포트폴리오 그리드/필터/상세 모달에 자동 반영됨.
 *
 *   cat 값은 아래 4개 중 하나여야 필터 버튼과 연결됩니다:
 *     'content' → 콘텐츠 제작
 *     'pt'      → 프레젠테이션
 *     'goods'   → 출판 · 굿즈
 *
 *   ※ Claude Code에게 시킬 때 예시:
 *      "images/portfolio/proj19.jpg 이미지 추가했어.
 *       data.js PROJECTS 배열에 이 사진으로 새 항목 추가해줘.
 *       제목은 '○○ 프로젝트', 클라이언트는 '△△기관',
 *       카테고리는 콘텐츠 제작, 설명은 '...' 로."
 * ============================================================
 */

const PROJECTS = [
  { img: 'images/portfolio/proj1.jpg', cat: 'content', catLabel: '콘텐츠 제작', title: 'ON클쌤이랑 온라인 자기학습 플랫폼', client: '건강보험심사평가원', desc: '심사 실무자가 스스로 학습할 수 있도록 캐릭터 ‘ON클쌤’을 중심으로 한 온라인 자기학습 콘텐츠를 기획·제작했습니다. 복잡한 심사 기준을 시리즈 영상과 인터랙션으로 쉽게 풀어냈습니다.', tags: ['영상 콘텐츠', '캐릭터', '이러닝', '기획'] },
  { img: 'images/portfolio/proj2.jpg', cat: 'content', catLabel: '콘텐츠 제작', title: '경복궁 동궁권역 온라인 설명회', client: '국립강화문화재연구소', desc: '현장 방문이 어려운 시기에도 발굴 성과를 생생하게 전할 수 있도록, 경복궁 동궁권역 조사 내용을 온라인 설명회용 영상·그래픽 콘텐츠로 제작했습니다.', tags: ['온라인 설명회', '영상', '인포그래픽'] },
  { img: 'images/portfolio/proj3.jpg', cat: 'content', catLabel: '콘텐츠 제작', title: '역량평가 기법 교육 콘텐츠', client: '건강보험심사평가원', desc: '역량평가의 개념과 기법을 처음 접하는 직원도 이해할 수 있도록, 단계별 학습 흐름과 예시 중심의 교육 콘텐츠로 구성했습니다.', tags: ['교육 콘텐츠', '워크북', '그래픽'] },
  { img: 'images/portfolio/proj4.jpg', cat: 'content', catLabel: '콘텐츠 제작', title: '풍납토성 캐릭터 개발 · 가이드북', client: '국립강화문화재연구소', desc: '풍납토성의 역사를 어린이 눈높이로 전하기 위해 전용 캐릭터를 개발하고, 이를 활용한 가이드북과 학습 자료로 확장했습니다.', tags: ['캐릭터 개발', '가이드북', '일러스트'] },
  { img: 'images/portfolio/proj5.jpg', cat: 'content', catLabel: '콘텐츠 제작', title: '일자리 맞춤형 안전 교육 인포그래픽', client: '한국노인인력개발원', desc: '어르신 일자리 참여자를 위한 안전 수칙을 큰 글씨와 직관적인 픽토그램의 인포그래픽으로 정리해, 현장에서 바로 활용할 수 있게 했습니다.', tags: ['인포그래픽', '안전 교육', '픽토그램'] },
  { img: 'images/portfolio/proj6.jpg', cat: 'content', catLabel: '콘텐츠 제작', title: '정밀의료 교육 그래픽 콘텐츠', client: '보건복지인재원', desc: '어려운 정밀의료 개념을 의료 종사자 교육용으로 재구성하여, 도해와 그래픽 중심의 학습 콘텐츠로 제작했습니다.', tags: ['교육 콘텐츠', '메디컬 일러스트', '그래픽'] },
  { img: 'images/portfolio/proj7.jpg', cat: 'content', catLabel: '콘텐츠 제작', title: '제주 관광 콘텐츠 일러스트레이션', client: '상상력 놀이터', desc: '제주의 자연과 해녀 문화를 따뜻한 일러스트레이션으로 담아, 여행 도서와 관광 콘텐츠 전반에 활용할 수 있는 비주얼 자산으로 만들었습니다.', tags: ['일러스트', '관광 콘텐츠', '비주얼'] },
  { img: 'images/portfolio/proj8.jpg', cat: 'content', catLabel: '콘텐츠 제작', title: '온라인 발굴조사 영상 그래픽', client: '국립강화문화재연구소', desc: '발굴 현장의 조사 과정을 대중이 이해하기 쉽게, 지도·타임라인·모션 그래픽을 결합한 온라인 영상 콘텐츠로 제작했습니다.', tags: ['영상 그래픽', '모션', '아카이브'] },
  { img: 'images/portfolio/proj9.jpg', cat: 'pt', catLabel: '프레젠테이션', title: '지역맞춤형 관광 제안 발표자료', client: '코레일관광개발', desc: '지역별 관광 상품 전략을 설득력 있게 전달하기 위한 제안 발표자료를 기획·디자인했습니다. 핵심 메시지가 한눈에 들어오는 슬라이드 구조로 구성했습니다.', tags: ['제안 발표', '슬라이드 디자인', '인포그래픽'] },
  { img: 'images/portfolio/proj10.jpg', cat: 'pt', catLabel: '프레젠테이션', title: '자치분권 2.0 발표자료', client: '행정안전부', desc: '정책의 방향성과 성과를 폭넓은 대상에게 전달할 수 있도록, 자치분권 2.0의 핵심 메시지를 시각화한 발표자료로 디자인했습니다.', tags: ['정책 발표', '데이터 시각화', '슬라이드'] },
  { img: 'images/portfolio/proj11.jpg', cat: 'pt', catLabel: '프레젠테이션', title: '보건의료 인재양성 전략 발표', client: '보건복지인재원', desc: '보건의료 인재양성 전략을 이해관계자에게 명확히 전달하기 위해, 체계도와 로드맵 중심의 발표자료로 정리했습니다.', tags: ['전략 발표', '로드맵', '다이어그램'] },
  { img: 'images/portfolio/proj12.jpg', cat: 'pt', catLabel: '프레젠테이션', title: '백제역사유적지구 PT 디자인', client: '백제세계유산센터', desc: '백제역사유적지구의 가치를 경쟁 PT 무대에서 돋보이게 하는 발표자료를 디자인했습니다. 세계유산의 품격에 맞는 비주얼 톤을 설계했습니다.', tags: ['경쟁 PT', '슬라이드 디자인', '비주얼'] },
  { img: 'images/portfolio/proj13.jpg', cat: 'pt', catLabel: '프레젠테이션', title: '항공 보안 교육 슬라이드 템플릿', client: '한국항공안전교육원', desc: '반복적으로 활용되는 항공 보안 교육을 위해, 누구나 쉽게 편집할 수 있는 일관된 슬라이드 템플릿 시스템을 제작했습니다.', tags: ['템플릿', '교육 자료', '디자인 시스템'] },
  { img: 'images/portfolio/proj14.jpg', cat: 'goods', catLabel: '출판 · 굿즈', title: '백제역사유적지구 OSMU 굿즈', client: '백제세계유산센터', desc: '도서 콘텐츠를 원소스 멀티유즈(OSMU)로 확장해, 백제역사유적지구의 캐릭터와 요소를 활용한 다양한 굿즈로 제작했습니다.', tags: ['OSMU', '굿즈 기획', '상품 디자인'] },
  { img: 'images/portfolio/proj15.jpg', cat: 'goods', catLabel: '출판 · 굿즈', title: '풍납토성 OSMU 뱃지 굿즈', client: '국립강화문화재연구소', desc: '풍납토성 캐릭터를 활용한 뱃지 굿즈로, 관람객이 소장하고 싶어지는 기념품이자 홍보물로 확장했습니다.', tags: ['OSMU', '뱃지', '캐릭터 상품'] },
  { img: 'images/portfolio/proj16.jpg', cat: 'goods', catLabel: '출판 · 굿즈', title: '평창 거울 굿즈 시리즈', client: '어촌어항공단', desc: '지역의 이미지를 담은 거울 굿즈 시리즈를 기획·제작해, 실용성과 소장 가치를 함께 갖춘 기념품으로 완성했습니다.', tags: ['굿즈 시리즈', '상품 디자인', '기념품'] },
  { img: 'images/portfolio/proj17.jpg', cat: 'goods', catLabel: '출판 · 굿즈', title: '안녕 제주도야 OSMU 굿즈', client: '상상력 놀이터', desc: '여행 도서 〈안녕, 나는 제주도야〉의 일러스트를 활용해, 책과 세계관을 공유하는 굿즈 라인으로 확장했습니다.', tags: ['OSMU', '도서 연계', '굿즈'] },
  { img: 'images/portfolio/proj18.jpg', cat: 'goods', catLabel: '출판 · 굿즈', title: '백제역사유적지구 교육용 키트', client: '백제세계유산센터', desc: '교실과 현장에서 직접 체험하며 배울 수 있도록, 백제역사유적지구를 주제로 한 교육용 키트를 기획·제작했습니다.', tags: ['교육 키트', '체험 콘텐츠', '상품 디자인'] },
];

/**
 * ── 출간 도서(안녕 시리즈) 추가 방법 ──────────────────────────
 *   1) 표지 이미지를 images/books/ 폴더에 넣는다.
 *   2) 아래 BOOKS 배열에 { img, title, sub } 항목 추가.
 */
const BOOKS = [
  { img: 'images/books/book1.jpg', title: '안녕, 나는 제주도야', sub: 'JEJU' },
  { img: 'images/books/book2.jpg', title: '안녕, 나는 경주야', sub: 'GYEONGJU' },
  { img: 'images/books/book3.jpg', title: '안녕, 나는 강원도야', sub: 'GANGWON' },
  { img: 'images/books/book4.jpg', title: '안녕, 해외여행을 떠나', sub: 'OVERSEAS' },
  { img: 'images/books/book5.jpg', title: '안녕, 나는 서울이야', sub: 'SEOUL' },
  { img: 'images/books/book6.jpg', title: '안녕, 나는 강릉이야', sub: 'GANGNEUNG' },
  { img: 'images/books/book7.jpg', title: '안녕, 나는 인천이야', sub: 'INCHEON' },
  { img: 'images/books/book8.jpg', title: '안녕, 나는 전주야', sub: 'JEONJU' },
  { img: 'images/books/book9.jpg', title: '안녕, 나는 부산이야', sub: 'BUSAN' },
  { img: 'images/books/book10.jpg', title: '안녕, 나는 대구야', sub: 'DAEGU' },
  { img: 'images/books/book11.jpg', title: '한국사 톡톡 · 컬러링', sub: 'HISTORY' },
];

/**
 * ── 클라이언트 로고(마퀴) 추가 방법 ────────────────────────────
 *   1) 로고 이미지를 images/logos/ 폴더에 넣는다. (배경 투명 PNG 권장)
 *   2) 아래 LOGOS 배열에 { src, name } 항목 추가.
 */
const LOGOS = [
  { src: 'images/logos/logo1.jpg', name: '고용노동부' },
  { src: 'images/logos/logo2.jpg', name: '국립부여문화유산연구소' },
  { src: 'images/logos/logo3.jpg', name: '국립중원문화유산연구소' },
  { src: 'images/logos/logo4.jpg', name: '대한상공회의소' },
  { src: 'images/logos/logo5.jpg', name: '더존' },
  { src: 'images/logos/logo6.jpg', name: '도시재생 청년인턴십' },
  { src: 'images/logos/logo7.jpg', name: '백제세계유산센터' },
  { src: 'images/logos/logo8.jpg', name: '원광대학교' },
  { src: 'images/logos/logo9.jpg', name: '익산시 교육공동체지원센터' },
  { src: 'images/logos/logo10.jpg', name: '익산시' },
  { src: 'images/logos/logo11.jpg', name: 'Intel' },
  { src: 'images/logos/logo12.jpg', name: '한국생산성본부' },
];

/**
 * 필터 탭 정의 — cat 값과 라벨을 여기서 관리합니다.
 * 새 카테고리를 추가하려면 여기에 { key, label }을 추가하고
 * 위 PROJECTS 항목의 cat 값을 그 key로 지정하면 됩니다.
 */
const FILTERS = [
  { key: 'all', label: '전체' },
  { key: 'content', label: '콘텐츠 제작' },
  { key: 'goods', label: '출판 · 굿즈' },
  { key: 'pt', label: '프레젠테이션' },
];
