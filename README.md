# 달빛 뮤직 공작소 — Official AI Music Label

**Moonlight Music Studio · @dalbitmusic_kr** 의 공식 AI 뮤직 레이블 웹사이트입니다. 48곡 전곡과 8개 재생목록, 공식 MV·싱글 9편, 아티스트(아일린 · 월영 · 루나틱 · 야월 · 달빛 스튜디오), 무료 달빛 타로·청월 사주, 미니게임(⚔️ 월영 연대기 RPG · 🧼 먼지 사냥꾼), 협업 문의를 한곳에 담았습니다.

- **라이브 주소**: https://topnuskin-create.github.io/dalbit-music/
- **YouTube 채널**: https://www.youtube.com/@dalbitmusic_kr
- **문의**: topnuskin@gmail.com

## 구성

- `index.html` — 단일 파일 사이트 (CSS/JS 인라인, Pretendard + Playfair Display 폰트 CDN)
- `assets/yawol_ganggangsullae_poster.jpg` — 야월 (YAWOL) 아티스트 카드 포스터 「달빛 아래 강강술래」 (1920×1080, 1080p 마스터 f3620)
- `assets/yawol_debut_poster_v3.jpg` — 야월 (YAWOL) 데뷔 포스터 v3 (1920×1080, 보존)
- **Sticky 헤더 내비게이션**: MV관 · 아티스트 · 음악 · 라운지 · 협업·문의 · ⚔️ 월영 RPG ↗ · YouTube ↗ (스크롤 섹션 하이라이트)
- **히어로**: `밤의 빛으로, 오늘의 마음을 노래합니다.` · KPI(48 Tracks · 4 Official Artists · 8 Playlists · 8 Genres · 3h 29m) · 「🎧 48곡 전곡 연속듣기」(내부 연속재생 모달) · 「⚔️ 월영 연대기 RPG 플레이」 · 「아티스트 보기 ↓」
- **01 Official MV Showcase**: **`야월 (YAWOL) · 달빛 아래 강강술래`**(NEW MV · YAWOL 02 · 2단 전체 폭 피처드 카드, 블룸-크림슨 애니 톤, HzBV5edGIpo) · `야월 (YAWOL) · 피어나라 도깨비밤`(DEBUT MV · YAWOL) · `루나틱 (LUNATIK) · MOONLIGHT APEX` · `One More Day`(WORLD BALLAD) · 아일린 `황금빛 토요일` · 월영 `달 아래 검을 뽑아라` · `첫사랑아 (First Love)` 감성 발라드 — 스포트라이트 7카드
- **02 Artists**: 아일린(EILEEN) · 월영(WOLYEONG) · 루나틱(LUNATIK — 5인조 보이그룹, 멤버 카이·시우·렌·제이·노아) · **야월(YAWOL — 여자 5인조 일본 극장판 애니 전통 퓨전 그룹, 멤버 하린·연화·소하·설아·유나)** · 달빛 스튜디오 프로필 카드 5장 → 해당 탭 선택 후 음악 아카이브로 이동. 월영 카드에 「⚔️ 월영 연대기 RPG 플레이」 버튼
- **03 Music Archive**: 필터 탭(전체 48 · 🎀 아일린 1집 13 · 🎸 월영 1집 12 · 🌑 루나틱 1 · 🌸 야월 2 · 🌙 발라드 1탄 11 · 🪩 레트로 디스코 2 · 🎬 공식 MV·싱글 9 · 🌍 [WORLD] 2 · 🎧 로파이·트로트 2) + 실시간 검색 + 재생목록 배너 + 곡 카드 48장
- **04 달빛 라운지**: 무료 달빛 타로 · 무료 청월 사주 · 🎮 달빛 미니게임 — **⚔️ 월영 연대기 RPG**(https://topnuskin-create.github.io/wolyeong-rpg/) · **🧼 먼지 사냥꾼**(https://topnuskin-create.github.io/dust-hunter/)
- **05 Collab & Contact**: 브랜드송·로고송 제작 / AI 뮤직비디오 제작 / 채널·음원 협업 + 이메일 복사·메일 보내기
- **재생 모달**: YouTube IFrame API 연속재생(자동 다음 곡) · ⏮ 이전 · ⏭ 다음 · 🔀 셔플 · 🔁 연속재생 ON/OFF · 모바일 2열 큰 버튼 · iframe `sandbox`(최상위 페이지의 외부 이동 차단)
- **푸터**: YouTube · TikTok · Instagram · Threads · 컨텐츠 공작소 + 달빛 타로 · 청월 사주 · 월영 연대기 RPG · 먼지 사냥꾼 + 「🔗 사이트 링크 복사」

## 새 MV를 피처드로 올릴 때 (빌더 구조)

- 소스: `work/dalbit_web/{build.py, template.html, raw_items.json}` → `python3 build.py` → `index.html`
- `raw_items.json`: 곡을 해당 아티스트 배열(예: `yawol`)과 `all`에 추가 (YouTube 재생목록 `PLayCSSNsKUpk` 48개 videoId와 일치해야 빌드 통과)
- `build.py`: `YAWOL_META`에 곡 메타 추가 → `SPOTLIGHT` 맨 앞으로 새 MV 항목을 올리고 `featured=True`를 그 카드로 이동(`featured` 카드는 정확히 1개 assert) → 테마 CSS `.mv-card.mv-bloom` 재사용 가능

## 재생목록

| 앨범/장르 | 곡 수 | 재생목록 |
|---|---|---|
| 전곡 연속듣기 (마스터) | 48 | https://www.youtube.com/playlist?list=PLayCSSNsKUpk |
| 아일린 (EILEEN) 정규 1집 | 13 | https://www.youtube.com/playlist?list=PLIeEbS-Jas8Q |
| 월영 (WOLYEONG) 1집 (10곡 + Official MV 2편) | 12 | https://www.youtube.com/playlist?list=PLR8lQa_FJbWw |
| 루나틱 (LUNATIK) · DEBUT SINGLE 01 | 1 | https://www.youtube.com/playlist?list=PLBUL-BtZOI04 |
| 야월 (YAWOL) · DEBUT SINGLE 01 | 2 | https://www.youtube.com/playlist?list=PLRw4HXNJxyU8 |
| 약 빨고 만든 발라드 1탄 | 11 | https://www.youtube.com/playlist?list=PLY_L2kMxhx8c |
| 우리의 디스코 밤 | 2 | https://www.youtube.com/playlist?list=PLCEWxm0IDKSE |
| [WORLD] 글로벌 팝 · English / World Music | 2 | https://www.youtube.com/playlist?list=PLRpvANGsgQE8 |
| 공식 MV · 싱글 (9편) | 9 | — |
| 로파이 · 트로트 스페셜 | 2 | — (전곡 연속듣기 `PLayCSSNsKUpk`) |

> 본 페이지의 음원은 달빛 뮤직 공작소 오리지널 AI 제작 콘텐츠입니다.
