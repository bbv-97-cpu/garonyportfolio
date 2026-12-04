# Digital Design Museum

모션·비주얼 포트폴리오 정적 사이트입니다. HTML, CSS, JavaScript만 사용하고, 모든 파일 경로는 상대경로입니다.
작품 정보는 모두 `data.json` 한 곳에서 관리합니다.

## 폴더 구조

```
index.html        메인 (Now Showing · Selected Works를 들어올 때마다 무작위로 추천)
exhibition.html   전시 (Room별 작품 목록)
artwork.html      작품 상세 (주소 값에 따라 작품이 바뀌는 템플릿 1개)
about.html        소개
contact.html      연락처
data.json         작품 정보 (제목, 소개, 사진, 영상 경로 등)
css/style.css     전체 스타일 (데스크톱 1920 / 모바일 480 기준, 반응형)
js/main.js        모바일 메뉴, 스크롤 등장 효과, 영상 재생, 맨 위로
js/index.js       메인: Now Showing · Selected Works 무작위 추천
js/exhibition.js  전시: data.json으로 Room별 카드 생성
js/artwork.js     상세: data.json으로 작품 상세 화면 생성
images/           사진 (m- 로 시작하는 파일은 모바일 전용, hero- 는 Now Showing 전용)
videos/           작품 영상 (웹용 H.264 mp4)
.nojekyll         GitHub Pages가 파일을 그대로 배포하도록 하는 빈 파일
```

## 작품 상세 페이지 주소

상세 페이지는 `artwork.html` 하나이고, 주소 뒤의 값으로 작품을 고릅니다.

```
artwork.html?group=Motion&num=0    → Transfer
artwork.html?group=Motion&num=1    → Beyond the Road
artwork.html?group=Graphic&num=0   → Food Type
artwork.html?group=Graphic&num=1   → Kinetic Typography
artwork.html?group=Object&num=0    → 3D Animation
```

`group`은 `data.json`의 묶음 이름(Motion · Graphic · Object), `num`은 그 묶음 안의 순서(0부터)입니다.

## 작품 추가·수정하기

`data.json`만 고치면 메인, 전시, 상세 페이지에 모두 반영됩니다.

1. 사진은 `images/`, 영상은 `videos/`에 넣습니다.
2. `data.json`의 알맞은 묶음(Motion · Graphic · Object)에 작품 항목을 추가합니다. 기존 항목을 복사해 값만 바꾸면 됩니다.

| 항목 | 쓰이는 곳 |
|---|---|
| `src`, `alt` | 메인 Selected Works 카드 사진 |
| `thumb`, `thumbMobile`, `thumbAlt` | 전시 페이지 카드 사진 (없으면 `src` 사용) |
| `hero`, `heroMobile` | 메인 Now Showing 사진, 831×647 비율 (없으면 `poster` 사용) |
| `video`, `poster`, `posterMobile` | 상세 페이지 영상과 재생 전 대표 사진 |
| `headline`, `description`, `descriptionShort` | 상세 페이지 소개 (`\n`은 줄바꿈, Short는 모바일용) |
| `projectInfo` | 상세 페이지 정보 표 (Category · Duration · Tools · Role) |
| `processTitle`, `productionProcess` | 상세 페이지 아래 사진 3장 |

JSON은 쉼표·괄호가 하나만 틀려도 전체가 동작하지 않으니, 항목 사이 쉼표를 꼭 확인하세요.

## 로컬에서 확인하기

`data.json`을 불러오기 때문에 HTML 파일을 더블클릭(`file://`)으로 열면 작품이 나오지 않습니다.
VS Code의 **Live Server** 확장으로 `index.html`을 여세요 (우클릭 → Open with Live Server).

## GitHub Pages 배포

1. GitHub에서 새 저장소를 만듭니다(예: `portfolio`).
2. 이 폴더 안의 파일을 **저장소 맨 위(루트)** 에 올립니다. `index.html`이 루트에 있어야 합니다.
   - 웹에서 올릴 때: 저장소 → **Add file → Upload files** → 압축을 푼 파일과 폴더를 모두 끌어다 놓고 **Commit changes**.
3. 저장소 → **Settings → Pages** → Build and deployment의 Source를 **Deploy from a branch**, Branch를 **main / (root)** 로 정하고 **Save**.
4. 1~2분 뒤 `https://<아이디>.github.io/<저장소이름>/` 에서 사이트가 열립니다.

GitHub는 100MB가 넘는 파일을 올릴 수 없습니다. 영상은 웹용으로 압축해서 넣으세요.

## 직접 바꿔야 하는 부분

- **연락처**: `contact.html`의 `[이메일 주소]`, `[@아이디]`, `[링크]`와 각 `href` 값.
- **프로필 사진**: `images/profile.jpg`를 넣고 `about.html`의 주석 안내대로 `<img>`로 바꿉니다.

## 모바일 화면

화면 폭이 768px 이하이면 모바일 구성으로 바뀝니다. 하나의 HTML 안에서 `d-only`(데스크톱에서만 보임)와 `m-only`(모바일에서만 보임) 클래스로 문구를 나누고, 이미지는 `<picture>`로 모바일 전용 이미지(`images/m-*.jpg`)를 불러옵니다.

## 글꼴

Google Fonts(Cardo, Inter, Noto Sans KR)를 불러옵니다. 인터넷에 연결되어 있지 않으면 비슷한 기본 글꼴로 표시됩니다.