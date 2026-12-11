# 서울대학교 총불교학생회 소개 사이트

GitHub Pages에 그대로 올리는 정적 사이트입니다. 빌드 과정이 없습니다.

주소: https://ronsipinoa.github.io/snu-buddha/

## 파일

| 경로 | 내용 |
| --- | --- |
| `index.html` | 본문 전체 (소개, 하는 일, 2026년 기록, 함께하기) |
| `en/index.html` | 영어판. 구조는 한국어판과 같고 문장만 옮겼습니다 |
| `assets/css/style.css` | 배색과 글꼴, 배치 |
| `assets/js/main.js` | 2026년 기록의 종류별 걸러 보기 |
| `assets/img/` | 사진, 로고, 연꽃 문양, 창립제 포스터 |

## 올라가 있는 곳

`RoNSipinoa/RoNSipinoa.github.io` 저장소의 `snu-buddha/` 폴더에 들어 있습니다.
이 폴더 안의 파일을 고쳐서 push하면 1–2분 뒤 사이트에 반영됩니다.

## 올린 뒤 손볼 곳

- **공유 미리보기 이미지**: 카카오톡 등은 절대 주소만 읽습니다. `index.html`의 `og:url`, `og:image` 값은
  지금 `https://ronsipinoa.github.io/snu-buddha/` 기준으로 적혀 있습니다. 폴더 이름이나 계정을 바꾸면 같이 고칩니다.
- **가입 링크**: 인스타그램 프로필에 걸린 `bit.ly/3DE9Znk` 를 그대로 썼습니다. 바뀌면 `index.html`에서 두 군데를 고칩니다.
- **영어판**: 한국어 `index.html`을 고치면 `en/index.html`의 같은 자리도 같이 고칩니다. 두 페이지는 메뉴 끝의 English / 한국어 링크로 오갑니다.
  영어판에서만 달라지는 글자 크기와 칸 너비는 `style.css` 맨 아래 `html:lang(en)` 규칙에 모아 두었습니다.
- **기록 추가**: `index.html`의 `<li class="event" …>` 한 줄이 행사 하나입니다. `data-kind`는
  `beophoe`(법회) · `temple`(템플스테이) · `union`(연합) · `visit`(견학·순례) · `event`(행사·나눔) 가운데 하나입니다.
  건수 표시는 `<span data-count>` 안의 숫자를 함께 고칩니다.

## 디자인 메모

- 배색은 창립제 포스터에서 그대로 땄습니다. 쪽빛 `#001b48`, 금 `#cda642`.
- 글꼴은 제목·본문 Hahmlet, 날짜·캡션 등 작은 글씨 IBM Plex Sans KR (Google Fonts).
- 로고와 연꽃 문양은 포스터에서 추출했습니다. 원본 벡터 파일이 있으면 `assets/img/mark.png`,
  `wordmark.png`, `lotus.png` 를 SVG로 바꾸면 더 선명합니다.

## 출처

내용과 사진은 2026 우수지회 활동보고서와 인스타그램 @snu_buddha 게시물에서 가져왔습니다.
