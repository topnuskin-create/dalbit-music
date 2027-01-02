/*!
 * dalbit-music shared i18n — KO / EN / MN / JA one-tap language switcher
 * (c) 2026 Moonlight Music Studio. No dependencies. Generated; edit carefully.
 *
 * <script src="assets/i18n.js"></script> in <head>.
 *  - inserts a pill switcher (KO | EN | MN | JA) at the end of .site-header .header-inner
 *  - language order: ?lang=en|mn|ja|ko  >  localStorage('dalbit_lang')  >  navigator.language (ko default; mn*->mn, ja*->ja, other -> en)
 *  - translates DOM text nodes + placeholder/aria-label/title attributes using __D[koText][lang]
 *  - [data-i18n-html="key"] elements get __HTMLD[key][lang] as innerHTML
 *  - dynamic page scripts use window.DalbitI18n.t(key, params) / .tr(text) and .onChange(fn)
 */
(function (global) {
  'use strict';
  var LANGS = ['ko', 'en', 'mn', 'ja'];
  var STORE_KEY = 'dalbit_lang';
  var PILL = [
    { code: 'ko', flag: '\ud83c\uddf0\ud83c\uddf7', label: 'KO', name: '\ud55c\uad6d\uc5b4' },
    { code: 'en', flag: '\ud83c\uddfa\ud83c\uddf8', label: 'EN', name: 'English' },
    { code: 'mn', flag: '\ud83c\uddf2\ud83c\uddf3', label: 'MN', name: '\u041c\u043e\u043d\u0433\u043e\u043b' },
    { code: 'ja', flag: '\ud83c\uddef\ud83c\uddf5', label: 'JA', name: '\u65e5\u672c\u8a9e' }
  ];

  var __D = {
 "달빛 뮤직": {
  "en": "Moonlight Music",
  "mn": "Сарны гэрэл Мюзик",
  "ja": "月明かりミュージック"
 },
 "달빛 뮤직 공작소": {
  "en": "Moonlight Music Studio",
  "mn": "Сарны гэрэл Хөгжмийн Студио",
  "ja": "月明かりミュージック工房"
 },
 "달빛 뮤직 공작소 맨 위로": {
  "en": "Back to top of Moonlight Music Studio",
  "mn": "Сарны гэрэл Хөгжмийн Студиогийн эхэнд",
  "ja": "月明かりミュージック工房の先頭へ"
 },
 "주요 섹션": {
  "en": "Main sections",
  "mn": "Үндсэн хэсгүүд",
  "ja": "メインセクション"
 },
 "페이지 내비게이션": {
  "en": "Page navigation",
  "mn": "Хуудасны навигаци",
  "ja": "ページ内ナビゲーション"
 },
 "MV관": {
  "en": "MV Hall",
  "mn": "MV",
  "ja": "MV"
 },
 "아티스트": {
  "en": "Artists",
  "mn": "Артист",
  "ja": "アーティスト"
 },
 "음악": {
  "en": "Music",
  "mn": "Хөгжим",
  "ja": "音楽"
 },
 "라운지": {
  "en": "Lounge",
  "mn": "Лаунж",
  "ja": "ラウンジ"
 },
 "협업·문의": {
  "en": "Contact",
  "mn": "Холбоо барих",
  "ja": "お問い合わせ"
 },
 "🎬 시네마": {
  "en": "🎬 Cinema",
  "mn": "🎬 Кино",
  "ja": "🎬 シネマ"
 },
 "⚔️ 월영 RPG": {
  "en": "⚔️ Wolyeong RPG",
  "mn": "⚔️ RPG",
  "ja": "⚔️ 月影RPG"
 },
 "← 달빛 뮤직 홈으로": {
  "en": "← Moonlight Music home",
  "mn": "← Нүүр хуудас",
  "ja": "← ホームへ"
 },
 "← 달빛 뮤직 레이블 홈": {
  "en": "← Moonlight Music home",
  "mn": "← Нүүр хуудас",
  "ja": "← ホームへ"
 },
 "달빛 뮤직 레이블 홈 (index.html)": {
  "en": "Moonlight Music label home (index.html)",
  "mn": "Сарны гэрэл лэйблийн эхлэл (index.html)",
  "ja": "月明かりミュージック レーベルホーム (index.html)"
 },
 "맨 위로 ↑": {
  "en": "Back to top ↑",
  "mn": "Эхэнд ↑",
  "ja": "トップへ ↑"
 },
 "본 페이지의 음원은 달빛 뮤직 공작소 오리지널 AI 제작 콘텐츠입니다.": {
  "en": "All music on this page is original AI-produced content by Moonlight Music Studio.",
  "mn": "Энэ хуудасны бүх хөгжим нь Сарны гэрэл Хөгжмийн Студиогийн оригинал AI агуулга юм.",
  "ja": "このページの音源は月明かりミュージック工房のオリジナルAI制作コンテンツです。"
 },
 "본 페이지의 음원과 영상은 달빛 뮤직 공작소 오리지널 AI 제작 콘텐츠입니다.": {
  "en": "All music and videos on this page are original AI-produced content by Moonlight Music Studio.",
  "mn": "Энэ хуудасны бүх хөгжим, дүрс бичлэг нь Сарны гэрэл Хөгжмийн Студиогийн оригинал AI агуулга юм.",
  "ja": "このページの音源と映像は月明かりミュージック工房のオリジナルAI制作コンテンツです。"
 },
 "전체": {
  "en": "All",
  "mn": "Бүгд",
  "ja": "すべて"
 },
 "▶ 클릭해서 바로 재생": {
  "en": "▶ Click to play now",
  "mn": "▶ Дарж шууд тоглуулах",
  "ja": "▶ クリックですぐ再生"
 },
 "▶ 재생": {
  "en": "▶ Play",
  "mn": "▶ Тоглуулах",
  "ja": "▶ 再生"
 },
 "▶ 재생목록 바로듣기": {
  "en": "▶ Play playlist now",
  "mn": "▶ Жагсаалтыг шууд тоглуулах",
  "ja": "▶ プレイリストをすぐ再生"
 },
 "▶ 전곡 연속듣기": {
  "en": "▶ Play all tracks",
  "mn": "▶ Бүх дууг дараалан тоглуулах",
  "ja": "▶ 全曲連続再生"
 },
 "▶ 96곡 전곡 연속듣기": {
  "en": "▶ Play all 96 tracks",
  "mn": "▶ Бүх 96 дууг дараалан тоглуулах",
  "ja": "▶ 全96曲を連続再生"
 },
 "▶ YouTube에서 열기 ↗": {
  "en": "▶ Open on YouTube ↗",
  "mn": "▶ YouTube дээр нээх ↗",
  "ja": "▶ YouTubeで開く ↗"
 },
 "▶ YouTube에서 보기 ↗": {
  "en": "▶ Watch on YouTube ↗",
  "mn": "▶ YouTube дээр үзэх ↗",
  "ja": "▶ YouTubeで観る ↗"
 },
 "📺 YouTube 재생목록 열기 ↗": {
  "en": "📺 Open YouTube playlist ↗",
  "mn": "📺 YouTube жагсаалт нээх ↗",
  "ja": "📺 YouTubeプレイリストを開く ↗"
 },
 "재생목록으로 듣기": {
  "en": "Listen on playlist",
  "mn": "Жагсаалтаар сонсох",
  "ja": "プレイリストで聴く"
 },
 "플레이어 닫기": {
  "en": "Close player",
  "mn": "Тоглуулагчийг хаах",
  "ja": "プレイヤーを閉じる"
 },
 "▶ 재생을 누르면 이 페이지에서 바로 재생돼요": {
  "en": "▶ Press play to listen right on this page",
  "mn": "▶ Тоглуулах товчийг дарвал энэ хуудсан дээр шууд тоглоно",
  "ja": "▶ 再生ボタンを押すと、このページですぐに再生されます"
 },
 "검색 결과가 없어요. 다른 곡명이나 장르로 찾아보세요.": {
  "en": "No results found. Try another song title or genre.",
  "mn": "Хайлтын үр дүн олдсонгүй. Өөр дууны нэр эсвэл төрлөөр хайж үзээрэй.",
  "ja": "検索結果がありません。別の曲名やジャンルで探してみてください。"
 },
 "전체 곡 보기": {
  "en": "Show all tracks",
  "mn": "Бүх дууг үзэх",
  "ja": "全曲を見る"
 },
 "🔗 사이트 링크 복사": {
  "en": "🔗 Copy site link",
  "mn": "🔗 Сайтын холбоос хуулах",
  "ja": "🔗 サイトリンクをコピー"
 },
 "🔗 이 페이지 링크 복사": {
  "en": "🔗 Copy this page link",
  "mn": "🔗 Энэ хуудсын холбоос хуулах",
  "ja": "🔗 このページのリンクをコピー"
 },
 "✅ 링크 복사됨!": {
  "en": "✅ Link copied!",
  "mn": "✅ Холбоос хуулагдлаа!",
  "ja": "✅ リンクをコピーしました！"
 },
 "✅ 링크 복사 완료!": {
  "en": "✅ Link copied!",
  "mn": "✅ Холбоос хуулагдлаа!",
  "ja": "✅ リンクをコピーしました！"
 },
 "링크가 복사되었습니다.": {
  "en": "Link copied.",
  "mn": "Холбоос хуулагдлаа.",
  "ja": "リンクをコピーしました。"
 },
 "📋 이메일 복사": {
  "en": "📋 Copy email",
  "mn": "📋 Имэйл хуулах",
  "ja": "📋 メールアドレスをコピー"
 },
 "✅ 이메일 복사됨!": {
  "en": "✅ Email copied!",
  "mn": "✅ Имэйл хуулагдлаа!",
  "ja": "✅ メールをコピーしました！"
 },
 "이메일 주소가 복사되었습니다.": {
  "en": "Email address copied.",
  "mn": "Имэйл хаяг хуулагдлаа.",
  "ja": "メールアドレスをコピーしました。"
 },
 "✉️ 메일 보내기": {
  "en": "✉️ Send email",
  "mn": "✉️ Мэйл илгээх",
  "ja": "✉️ メールを送る"
 },
 "🎬 컨텐츠 공작소": {
  "en": "🎬 Content Studio",
  "mn": "🎬 Контент Студи",
  "ja": "🎬 コンテンツ工房"
 },
 "자매 채널": {
  "en": "Sister channel",
  "mn": "Хамтрагч суваг",
  "ja": "姉妹チャンネル"
 },
 "무료로 즐기기 ·": {
  "en": "Free to enjoy ·",
  "mn": "Үнэгүй тоглох ·",
  "ja": "無料で楽しむ ·"
 },
 "🔮 달빛 타로": {
  "en": "🔮 Moonlight Tarot",
  "mn": "🔮 Сарны гэрэл тарот",
  "ja": "🔮 月明かりタロット"
 },
 "🌙 청월 사주": {
  "en": "🌙 Cheongwol Saju",
  "mn": "🌙 Чонвүр сажу",
  "ja": "🌙 清月四柱"
 },
 "🧼 먼지 사냥꾼": {
  "en": "🧼 Dust Hunter",
  "mn": "🧼 Тоос анчин",
  "ja": "🧼 ホコリハンター"
 },
 "© 2026 달빛 뮤직 공작소 · Moonlight Music Studio ·": {
  "en": "© 2026 Moonlight Music Studio ·",
  "mn": "© 2026 Сарны гэрэл Хөгжмийн Студио ·",
  "ja": "© 2026 月明かりミュージック工房 ·"
 },
 "⏮ 이전": {
  "en": "⏮ Previous",
  "mn": "⏮ Өмнөх",
  "ja": "⏮ 前へ"
 },
 "⏭ 다음": {
  "en": "⏭ Next",
  "mn": "⏭ Дараах",
  "ja": "⏭ 次へ"
 },
 "⏮ 이전 곡": {
  "en": "⏮ Previous track",
  "mn": "⏮ Өмнөх дуу",
  "ja": "⏮ 前の曲"
 },
 "다음 곡 ▶": {
  "en": "Next track ▶",
  "mn": "Дараагийн дуу ▶",
  "ja": "次の曲 ▶"
 },
 "🔀 셔플": {
  "en": "🔀 Shuffle",
  "mn": "🔀 Холимог",
  "ja": "🔀 シャッフル"
 },
 "🔀 셔플 ON": {
  "en": "🔀 Shuffle ON",
  "mn": "🔀 Холимог ON",
  "ja": "🔀 シャッフル ON"
 },
 "🔁 연속재생 ON": {
  "en": "🔁 Autoplay ON",
  "mn": "🔁 Тасралтгүй ON",
  "ja": "🔁 連続再生 ON"
 },
 "🔁 연속재생 OFF": {
  "en": "🔁 Autoplay OFF",
  "mn": "🔁 Тасралтгүй OFF",
  "ja": "🔁 連続再生 OFF"
 },
 "이전 곡": {
  "en": "Previous track",
  "mn": "Өмнөх дуу",
  "ja": "前の曲"
 },
 "다음 곡": {
  "en": "Next track",
  "mn": "Дараагийн дуу",
  "ja": "次の曲"
 },
 "셔플 재생": {
  "en": "Shuffle play",
  "mn": "Холимог тоглуулах",
  "ja": "シャッフル再生"
 },
 "연속재생": {
  "en": "Continuous play",
  "mn": "Тасралтгүй тоглуулах",
  "ja": "連続再生"
 },
 "외부 링크": {
  "en": "External links",
  "mn": "Гадаад холбоос",
  "ja": "外部リンク"
 },
 "재생 컨트롤": {
  "en": "Playback controls",
  "mn": "Тоглуулах удирдлага",
  "ja": "再生コントロール"
 },
 "YouTube 재생기": {
  "en": "YouTube player",
  "mn": "YouTube тоглуулагч",
  "ja": "YouTubeプレイヤー"
 },
 "{h}시간 {m}분": {
  "en": "{h} h {m} min",
  "mn": "{h} цаг {m} мин",
  "ja": "{h}時間{m}分"
 },
 "{m}분": {
  "en": "{m} min",
  "mn": "{m} мин",
  "ja": "{m}分"
 },
 "{n}곡 · 약 {time}": {
  "en": "{n} tracks · about {time}",
  "mn": "{n} дуу · ойролцоогоор {time}",
  "ja": "{n}曲・約{time}"
 },
 "전체 {n}곡 · 약 {time}": {
  "en": "All {n} tracks · about {time}",
  "mn": "Бүгд {n} дуу · ойролцоогоор {time}",
  "ja": "全{n}曲・約{time}"
 },
 "{cat} {n}곡 · 약 {time}": {
  "en": "{cat} · {n} tracks · about {time}",
  "mn": "{cat} · {n} дуу · ойролцоогоор {time}",
  "ja": "{cat}・{n}曲・約{time}"
 },
 "‘{q}’ 검색 결과 {n}곡": {
  "en": "Results for “{q}”: {n} tracks",
  "mn": "“{q}” хайлтын үр дүн: {n} дуу",
  "ja": "「{q}」の検索結果 {n}曲"
 },
 " ({cat} 범위)": {
  "en": " (in {cat})",
  "mn": " ({cat} дотор)",
  "ja": "（{cat}内）"
 },
 "{title} 커버": {
  "en": "{title} cover",
  "mn": "{title} ковер",
  "ja": "{title} カバー"
 },
 "{n}곡 전곡 연속듣기": {
  "en": "Play all {n} tracks",
  "mn": "Бүх {n} дууг дараалан тоглуулах",
  "ja": "全{n}曲を連続再生"
 },
 "{name} 재생목록 듣기": {
  "en": "Listen to {name} playlist",
  "mn": "{name} жагсаалтыг сонсох",
  "ja": "{name} プレイリストを聴く"
 },
 "재생": {
  "en": "Play",
  "mn": "Тоглуулах",
  "ja": "再生"
 },
 "썸네일": {
  "en": "thumbnail",
  "mn": "нэвтрүүлэг",
  "ja": "サムネイル"
 },
 "재생 시간 {d}": {
  "en": "Duration {d}",
  "mn": "Үргэлжлэх хугацаа {d}",
  "ja": "再生時間 {d}"
 },
 "{t} YouTube에서 열기": {
  "en": "Open {t} on YouTube",
  "mn": "{t} — YouTube дээр нээх",
  "ja": "{t}をYouTubeで開く"
 },
 "검색결과": {
  "en": "Search results",
  "mn": "Хайлтын үр дүн",
  "ja": "検索結果"
 },
 "달빛 뮤직 레이블 소개": {
  "en": "About the Moonlight Music label",
  "mn": "Сарны гэрэл лэйблийн танилцуулга",
  "ja": "月明かりミュージック・レーベルの紹介"
 },
 "레이블 핵심 수치": {
  "en": "Label key stats",
  "mn": "Лэйблийн гол тоо",
  "ja": "レーベルの主要数値"
 },
 "Tracks": {
  "en": "Tracks",
  "mn": "Дуу",
  "ja": "曲"
 },
 "Official Artists": {
  "en": "Official Artists",
  "mn": "Албан уран бүтээлчид",
  "ja": "公式アーティスト"
 },
 "Playlists": {
  "en": "Playlists",
  "mn": "Тоглуулах жагсаалт",
  "ja": "プレイリスト"
 },
 "Genres": {
  "en": "Genres",
  "mn": "Төрөл",
  "ja": "ジャンル"
 },
 "Total Runtime": {
  "en": "Total Runtime",
  "mn": "Нийт үргэлжлэх хугацаа",
  "ja": "総再生時間"
 },
 "🎧 96곡 전곡 연속듣기": {
  "en": "🎧 Play all 96 tracks",
  "mn": "🎧 Бүх 96 дууг дараалан сонсох",
  "ja": "🎧 全96曲を連続再生"
 },
 "⚔️ 월영 연대기 RPG 플레이": {
  "en": "⚔️ Play Wolyeong Chronicles RPG",
  "mn": "⚔️ Wolyeong Chronicles RPG тоглох",
  "ja": "⚔️ 月影年代記RPGをプレイ"
 },
 "아티스트 보기 ↓": {
  "en": "See artists ↓",
  "mn": "Уран бүтээлчдийг үзэх ↓",
  "ja": "アーティストを見る ↓"
 },
 "공식 채널 @dalbitmusic_kr · 12개 재생목록 · 총 재생 시간 약 6시간 3분": {
  "en": "Official channel @dalbitmusic_kr · 12 playlists · about 6 h 3 min total runtime",
  "mn": "Албан суваг @dalbitmusic_kr · 12 тоглуулах жагсаалт · нийт хугацаа ойролцоогоор 6 цаг 3 мин",
  "ja": "公式チャンネル @dalbitmusic_kr・プレイリスト12本・総再生時間 約6時間3分"
 },
 "100% AI 뮤직비디오 — 실사 시네마틱부터 일본 극장판 애니까지. 카드를 누르면 이 페이지에서 96곡 연속재생으로 바로 이어집니다.": {
  "en": "100% AI music videos — from live-action cinema to Japanese theatrical anime. Tap a card to jump straight into continuous play of all 96 tracks on this page.",
  "mn": "100% AI хөгжмийн дүрс бичлэг — бодит киноноос Японы театрын аниме хүртэл. Картыг дарвал энэ хуудсан дээр 96 дууны тасралтгүй тоглолт шууд эхэлнэ.",
  "ja": "100% AIミュージックビデオ — 実写シネマから日本劇場版アニメまで。カードを押すと、このページで全96曲の連続再生がすぐに始まります。"
 },
 "달빛 뮤직 레이블을 이끄는 공식 아티스트 라인업. 카드를 눌러 각 아티스트의 음악을 바로 들어 보세요.": {
  "en": "The official artist lineup leading the Moonlight Music label. Tap a card to listen to each artist right away.",
  "mn": "Сарны гэрэл лэйблийг тэргүүлж буй албан уран бүтээлчдийн бүрэлдэхүүн. Картыг дарж тухайн уран бүтээлчийн хөгжмийг шууд сонсоорой.",
  "ja": "月明かりミュージック・レーベルを牽引する公式アーティスト陣。カードを押すと、各アーティストの音楽をすぐに聴けます。"
 },
 "청량한 누디스코 브라스와 반짝이는 멜로디, 그리고 138컷 부채 군무의 국악 퓨전 트랩까지. 「톡, 톡! 에일릿」·「달빛 부채」·「황금빛 토요일」·「앙코르」의 주인공, 에일릿 (EILEEN) 정규 1집.": {
  "en": "Fresh nu-disco brass, sparkling melodies, and Korean traditional fusion trap with a 138-shot fan dance. The stars of “Tok, Tok! Eileen”, “Moonlight Fan”, “Golden Saturday” and “Encore” — EILEEN's 1st studio album.",
  "mn": "Цэнгэг ню-диско хүрэл бүрээ, гялтганасан аялгуу, мөн 138 кадрын салхин бүжигтэй солонгос уламжлалт фьюжн трап. «Ток, ток! Eileen», «Сарны гэрлийн сэв», «Алтан бямба», «Анкор» дууны одод — EILEEN-ий 1-р студийн цомог.",
  "ja": "爽やかなニューディスコのブラスと輝くメロディ、そして138カットの扇子ダンスの国楽フュージョントラップまで。「トク、トク！EILEEN」・「月明かりの扇」・「黄金の土曜日」・「アンコール」の主役、EILEEN 1stフルアルバム。"
 },
 "조선 퓨전 헤비록을 부르는 4인조 여성 락밴드. 거침없는 기타 리프와 달빛 같은 울림, 정규 1집에 이어 정규 2집 「붉은 달이 뜬다」·「백야의 칼춤」·「검은 파도를 갈라라」·「새벽 고속도로」를 발표했습니다. ⚔️ 달빛 아래 다크 판타지 액션 RPG 「월영 연대기」의 주인공이기도 합니다.": {
  "en": "A four-member female rock band singing Joseon fusion heavy rock. With fearless guitar riffs and a moonlit resonance, they followed their 1st album with the 2nd album “Red Moon Rising”, “White Night Blade”, “Part the Black Wave” and “Dawn Highway”. They are also the heroes of the dark fantasy action RPG “Wolyeong Chronicles” under the moonlight. ⚔️",
  "mn": "Чосон фьюжн хэви рок дуулдаг 4 гишүүнтэй эмэгтэй рок хамтлаг. Эрч хүчтэй гитарын рифф, сарны гэрэл мэт цуурайтай дуугаар 1-р цомгийн дараа 2-р цомог «Улаан сар мандана» · «Цагаан шөнийн сэлмийн бүжиг» · «Хар давалгааг хуваа» · «Үүрийн хурдны зам»-ыг гаргасан. Мөн сарны гэрэл дор өрнөх дарк фэнтэзи экшн RPG «Wolyeong Chronicles»-ийн гол баатрууд юм. ⚔️",
  "ja": "朝鮮フュージョンヘビーロックを歌う4人組女性ロックバンド。容赦ないギターリフと月光のような響きで、1stアルバムに続き2ndアルバム「赤い月が昇る」・「白夜の剣舞」・「黒い波を切り裂け」・「夜明けの高速道路」を発表しました。月光の下のダークファンタジーアクションRPG「月影年代記」の主人公でもあります。⚔️"
 },
 "거대한 푸른 보름달 아래 V자 칼군무를 펼치는 5인조 다크 판타지 힙합 댄스 그룹. 데뷔 싱글 「MOONLIGHT APEX (달빛의 포식자)」로 전격 데뷔한 달빛 뮤직 레이블의 보이그룹입니다. 2nd 싱글 「기억은 묻히지 않아 (ECLIPSE)」로 붉은 개기일식 아래 124컷 정면 칼군무를 터뜨렸고, 3rd 싱글 「Crimson Crown (붉은 왕관 · BLOOD MOON)」으로 붉은 달빛 왕좌 대성당에서 183컷 고속 정면 칼군무로 트릴로지를 완결했습니다. 4th 싱글 「OBSIDIAN (흑요석 · GOLDEN THUNDER)」에서는 흑요석 지하 원형 투기장·습기 낀 현무암 브릿지·골드 레이저 케이지·금빛 화염 계단 왕좌 4개 공간을 141컷 고속 비트컷으로 누비며, 어둠 속에서 더 단단해진 루나틱의 귀환을 선언합니다.": {
  "en": "A five-member dark fantasy hip-hop dance group that unfolds V-shaped knife choreography under a giant blue full moon. They debuted with the single “MOONLIGHT APEX” as the boy group of the Moonlight Music label. Their 2nd single “기억은 묻히지 않아 (ECLIPSE)” unleashed 124 frontal knife-dance shots under a red total eclipse, and the 3rd single “Crimson Crown (BLOOD MOON)” completed the trilogy with 183 rapid frontal shots in the crimson moonlit throne cathedral. On the 4th single “OBSIDIAN (흑요석 · GOLDEN THUNDER)”, they race through four spaces — an obsidian underground arena, a damp basalt bridge, a gold laser cage and a golden flame stair throne — in 141 rapid beat cuts, declaring the return of LUNATIK, harder in the dark.",
  "mn": "Аварга хөх тэнгэрийн энх сарны дор V хэлбэрийн хутга бүжиг үзүүлдэг 5 гишүүнтэй дарк фэнтэзи хип хоп бүжгийн хамтлаг. «MOONLIGHT APEX» дебют синглээр Сарны гэрэл лэйблийн хөвгүүдийн хамтлагаар тодорсон. 2-р сингл «기억은 묻히지 않아 (ECLIPSE)»-ээр улаан бүтэн хиртэлтийн дор 124 кадрын урд талын хутга бүжгийг дэлгэж, 3-р сингл «Crimson Crown (BLOOD MOON)»-ээр улаан сарны хаан сэнтийн сүмд 183 кадрын хурдтай урд талын хутга бүжгээр трилогийг дуусгасан. 4-р сингл «OBSIDIAN (흑요석 · GOLDEN THUNDER)»-ээр обсидианы газар доорхи дугуй тулааны талбай, чийгтэй базальтын гүүр, алтан лазер торон, алтан галын шатны сэнтий гэсэн 4 орон зайг 141 хурдны бит кадраар туулж, «харанхуйд улам хатуурсан» LUNATIK-ийн эргэн ирэлтийг зарлана.",
  "ja": "巨大な青い満月の下でV字の剣舞を繰り広げる5人組ダークファンタジーヒップホップダンスグループ。デビューシングル「MOONLIGHT APEX（月光の捕食者）」で電撃デビューした月明かりミュージック・レーベルのボーイズグループです。2ndシングル「기억은 묻히지 않아（ECLIPSE）」では赤い皆既日食の下で124カットの正面剣舞を放ち、3rdシングル「Crimson Crown（赤い王冠・BLOOD MOON）」では赤い月光の玉座大聖堂で183カットの高速正面剣舞によりトリロジーを完結させました。4thシングル「OBSIDIAN（黒曜石・GOLDEN THUNDER）」では、黒曜石の地下円形闘技場・湿った玄武岩のブリッジ・ゴールドレーザーケージ・黄金の炎の階段の玉座という4つの空間を141カットの高速ビートカットで駆け抜け、闇の中でより強くなったLUNATIKの帰還を宣言します。"
 },
 "조선 궁궐의 보름달과 등롱, 강강술래의 불꽃 고리 아래 피어나는 여자 5인조 일본 극장판 애니 스타일 전통 퓨전 그룹. 데뷔곡 「피어나라 도깨비밤」에 이어 2번째 싱글 「달빛 아래 강강술래」, 3번째 싱글 「은하수 아래 연등」, 4번째 싱글 「은빛 눈물 (Silver Tears)」까지 100% 움직이는 2D 셀셰이딩 애니메이션 뮤직비디오로 노래합니다. 5번째 싱글 「피어나라 서리꽃 (Frost Flower Vow)」에서는 얼음 궁전·서리꽃 정원·붉은 달빛 궁궐 마당·얼음 호수 회랑 4개의 공간을 45컷 감성 애니 호흡으로 누비며 천 년의 약속 '서리꽃의 맹세'를 다시 피워 냅니다.": {
  "en": "A five-member traditional fusion group in Japanese theatrical-anime style, blooming under the full moon and lanterns of Joseon palaces and the fiery rings of Ganggangsullae. From the debut song “피어나라 도깨비밤” to the 2nd single “달빛 아래 강강술래”, the 3rd single “은하수 아래 연등” and the 4th single “은빛 눈물 (Silver Tears)”, they sing through 100% animated 2D cel-shaded music videos. On the 5th single “피어나라 서리꽃 (Frost Flower Vow)”, the five girls travel through four spaces — an ice palace, a frost-flower garden, a red-moonlight palace courtyard and an ice-lake corridor — in 45 cuts of emotional anime pacing, and re-bloom the thousand-year vow, the “Frost Flower Vow”.",
  "mn": "Чосон ордны энх сар, дэнлүү, Канкансуллэ бүжгийн галт цагираг дор цэцэглэдэг 5 охинтой Японы театрын аниме хэв маягийн уламжлалт фьюжн хамтлаг. Дебют дуу «피어나라 도깨비밤»-ээс эхлэн 2-р сингл «달빛 아래 강강술래», 3-р сингл «은하수 아래 연등», 4-р сингл «은빛 눈물 (Silver Tears)» хүртэл 100% хөдөлдөг 2D селл-шэйдинг аниме дүрс бичлэгээр дуулдаг. 5 дахь сингл «피어나라 서리꽃 (Frost Flower Vow)»-д таван охин мөсөн ордон, царцсан цэцгийн цэцэрлэг, улаан сарны ордны хашаа, мөсөн нуурын коридорыг 45 кадрын аниме хэмнэлээр туулж, мянган жилийн амлалт «Царцсан цэцгийн тангаргийг» дахин цэцэглүүлнэ.",
  "ja": "朝鮮の宮殿の満月と灯籠、カンカンスルレの炎の輪の下で咲く女性5人組の日本劇場版アニメ風伝統フュージョングループ。デビュー曲「피어나라 도깨비밤」に続き、2ndシングル「月明かりの下のカンカンスルレ」、3rdシングル「天の川の下の提灯」、4thシングル「銀の涙（Silver Tears）」まで、100%動く2Dセルシェーディングアニメーションのミュージックビデオで歌います。5thシングル「피어나라 서리꽃（Frost Flower Vow）」では、氷の宮殿・霜の花の庭園・赤い月明かりの宮殿の中庭・氷の湖の回廊という4つの空間を45カットの情感あふれるアニメの呼吸で巡り、千年の約束「霜の花の誓い」を再び咲かせます。"
 },
 "국악 보컬 소리와 래퍼 화랑이 만난 여성 국악×힙합 듀오. 장구·가야금·태평소 위로 808 랩이 흐르는 데뷔 싱글 「달빛 아래 풍류」로 달빛 뮤직의 5번째 아티스트로 합류했고, 2nd 싱글 「달빛 주문」으로 붉은 달 아래 주문을 걸었고, 3rd 싱글 「붉은 실」로 밤을 하나로 묶었고, 5th 싱글 「달빛 주막」에서는 호박빛·자홍·보랏빛 네온이 흐르는 조선 야간 주막에서 미드나잇 인디고×앤티크 골드 나이트 글램 룩으로 78컷 고속 비트컷을 터뜨렸고, 6th 싱글 「달빛잔 풍류」에서는 딥 플럼 벨벳과 실버 크리스탈 스파클의 달빛 글램 룩으로 달빛 연못 정자·루프탑 한옥 바·네온 대나무 숲·보름달 앙코르 무대를 79컷 고속 비트컷으로 달렸습니다. 그리고 특별판 「풍류의 밤」에서는 로열 에메랄드 벨벳×블랙 사틴×샴페인 골드 체인 퓨전 한복 갈라 룩과 에메랄드 렌즈 선글라스로 보름달 대리석 궁전 광장·네온 붉은 실 스테이지·거울 수면 한옥 누각·황금 꽃잎 앙코르 돔을 195컷 벨로시티 에딧과 85개 스피드 램프로 달렸습니다. 그리고 7th 싱글 「날아라 황금 나비」에서는 블랙 라커×미러골드 나비 퓨전 한복의 골든 글램 룩으로 여명 금빛 궁궐 마당·블랙×골드 미러 808 런웨이·구름다리 천상 정자·황금 부채 앙코르 돔을 123컷 하드컷으로 달렸습니다. 그리고 8th 싱글 「여덟 번째 박자」에서는 잉크 블랙 실크×제이드 그린×버밀리언 퓨전 한복의 잉크 실크 스트리트 글램 룩으로 새벽 장터 아케이드·장구·북 퍼커션 홀·네온 한옥 브릿지·금박 미러 광장 스테이지를 186컷 고속 비트컷으로 달렸습니다. 그리고 9th 싱글 「맥이 뛴다」 feat. 맥(MAEK)에서는 잉크 블랙 실크×크림슨 레드×시안 블루×앤티크 골드 퓨전 한복 룩과 흑금 갓·실버 하프 마스크로 달빛 흑요석 궁궐 마당·지하 사이버 한옥 비트박스 볼트·한옥 처마 루프탑 스테이지를 100컷 고속 비트컷으로 달렸습니다.": {
  "en": "A female Korean traditional × hip-hop duo where pansori vocalist Sori meets rapper Hwarang. They joined Moonlight Music as its 5th artist with the debut single “Moonlight Pungryu”, where 808 rap flows over janggu, gayageum and taepyeongso. The 2nd single “Moonlight Spell” cast a spell under the red moon, the 3rd single “Red Thread” tied the night into one, the 5th single “Moonlight Tavern” fired 78 rapid beat cuts in a Joseon night tavern glowing with amber, magenta and violet neon in midnight indigo × antique gold night-glam looks, and the 6th single “Dalbitjan Pungryu” raced through 79 rapid beat cuts from a moonlit pond pavilion to a rooftop hanok bar, a neon bamboo forest and a full-moon encore stage in deep plum velvet and silver crystal sparkle. Its Special Edition “Pungryuui Bam (Night of Pungryu)” raced through 195 velocity-edit cuts and 85 speed ramps across a full-moon marble palace plaza, a neon red-thread stage, a mirror-water hanok pavilion and a golden petal encore dome in royal emerald velvet × black satin × champagne gold chain fusion hanbok gala looks. And the 7th single “Fly, Golden Butterfly” raced through 123 hard cuts across a golden-dawn palace courtyard, a black×gold mirror 808 runway, a cloud-bridge heavenly pavilion and a golden fan encore dome in black lacquer × mirror-gold butterfly fusion hanbok golden-glam looks. And the 8th single “Yeodeol Beonjjae Bakja (The Eighth Beat)” raced through 186 rapid beat cuts across a dawn market arcade, a janggu & drum percussion hall, a neon hanok bridge and a gold-mirror plaza stage in ink-black silk × jade green × vermilion fusion hanbok street-glam looks. And the 9th single “맥이 뛴다 (Maek-i Ttwinda)” feat. MAEK raced through 100 rapid beat cuts across a moonlight obsidian palace courtyard, an underground cyber-hanok beatbox vault and a hanok-eaves rooftop stage in ink-black silk × crimson red × cyan blue × antique gold fusion hanbok looks with a black-gold gat and a brushed silver half mask.",
  "mn": "Солонгос уламжлалт дуучин Сори, реппер Хваранг нарын эмэгтэй уламжлалт хөгжим×хип хоп дуэт. Жангү, каягым, тэпёнсо дээр 808 рэп урсдаг дебют сингл «Сарны гэрэл дорх Пүнрү»-гээр Сарны гэрэл мюзикийн 5 дахь уран бүтээлчээр нэгдсэн. 2-р сингл «Сарны шившлэг»-ээр улаан сарны дор шившлэг хийж, 3-р сингл «Улаан утас»-аар шөнийг нэгтгэж, 5-р сингл «Сарны гэрлийн буудал»-аар хүрэн, хүрэн ягаан, ягаан неон гэрэлтсэн Чосон шөнийн буудалд миднайт индиго×антик алт глэм өнгөөр 78 хурдтай бит кадр дэлгэж, 6-р сингл «Dalbitjan Pungryu»-гээр гүн чавга хилэн, мөнгөн болор гялбаатай сарны глэм өнгөөр сарны цөөрмийн халхавч, дээвэр дээрх ханок баар, неон хулсны ой, энх сарны анкор тайзыг 79 хурдтай бит кадраар туулсан. Тусгай хэвлэл «Пүнрёүгийн шөнө»-гээр хатан эрмэлзэл ногоон хилэн×хар сатин×шампань алтан гинжний фьюжн ханбок гала хувцастайгаар тэргэл сарны гантиг ордны талбай, неон улаан утасны тайз, толь усан ханок цамхаг, алтан дэлбээний анкор бөмбөгөрт 195 кадр, 85 хурдны засвараар туулсан. Мөн 7 дахь сингл «Наран алтан эрвээхэй нис»-ээр хар лакаа×толь алтан эрвээхэй фьюжн ханбокны алтан глэм өнгөөр өглөөний алтан ордны хашаа, хар×алт толь 808 харваа, үүлэн гүүрний тэнгэрийн халхавч, алтан халбаган анкор бөмбөгөрийг 123 кадрын хатуу зүсэлтээр туулсан. Мөн 8 дахь сингл «Найм дахь цохилт»-оор хар торгон×нефрит ногоон×улаан фьюжн ханбокын гэрэлт гудамжны глэм өнгөөр үүр цайх захын гудамж, жангү·хэнгэрэгийн цохилтын танхим, неон ханок гүүр, алт тольтой талбайн тайзыг 186 хурдтай бит кадраар туулсан. Мөн 9 дэх сингл «Маг доргилно» (MAEK-тай хамт) нь хар торгон×улаан×циан×антик алт фьюжн ханбок өнгөөр сарны гэрэлт хар шилэн ордны хашаа, газрын доорх кибер ханок битбокс бүрхүүл, ханок дээврийн тайзыг 100 хурдтай бит кадраар туулсан.",
  "ja": "国楽ボーカルのソリとラッパーのファランが出会った女性国楽×ヒップホップデュオ。チャング・カヤグム・テピョンソの上を808ラップが流れるデビューシングル「月明かりの下の風流」で月明かりミュージックの5番目のアーティストとして合流し、2ndシングル「月明かりの呪文」で赤い月の下に呪文をかけ、3rdシングル「赤い糸」で夜をひとつに結び、5thシングル「月明かりの宿」では琥珀色・マゼンタ・紫のネオンが流れる朝鮮の夜の宿でミッドナイトインディゴ×アンティークゴールドのナイトグラムルックにより78カットの高速ビートカットを放ち、6thシングル「月明かりの盃の風流」ではディーププラムベルベットとシルバークリスタルの月光グラムルックで、月明かりの池の亭・ルーフトップ韓屋バー・ネオンの竹林・満月のアンコールステージを79カットの高速ビートカットで駆け抜けました。スペシャルエディション「風流の夜」ではロイヤルエメラルドベルベット×ブラックサテン×シャンパンゴールドチェーンのフュージョン韓服ガラルックで、満月の大理石宮殿広場・ネオンの赤い糸ステージ・鏡の水面の韓屋楼閣・黄金の花びらのアンコールドームを195カットのベロシティ編集と85本のスピードランプで駆け抜けました。そして7thシングル「날아라 황금 나비（黄金の蝶よ、舞え）」ではブラックラッカー×ミラーゴールド蝶のフュージョン韓服ゴールデングラムルックで、夜明けの黄金宮殿の中庭・ブラック×ゴールドのミラー808ランウェイ・雲の橋の天界の亭・黄金の扇のアンコールドームを123カットのハードカットで駆け抜けました。そして8thシングル「여덟 번째 박자（八番目の拍）」ではインクブラックのシルク×ジェイドグリーン×バーミリオンのフュージョン韓服ストリートグラムルックで、夜明けの市場アーケード・チャングと太鼓のパーカッションホール・ネオン韓屋ブリッジ・金箔ミラーの広場ステージを186カットの高速ビートカットで駆け抜けました。そして9thシングル「맥이 뛴다（脈が走る）」feat. マク（MAEK）では、インクブラックのシルク×クリムゾンレッド×シアンブルー×アンティークゴールドのフュージョン韓服ルックと黒金の笠・シルバーハーフマスクで、月明かりの黒曜石宮殿の中庭・地下サイバー韓屋ビートボックス・ヴォルト・韓屋の軒先ルーフトップステージを100カットの高速ビートカットで駆け抜けました。"
 },
 "보랏빛 네온 링 위 압도적인 카리스마와 칼군무로 데뷔한 달빛 뮤직 레이블의 6번째 정식 팀, 신인 4인조 걸그룹. 데뷔곡 「다 비켜」 · TRACK 02 「문을 열어」 · TRACK 03 「Watch Me Take The Light」 · TRACK 04 「길터의 노래」 · TRACK 05 「새벽까지 달려 (Run Till Dawn)」에 이어, TRACK 06 「우리의 무대」로 보랏빛 레이저와 불꽃이 쏟아지는 스타디움 아레나와 황금 콘페티 앙코르 무대를 열었습니다. 그리고 TRACK 07 「우리의 무대 (불꽃 Ver.)」에서는 황금·바이올렛 불꽃이 쏟아지는 야외 스타디움 메인 스테이지, 네온 파이어 터널 런웨이, 한강 불꽃 바지선 워터 스테이지, 거대 콘페티·레이저 앙코르 돔을 119컷 비트컷 칼군무로 달렸습니다. 그리고 TRACK 08 「체포하겠어」에서는 마젠타·시안 네온의 네온 조사실, 사이렌 네온 골목, 옥상 수사본부, 경찰서 네온 로비 4개 공간을 158컷 고속 비트컷으로 달렸습니다.": {
  "en": "The 6th official team of the Moonlight Music label — a rookie four-member girl group that debuted with overwhelming charisma and knife choreography on a violet neon ring. After “Move Over”, TRACK 02 “Open the Door”, TRACK 03 “Watch Me Take The Light”, TRACK 04 “Gilteo's Song” and TRACK 05 “Run Till Dawn”, TRACK 06 “Our Stage” opened a stadium arena pouring violet lasers and fireworks and a golden confetti encore stage. And TRACK 07 “Our Stage (Fireworks Ver.)” raced through 119 beat-cut knife-choreography shots across a fireworks-burst outdoor stadium main stage, a neon fire tunnel runway, a Han River fireworks barge water stage and a giant confetti·laser encore dome in violet × black × silver fusion hanbok. And TRACK 08 “I'll Arrest You” raced through 158 rapid beat cuts across four spaces — a neon interrogation room, a siren neon alley, a rooftop investigation HQ and a police-station neon lobby — in violet × black × silver fusion hanbok with cropped black leather detective jackets.",
  "mn": "Сарны гэрэл лэйблийн 6 дахь албан ёсны баг, ягаан неон цагираг дээр гайхалтай харизма, хутга бүжгээр дебют хийсэн шинэ 4 гишүүнтэй охидын хамтлаг. «Зам тавь», TRACK 02 «Хаалгыг онгойлго», TRACK 03 «Watch Me Take The Light», TRACK 04 «Гилтеогийн дуу», TRACK 05 «Үүр хүртэл гүй»-н дараа TRACK 06 «Бидний тайз»-аар ягаан лазер, гал ходоодтой цэнгэлдэх талбай, алтан конфетти анкор тайзыг нээсэн. Мөн TRACK 07 «Бидний тайз (галт цэцэг Ver.)» дуунд алтан·ягаан галт цэцэг асгарах задгай цэнгэлдэх үндсэн тайз, неон галын хонгил, Хан голын галт цэцгийн баржтай усан тайз, аварга конфетти·лазер анкор бөмбөгөрийг 119 бит кадрын хутга бүжгээр туулсан. Мөн TRACK 08 «Би чамайг баривчлах болно»-д магента·циан неон мөрдөгчийн өрөө, сирена неон гудамж, дээврийн мөрдөгчдийн байр, цагдаагийн неон лобби гэсэн 4 орон зайг 158 хурдтай бит кадраар туулсан.",
  "ja": "紫のネオンリングの上で圧倒的なカリスマと剣舞でデビューした月明かりミュージック・レーベルの6番目の正式チーム、新人4人組ガールズグループ。デビュー曲「다 비켜（どけ）」・TRACK 02「문을 열어（扉を開けて）」・TRACK 03「Watch Me Take The Light」・TRACK 04「길터의 노래（GILTEOの歌）」・TRACK 05「새벽까지 달려（Run Till Dawn）」に続き、TRACK 06「우리의 무대（私たちのステージ）」で紫のレーザーと炎が降り注ぐスタジアムアリーナと黄金の紙吹雪のアンコールステージを開きました。そしてTRACK 07「우리의 무대 (불꽃 Ver.)（私たちのステージ（花火 Ver.））」では、黄金・バイオレットの花火が降り注ぐ野外スタジアムのメインステージ、ネオンファイアトンネルのランウェイ、漢江の花火バージのウォーターステージ、巨大な紙吹雪・レーザーのアンコールドームを119カットのビートカット剣舞で駆け抜けました。そしてTRACK 08「체포하겠어（逮捕しちゃう）」では、マゼンタ・シアンのネオン尋問室、サイレン・ネオン路地、屋上捜査本部、警察署ネオンロビーの4空間を158カットの高速ビートカットで駆け抜けました。"
 },
 "새벽 감성 발라드부터 7080 레트로 디스코·트로트, [WORLD] 글로벌 팝·발라드와 몽골 나이트 힙합 R&B, 카페·로파이 BGM까지. 달빛 뮤직 공작소의 감성 보컬 프로젝트. 그리고 7080 레트로 디스코 #1 「다시 내 곁으로」에서는 미러볼 디스코 홀·네온 롤러장·비 내린 서울 레트로 골목·빈티지 LP 음악살롱을 4인조 레트로 디스코 크루가 146컷 고속 비트컷으로 누빕니다. 이어 7080 레트로 디스코 #2 「다시 너와 춤을 출래」에서는 미러볼 디스코 스테이지·네온 롤러장·서울 레트로 밤시장 거리·달빛 루프탑 댄스플로어를 125컷 고속 비트컷으로 누빕니다. 이어 7080~80년대 겨울 발라드 「그 겨울 다방 창가 (Geu Gyeol Dabang Changga)」에서는 눈 내리는 다방 창가·LP·진공관 부스·함박눈 골목의 빨간 공중전화·노을 눈덮인 기찻길 테라스를 67컷 시네마틱으로 누빕니다. 이어 7080 레트로 디스코 #3 「미러볼 아래서 (Under the Mirrorball)」에서는 1978 서울 호텔 볼룸·크롬·글래스 네온 브라스 무대·한강 야경 크루즈 오픈 데크·아날로그 신디사이저 백스테이지 라운지를 129컷 고속 비트컷으로 누빕니다.": {
  "en": "From dawn-lit emotional ballads to 7080 retro disco and trot, [WORLD] global pop and ballads, Mongolian night hip-hop R&B, and café lo-fi BGM. Moonlight Music Studio's emotional vocal project. And in 7080 Retro Disco #1 “Come Back to My Side”, a four-piece retro disco crew races through 146 fast beat cuts across a mirrorball disco hall, a neon roller rink, a rain-soaked retro Seoul alley and a vintage LP music salon. Next, in 7080 Retro Disco #2 “Let's Dance Again”, the crew races through 125 fast beat cuts across a mirrorball disco stage, the neon roller rink, a retro Seoul night market street and a moonlit rooftop dance floor. Next, in the 7080–80s winter ballad “그 겨울 다방 창가 (The Winter Dabang Window)”, 67 cinematic shots travel through a snowy dabang window, an LP & vacuum-tube booth, a snowy alley with a red phone booth and a sunset railway terrace over snow. Next, in 7080 Retro Disco #3 “미러볼 아래서 (Under the Mirrorball)”, 129 fast beat cuts race through a 1978 Seoul hotel ballroom, a chrome & glass neon brass stage, a Han River night cruise open deck and an analog synth backstage lounge.",
  "mn": "Үүрийн сэтгэл хөдлөм балладаас 7080 ретро диско, трот, [WORLD] дэлхийн поп, баллад, Монгол шөнийн хип хоп R&B, кафе лоу-фай BGM хүртэл. Сарны гэрэл Хөгжмийн Студиогийн сэтгэл хөдлөлийн дуу хоолойн төсөл. Мөн 7080 ретро диско #1 «Над дэргэд минь буцаж ир»-т 4 гишүүнтэй ретро диско баг толин бөмбөлөгт диско танхим, неон гүйлтийн талбай, бороо шивэрсэн Сөүлийн ретро гудамж, хуучны LP хөгжмийн салоныг 146 кадрын хурдтай зүсэлтээр туулна. Дараа нь 7080 ретро диско #2 «Дахин чамтай бүжихээр»-т толин бөмбөлөгт диско тайз, неон гулсуурын талбай, шөнийн Сөүлийн ретро зах, сартай дээврийн бүжиглэх талбайг 125 кадрын хурдтай зүсэлтээр туулна. Дараа нь 7080-80-аад оны өвлийн баллад «Тэр өвлийн цайны газрын цонх»-д цас орсон цайны газрын цонх, LP ба вакуум лампын булан, улаан нийтийн утасны лангуутай цаст гудамж, нар жарах төмөр замын дэнжийг 67 кадрын кино дүрсээр туулна. Дараа нь 7080 ретро диско #3 «Толин бөмбөлгийн доор»-т 1978 оны Сөүлийн зочид буудлын бөмбөгөр танхим, хром ба шилэн неон хүрэл тайз, Хан голын шөнийн аяллын онгой дэнж, аналог синтезаторын тайзны ар талын танхимыг 129 кадрын хурдтай зүсэлтээр туулна.",
  "ja": "夜明けの感動バラードから7080レトロディスコ・トロット、[WORLD]グローバルポップ・バラード、モンゴルのナイトヒップホップR&B、カフェ・ローファイBGMまで。月明かりミュージック工房の感性ボーカルプロジェクト。そして7080レトロディスコ#1「다시 내 곁으로（そばに戻ってきて）」では、ミラーボールのディスコホール・ネオンのローラースケート場・雨のソウルレトロ路地・ヴィンテージLP音楽サロンを4人組レトロディスコクルーが146カットの高速ビートカットで駆け抜けます。続いて7080レトロディスコ#2「다시 너와 춤을 출래（もう一度君と踊りたい）」では、ミラーボールのディスコステージ・ネオンのローラースケート場・ソウル夜市のレトロな通り・月明かりの屋上ダンスフロアを125カットの高速ビートカットで駆け抜けます。続いて7080〜80年代の冬のバラード「그 겨울 다방 창가（あの冬のダバンの窓辺）」では、雪の降るダバンの窓辺・LPと真空管のブース・赤い公衆電話のある雪の路地・夕焼けの雪の線路テラスを67カットのシネマティックで駆け抜けます。続いて7080レトロディスコ#3「미러볼 아래서（ミラーボールの下で）」では、1978年ソウル・ホテルのボールルーム・クロームとガラスのネオンブラスステージ・漢江夜景クルーズのオープンデッキ・アナログシンセのバックステージラウンジを129カットの高速ビートカットで駆け抜けます。"
 },
 "곡": {
  "en": "Tracks",
  "mn": "Дуу",
  "ja": "曲"
 },
 "대표곡": {
  "en": "Signature tracks",
  "mn": "Онцлох дуунууд",
  "ja": "代表曲"
 },
 "앨범": {
  "en": "Albums",
  "mn": "Цомог",
  "ja": "アルバム"
 },
 "게임": {
  "en": "Game",
  "mn": "Тоглоом",
  "ja": "ゲーム"
 },
 "멤버": {
  "en": "Members",
  "mn": "Гишүүд",
  "ja": "メンバー"
 },
 "에일릿 16곡 듣기": {
  "en": "Listen to Eileen · 16 tracks",
  "mn": "Eileen-ий 16 дууг сонсох",
  "ja": "EILEEN 16曲を聴く"
 },
 "월영 16곡 듣기": {
  "en": "Listen to Wolyeong · 16 tracks",
  "mn": "Wolyeong-ийн 16 дууг сонсох",
  "ja": "WOLYEONG 16曲を聴く"
 },
 "루나틱 4곡 듣기": {
  "en": "Listen to Lunatik · 4 tracks",
  "mn": "Lunatik-ийн 4 дууг сонсох",
  "ja": "LUNATIK 4曲を聴く"
 },
 "야월 5곡 듣기": {
  "en": "Listen to Yawol · 5 tracks",
  "mn": "Yawol-ийн 5 дууг сонсох",
  "ja": "YAWOL 5曲を聴く"
 },
 "풍류 9곡 듣기": {
  "en": "Listen to Pungryu · 9 tracks",
  "mn": "Pungryu-ийн 9 дууг сонсох",
  "ja": "PUNGRYU 9曲を聴く"
 },
 "길터 8곡 연속듣기": {
  "en": "Play Gilteo · 8 tracks in a row",
  "mn": "Gilteo-ийн 8 дууг дараалан сонсох",
  "ja": "GILTEO 8曲を連続再生"
 },
 "발라드 듣기": {
  "en": "Listen to ballads",
  "mn": "Баллад сонсох",
  "ja": "バラードを聴く"
 },
 "🌙 ▶ 월영 16곡 연속듣기": {
  "en": "🌙 ▶ Play Wolyeong · 16 tracks in a row",
  "mn": "🌙 ▶ Wolyeong-ийн 16 дууг дараалан сонсох",
  "ja": "🌙 ▶ WOLYEONG 16曲を連続再生"
 },
 "💜 전용 페이지 보기": {
  "en": "💜 Open dedicated page",
  "mn": "💜 Тусгай хуудас үзэх",
  "ja": "💜 専用ページを見る"
 },
 "⚔️ 월영 연대기 RPG": {
  "en": "⚔️ Wolyeong Chronicles RPG",
  "mn": "⚔️ Wolyeong Chronicles RPG",
  "ja": "⚔️ 月影年代記RPG"
 },
 "16곡 · 정규 1집 13곡 + Official MV 3편": {
  "en": "16 tracks · 13 on the 1st album + 3 Official MVs",
  "mn": "16 дуу · 1-р цомгийн 13 дуу + 3 албан MV",
  "ja": "16曲・1stフルアルバム13曲＋Official MV 3本"
 },
 "1집 10곡 · 정규 2집 4곡 「붉은 달이 뜬다」 · 「백야의 칼춤」 · 「검은 파도를 갈라라」 · 「새벽 고속도로」": {
  "en": "1st album 10 tracks · 2nd album 4 tracks: “Red Moon Rising” · “White Night Blade” · “Part the Black Wave” · “Dawn Highway”",
  "mn": "1-р цомог 10 дуу · 2-р цомог 4 дуу: «Улаан сар мандана» · «Цагаан шөнийн сэлмийн бүжиг» · «Хар давалгааг хуваа» · «Үүрийн хурдны зам»",
  "ja": "1stアルバム10曲・2ndアルバム4曲「赤い月が昇る」・「白夜の剣舞」・「黒い波を切り裂け」・「夜明けの高速道路」"
 },
 "카이 · 시우 · 렌 · 제이 · 노아": {
  "en": "Kai · Siu · Ren · Jay · Noah",
  "mn": "Кай · Сиу · Рэн · Жэй · Ноа",
  "ja": "カイ・シウ・レン・ジェイ・ノア"
 },
 "데뷔 싱글 「MOONLIGHT APEX」 · 2nd 싱글 「기억은 묻히지 않아 (ECLIPSE)」 · 3rd 싱글 「Crimson Crown (붉은 왕관)」 · 4th 싱글 「OBSIDIAN (흑요석)」 + Official MV 4편": {
  "en": "Debut single “MOONLIGHT APEX” · 2nd single “기억은 묻히지 않아 (ECLIPSE)” · 3rd single “Crimson Crown” · 4th single “OBSIDIAN” + 4 Official MVs",
  "mn": "Дебют сингл «MOONLIGHT APEX» · 2-р сингл «기억은 묻히지 않아 (ECLIPSE)» · 3-р сингл «Crimson Crown» · 4-р сингл «OBSIDIAN» + 4 албан MV",
  "ja": "デビューシングル「MOONLIGHT APEX」・2ndシングル「기억은 묻히지 않아（ECLIPSE）」・3rdシングル「Crimson Crown（赤い王冠）」・4thシングル「OBSIDIAN（黒曜石）」＋Official MV 4本"
 },
 "하린 · 연화 · 소하 · 설아 · 유나": {
  "en": "Harim · Yeonhwa · Soha · Seola · Yuna",
  "mn": "Харин · Ёнхва · Соха · Сола · Юна",
  "ja": "ハリン・ヨンファ・ソハ・ソラ・ユナ"
 },
 "데뷔 싱글 「피어나라 도깨비밤」 · 「달빛 아래 강강술래」 · 3번째 싱글 「은하수 아래 연등」 · 4번째 싱글 「은빛 눈물」 · 5번째 싱글 「피어나라 서리꽃」 + Official Anime MV 5편": {
  "en": "Debut single “피어나라 도깨비밤” · “달빛 아래 강강술래” · 3rd single “은하수 아래 연등” · 4th single “은빛 눈물” · 5th single “피어나라 서리꽃” + 5 Official Anime MVs",
  "mn": "Дебют сингл «피어나라 도깨비밤» · «달빛 아래 강강술래» · 3-р сингл «은하수 아래 연등» · 4-р сингл «은빛 눈물» · 5 дахь сингл «피어나라 서리꽃» + 5 албан аниме MV",
  "ja": "デビューシングル「피어나라 도깨비밤」・「月明かりの下のカンカンスルレ」・3rdシングル「天の川の下の提灯」・4thシングル「銀の涙」・5thシングル「피어나라 서리꽃」＋Official Anime MV 5本"
 },
 "소리 · 화랑": {
  "en": "Sori · Hwarang",
  "mn": "Сори · Хваран",
  "ja": "ソリ・ファラン"
 },
 "1st 「달빛 아래 풍류」 · 2nd 「달빛 주문」 · 3rd 「붉은 실」 · 5th 「달빛 주막」 · 6th 「달빛잔 풍류」 · 특별판 「풍류의 밤」 · 7th 「날아라 황금 나비」 · 8th 「여덟 번째 박자」 · 9th 「맥이 뛴다」 (feat. 맥(MAEK)) + Official MV 9편": {
  "en": "1st “Moonlight Pungryu” · 2nd “Moonlight Spell” · 3rd “Red Thread” · 5th “Moonlight Tavern” · 6th “Dalbitjan Pungryu” · Special Edition “Pungryuui Bam” · 7th “Fly, Golden Butterfly” · 8th “Yeodeol Beonjjae Bakja (The Eighth Beat)” · 9th “맥이 뛴다 (Maek-i Ttwinda)” feat. 맥(MAEK) + 9 Official MVs",
  "mn": "1-р «Сарны гэрэл дорх Пүнрү» · 2-р «Сарны шившлэг» · 3-р «Улаан утас» · 5-р «Сарны гэрлийн буудал» · 6-р «Dalbitjan Pungryu» · тусгай хэвлэл «Пүнрёүгийн шөнө» · 7 дахь «Наран алтан эрвээхэй нис» · 8 дахь «Найм дахь цохилт» · 9 дэх «Маг доргилно» (MAEK-тай хамт) + 9 албан MV",
  "ja": "1st「月明かりの下の風流」・2nd「月明かりの呪文」・3rd「赤い糸」・5th「月明かりの宿」・6th「月明かりの盃の風流」・スペシャルエディション「風流の夜」・7th「날아라 황금 나비」・8th「여덟 번째 박자」・9th「맥이 뛴다」＋Official MV 9本"
 },
 "데뷔 싱글 「다 비켜」 · 「문을 열어」 (TRACK 02) · 「Watch Me Take The Light」 (TRACK 03) · 「길터의 노래」 (TRACK 04) · 「새벽까지 달려」 (TRACK 05) · 「우리의 무대」 (TRACK 06) · 「우리의 무대 (불꽃 Ver.)」 (TRACK 07) · 「체포하겠어」 (TRACK 08) + Official MV 8편": {
  "en": "Debut single “Move Over” · “Open the Door” (TRACK 02) · “Watch Me Take The Light” (TRACK 03) · “Gilteo's Song” (TRACK 04) · “Run Till Dawn” (TRACK 05) · “Our Stage” (TRACK 06) · “Our Stage (Fireworks Ver.)” (TRACK 07) · “I'll Arrest You” (TRACK 08) + 8 Official MVs",
  "mn": "Дебют сингл «Зам тавь» · «Хаалгыг онгойлго» (TRACK 02) · «Watch Me Take The Light» (TRACK 03) · «Гилтеогийн дуу» (TRACK 04) · «Үүр хүртэл гүй» (TRACK 05) · «Бидний тайз» (TRACK 06) · «Бидний тайз (галт цэцэг Ver.)» (TRACK 07) · «Би чамайг баривчлах болно» (TRACK 08) + 8 албан MV",
  "ja": "デビューシングル「다 비켜」・「문을 열어」（TRACK 02）・「Watch Me Take The Light」（TRACK 03）・「길터의 노래」（TRACK 04）・「새벽까지 달려」（TRACK 05）・「우리의 무대」（TRACK 06）・「우리의 무대 (불꽃 Ver.)」（TRACK 07）・「체포하겠어」（TRACK 08）＋Official MV 8本"
 },
 "발라드 12곡 + 디스코·트로트 6곡 + [WORLD] 16곡 + 카페·로파이 1곡": {
  "en": "12 ballads + 6 disco · trot + 16 [WORLD] + 1 café · lo-fi",
  "mn": "12 баллад + 6 диско · трот + 16 [WORLD] + 1 кафе · лоу-фай",
  "ja": "バラード12曲＋ディスコ・トロット6曲＋[WORLD]16曲＋カフェ・ローファイ1曲"
 },
 "달빛 뮤직 공작소의 96곡 전곡. 앨범·장르 탭과 실시간 검색으로 골라 듣고, 곡을 누르면 96곡 연속재생 큐로 이어집니다.": {
  "en": "All 96 tracks of Moonlight Music Studio. Pick a genre or album tab, search in real time, and tap a song to start the continuous play queue.",
  "mn": "Сарны гэрэл Хөгжмийн Студиогийн бүх 96 дуу. Цомог, төрлийн табууд болон шууд хайлтаар сонгон сонсож, дууг дарвал 96 дууны тасралтгүй тоглолтын дараалал эхэлнэ.",
  "ja": "月明かりミュージック工房の全96曲。アルバム・ジャンルのタブとリアルタイム検索で選んで聴け、曲を押すと全96曲の連続再生キューにつながります。"
 },
 "곡명 · 장르 검색 (예: 달빛, 야월, 월영, 루나틱, 발라드)": {
  "en": "Search by title or genre (e.g. Moonlight, Yawol, Wolyeong, Lunatik, ballad)",
  "mn": "Дууны нэр · төрлөөр хайх (жишээ: Moonlight, Yawol, Wolyeong, ballad)",
  "ja": "曲名・ジャンルで検索（例：Moonlight、Yawol、Wolyeong、ballad）"
 },
 "곡명 또는 장르 검색": {
  "en": "Search by song title or genre",
  "mn": "Дууны нэр эсвэл төрлөөр хайх",
  "ja": "曲名またはジャンルで検索"
 },
 "검색어 지우기": {
  "en": "Clear search",
  "mn": "Хайлтын үгийг арилгах",
  "ja": "検索語を消去"
 },
 "앨범·장르 필터": {
  "en": "Album · genre filter",
  "mn": "Цомог · төрлийн шүүлтүүр",
  "ja": "アルバム・ジャンルのフィルター"
 },
 "🌙 발라드": {
  "en": "🌙 Ballad",
  "mn": "🌙 Баллад",
  "ja": "🌙 バラード"
 },
 "🎀 에일릿": {
  "en": "🎀 Eileen",
  "mn": "🎀 Eileen",
  "ja": "🎀 EILEEN"
 },
 "🎸 월영": {
  "en": "🎸 Wolyeong",
  "mn": "🎸 Wolyeong",
  "ja": "🎸 WOLYEONG"
 },
 "🌸 야월": {
  "en": "🌸 Yawol",
  "mn": "🌸 Yawol",
  "ja": "🌸 YAWOL"
 },
 "🌑 루나틱": {
  "en": "🌑 Lunatik",
  "mn": "🌑 Lunatik",
  "ja": "🌑 LUNATIK"
 },
 "🪭 풍류": {
  "en": "🪭 Pungryu",
  "mn": "🪭 Pungryu",
  "ja": "🪭 PUNGRYU"
 },
 "💜 길터": {
  "en": "💜 Gilteo",
  "mn": "💜 Gilteo",
  "ja": "💜 GILTEO"
 },
 "🪩 디스코·트로트": {
  "en": "🪩 Disco · Trot",
  "mn": "🪩 Диско · Трот",
  "ja": "🪩 ディスコ・トロット"
 },
 "☕ 카페·로파이": {
  "en": "☕ Café · Lo-Fi",
  "mn": "☕ Кафе · Лоу-фай",
  "ja": "☕ カフェ・ローファイ"
 },
 "🎬 공식 MV·싱글": {
  "en": "🎬 Official MV · Singles",
  "mn": "🎬 Албан MV · Сингл",
  "ja": "🎬 公式MV・シングル"
 },
 "달빛 뮤직 공작소 · 전곡 연속듣기": {
  "en": "Moonlight Music Studio · All Tracks Continuous Play",
  "mn": "Сарны гэрэл Хөгжмийн Студио · Бүх дуу тасралтгүй",
  "ja": "月明かりミュージック工房・全曲連続再生"
 },
 "발라드": {
  "en": "Ballad",
  "mn": "Баллад",
  "ja": "バラード"
 },
 "에일릿": {
  "en": "Eileen",
  "mn": "Eileen",
  "ja": "EILEEN"
 },
 "월영": {
  "en": "Wolyeong",
  "mn": "Wolyeong",
  "ja": "WOLYEONG"
 },
 "월영 2집": {
  "en": "Wolyeong · 2nd Album",
  "mn": "Wolyeong · 2-р цомог",
  "ja": "WOLYEONG・2ndアルバム"
 },
 "야월": {
  "en": "Yawol",
  "mn": "Yawol",
  "ja": "YAWOL"
 },
 "루나틱": {
  "en": "Lunatik",
  "mn": "Lunatik",
  "ja": "LUNATIK"
 },
 "풍류": {
  "en": "Pungryu",
  "mn": "Pungryu",
  "ja": "PUNGRYU"
 },
 "길터": {
  "en": "Gilteo",
  "mn": "Gilteo",
  "ja": "GILTEO"
 },
 "디스코 · 트로트": {
  "en": "Disco · Trot",
  "mn": "Диско · Трот",
  "ja": "ディスコ・トロット"
 },
 "레트로 디스코": {
  "en": "Retro Disco",
  "mn": "Ретро диско",
  "ja": "レトロディスコ"
 },
 "트로트": {
  "en": "Trot",
  "mn": "Трот",
  "ja": "トロット"
 },
 "카페 · 로파이": {
  "en": "Café · Lo-Fi",
  "mn": "Кафе · Лоу-фай",
  "ja": "カフェ・ローファイ"
 },
 "공식 MV · 싱글": {
  "en": "Official MV · Singles",
  "mn": "Албан MV · Сингл",
  "ja": "公式MV・シングル"
 },
 "에일릿 (EILEEN)": {
  "en": "EILEEN",
  "mn": "EILEEN",
  "ja": "EILEEN"
 },
 "월영 (WOLYEONG)": {
  "en": "WOLYEONG",
  "mn": "WOLYEONG",
  "ja": "WOLYEONG"
 },
 "월영 (WOLYEONG) 2집": {
  "en": "WOLYEONG · 2nd Album",
  "mn": "WOLYEONG · 2-р цомог",
  "ja": "WOLYEONG・2ndアルバム"
 },
 "야월 (YAWOL)": {
  "en": "YAWOL",
  "mn": "YAWOL",
  "ja": "YAWOL"
 },
 "루나틱 (LUNATIK)": {
  "en": "LUNATIK",
  "mn": "LUNATIK",
  "ja": "LUNATIK"
 },
 "풍류 (PUNGRYU)": {
  "en": "PUNGRYU",
  "mn": "PUNGRYU",
  "ja": "PUNGRYU"
 },
 "길터 (GILTEO)": {
  "en": "GILTEO",
  "mn": "GILTEO",
  "ja": "GILTEO"
 },
 "음악보다 한 걸음 더 — 달빛 뮤직이 준비한 무료 체류형 콘텐츠. 타로와 사주로 오늘의 마음을 들여다보고, 달빛 미니게임에서 직접 놀아 보세요.": {
  "en": "A step beyond music — free stay-a-while content from Moonlight Music. Look into today's heart with tarot and saju, and play the Moonlight mini games yourself.",
  "mn": "Хөгжмөөс нэг алхам цааш — Сарны гэрлийн бэлтгэсэн үнэгүй агуулга. Тарот болон сажугаар өнөөдрийн сэтгэлээ харж, Сарны гэрэл мини тоглоомуудыг өөрөө тоглоорой.",
  "ja": "音楽のその先へ — 月明かりミュージックが用意した無料コンテンツ。タロットと四柱推命で今日の心をのぞき、月明かりミニゲームで遊んでみてください。"
 },
 "🔮 달빛 라운지": {
  "en": "🔮 Moonlight Lounge",
  "mn": "🔮 Сарны гэрэл лаунж",
  "ja": "🔮 月明かりラウンジ"
 },
 "FREE · 무료": {
  "en": "FREE",
  "mn": "ҮНЭГҮЙ",
  "ja": "無料"
 },
 "무료 달빛 타로": {
  "en": "Free Moonlight Tarot",
  "mn": "Үнэгүй Сарны гэрэл тарот",
  "ja": "無料 月明かりタロット"
 },
 "78장 정·역방향 · 달빛 & 뮤즈 덱 무료 리딩": {
  "en": "78 cards, upright & reversed · free readings with the Moonlight & Muse decks",
  "mn": "78 хөзөр, шулуун ба урвуу · Moonlight & Muse хөзрийн үнэгүй задлалт",
  "ja": "78枚の正位置・逆位置対応・Moonlight & Museデッキの無料リーディング"
 },
 "타로 보러 가기": {
  "en": "Get a tarot reading",
  "mn": "Тарот үзэх",
  "ja": "タロットを見に行く"
 },
 "무료 청월 사주 · 점사": {
  "en": "Free Cheongwol Saju · Fortune",
  "mn": "Үнэгүй Чонвүр сажу · зурхай",
  "ja": "無料 清月四柱・占い"
 },
 "만세력 사주 8글자 · 오늘의 운세 · 2026 병오년 · 궁합": {
  "en": "Four Pillars (8 characters) · today's fortune · 2026 Byeong-o year · compatibility",
  "mn": "Мансэлэг сажу 8 үсэг · өнөөдрийн аз · 2026 Бён-о жил · хосын зохицол",
  "ja": "四柱八字・今日の運勢・2026丙午年・相性診断"
 },
 "사주 보러 가기": {
  "en": "See your saju",
  "mn": "Сажу үзэх",
  "ja": "四柱を見に行く"
 },
 "🎮 달빛 미니게임": {
  "en": "🎮 Moonlight Mini Games",
  "mn": "🎮 Сарны гэрэл мини тоглоом",
  "ja": "🎮 月明かりミニゲーム"
 },
 "FREE · 웹게임": {
  "en": "FREE · Web game",
  "mn": "ҮНЭГҮЙ · Вэб тоглоом",
  "ja": "無料・ウェブゲーム"
 },
 "월영 연대기 RPG": {
  "en": "Wolyeong Chronicles RPG",
  "mn": "Wolyeong Chronicles RPG",
  "ja": "月影年代記RPG"
 },
 "달빛 아래 펼쳐지는 다크 판타지 액션 RPG · 저주받은 숲 → 붉은 달 던전 보스 「적월의 군주」 · 대장간 +10 강화": {
  "en": "A dark fantasy action RPG under the moonlight · Cursed Forest → Red Moon dungeon boss “Lord of the Crimson Moon” · +10 forge upgrades",
  "mn": "Сарны гэрэл дор өрнөх дарк фэнтэзи экшн RPG · Хараалтай ой → Улаан сарны дянгийн босс «Харанхуй сарны эзэн» · Дархны газар +10 сайжруулалт",
  "ja": "月明かりの下で繰り広げるダークファンタジーアクションRPG・呪われた森 → 赤月ダンジョンボス「赤月の君主」・鍛冶屋 +10強化"
 },
 "블루마블청소 터치 아케이드 · 45초 청소 대결 · 스팀 청소기로 미세먼지 드래그 흡입, 콤보 · 황금 스팀 폭풍": {
  "en": "Bluemarble Cleaning touch arcade · 45-second cleaning showdown · drag-to-suck fine dust with a steam cleaner, combos · golden steam storm",
  "mn": "Bluemarble Cleaning хүрэлт аркад · 45 секундын цэвэрлэгээний тулаан · уурын цэвэрлэгчээр тоосыг чирж соруулах, комбо · алтан уурын шуурга",
  "ja": "ブルーマーブル清掃タッチアーケード・45秒の掃除対決・スチームクリーナーで微細ホコリをドラッグ吸引、コンボ・黄金スチームストーム"
 },
 "🧼 먼지 사냥꾼 플레이": {
  "en": "🧼 Play Dust Hunter",
  "mn": "🧼 Тоос анчин тоглох",
  "ja": "🧼 ホコリハンターをプレイ"
 },
 "브랜드송부터 AI 뮤직비디오, 채널 협업까지 — 달빛 뮤직 공작소와 함께 새로운 음악을 만들어 보세요.": {
  "en": "From brand songs to AI music videos and channel collaborations — let's make new music together with Moonlight Music Studio.",
  "mn": "Брэнд дуунаас AI хөгжмийн дүрс бичлэг, сувгийн хамтын ажиллагаа хүртэл — Сарны гэрэл Хөгжмийн Студиотой хамт шинэ хөгжим бүтээцгээе.",
  "ja": "ブランドソングからAIミュージックビデオ、チャンネルコラボまで — 月明かりミュージック工房と新しい音楽を作りましょう。"
 },
 "브랜드송 · 로고송 제작": {
  "en": "Brand song · jingle production",
  "mn": "Брэнд дуу · лого дуу бүтээх",
  "ja": "ブランドソング・ロゴソング制作"
 },
 "기업·브랜드·매장·캠페인에 맞춘 오리지널 브랜드송과 로고송을 AI와 사람의 감각으로 완성합니다.": {
  "en": "Original brand songs and jingles tailored to companies, brands, stores and campaigns, finished with AI and human sensibility.",
  "mn": "Компани, брэнд, дэлгүүр, кампанит ажилд тохирсон оригинал брэнд дуу, лого дууг AI болон хүний мэдрэмжээр бүтээдэг.",
  "ja": "企業・ブランド・店舗・キャンペーンに合わせたオリジナルのブランドソングとロゴソングを、AIと人の感性で仕上げます。"
 },
 "AI 뮤직비디오 제작": {
  "en": "AI music video production",
  "mn": "AI хөгжмийн дүрс бичлэг бүтээх",
  "ja": "AIミュージックビデオ制作"
 },
 "100% 실사 AI 뮤직비디오와 홍보 영상. 기획·연출·편집·음원까지 원스톱으로 제작합니다.": {
  "en": "100% live-action AI music videos and promo films. Planning, direction, editing and music — all in one stop.",
  "mn": "100% бодит AI хөгжмийн дүрс бичлэг болон сурталчилгааны видео. Төлөвлөгөө, найруулга, засвар, хөгжим хүртэл нэг цэгээс.",
  "ja": "100%実写AIミュージックビデオとプロモ映像。企画・演出・編集・音源までワンストップで制作します。"
 },
 "채널 · 음원 협업": {
  "en": "Channel · music collaboration",
  "mn": "Суваг · хөгжмийн хамтын ажиллагаа",
  "ja": "チャンネル・音源コラボ"
 },
 "YouTube · TikTok · Instagram 콘텐츠 협업과 음원 유통·컬래버레이션 제안을 환영합니다.": {
  "en": "We welcome YouTube, TikTok and Instagram content collaborations as well as music distribution and collab proposals.",
  "mn": "YouTube, TikTok, Instagram-ийн агуулгын хамтын ажиллагаа болон хөгжим түгээлт, хамтарсан бүтээлийн саналыг хүлээн авч байна.",
  "ja": "YouTube・TikTok・Instagramのコンテンツコラボや、音源配信・コラボのご提案を歓迎します。"
 },
 "협업·제작 문의는 이 이메일로 보내 주세요. 버튼을 누르면 주소가 복사되거나 메일 앱이 열립니다.": {
  "en": "For collaboration and production inquiries, email us here. The buttons copy the address or open your mail app.",
  "mn": "Хамтын ажиллагаа, бүтээлийн лавлагааг энэ имэйл рүү илгээнэ үү. Товчийг дарвал хаяг хуулагдах эсвэл мэйл апп нээгдэнэ.",
  "ja": "コラボ・制作のお問い合わせはこちらのメールへ。ボタンを押すとアドレスがコピーされるか、メールアプリが開きます。"
 },
 "공식 문의 채널은 위 이메일과 아래 SNS 계정입니다.": {
  "en": "Our official contact channels are the email above and the social accounts below.",
  "mn": "Албан холбоо барих суваг нь дээрх имэйл болон доорх SNS бүртгэлүүд юм.",
  "ja": "公式のお問い合わせ窓口は上記のメールと下記のSNSアカウントです。"
 },
 "달빛 스튜디오": {
  "en": "Moonlight Studio",
  "mn": "Сарны гэрэл Студио",
  "ja": "月明かりスタジオ"
 },
 "먼지 사냥꾼": {
  "en": "Dust Hunter",
  "mn": "Тоос анчин",
  "ja": "ホコリハンター"
 },
 "96곡 · 약 6시간 3분": {
  "en": "96 tracks · about 6 h 3 min",
  "mn": "96 дуу · ойролцоогоор 6 цаг 3 мин",
  "ja": "96曲・約6時間3分"
 },
 "전체 96곡 · 약 6시간 3분": {
  "en": "All 96 tracks · about 6 h 3 min",
  "mn": "Бүгд 96 дуу · ойролцоогоор 6 цаг 3 мин",
  "ja": "全96曲・約6時間3分"
 },
 "달빛 시네마": {
  "en": "Moonlight Cinema",
  "mn": "Сарны гэрэл Кино",
  "ja": "月明かりシネマ"
 },
 "MOONLIGHT PICTURES · 컨텐츠 공작소 전용관": {
  "en": "MOONLIGHT PICTURES · Content Studio exclusive theater",
  "mn": "MOONLIGHT PICTURES · Контент Студийн тусгай танхим",
  "ja": "MOONLIGHT PICTURES・コンテンツ工房専用館"
 },
 "달빛 시네마 맨 위로": {
  "en": "Back to top of Moonlight Cinema",
  "mn": "Сарны гэрэл Киногийн эхэнд",
  "ja": "月明かりシネマの先頭へ"
 },
 "지금 상영 중 — 달빛 시네마 메인 배너": {
  "en": "Now showing — Moonlight Cinema main banner",
  "mn": "Одоо үзэгдэж буй — Сарны гэрэл Киногийн гол баннер",
  "ja": "上映中 — 月明かりシネマ メインバナー"
 },
 "정주행": {
  "en": "Binge",
  "mn": "Цуврал",
  "ja": "一気見"
 },
 "영화관": {
  "en": "Theater",
  "mn": "Кино",
  "ja": "映画館"
 },
 "쇼츠": {
  "en": "Shorts",
  "mn": "Shorts",
  "ja": "ショート"
 },
 "명작 극장": {
  "en": "Masterpieces",
  "mn": "Шилдэг",
  "ja": "名作劇場"
 },
 "메인 상영작 선택": {
  "en": "Choose main feature",
  "mn": "Гол бүтээлийг сонгох",
  "ja": "メイン上映作を選択"
 },
 "《붉은 제등과 검은 달》": {
  "en": "The Crimson Lanterns & the Black Moon",
  "mn": "«Улаан дэнлүү ба хар сар»",
  "ja": "『紅き提灯と黒き月』"
 },
 "NOW SHOWING · 오리지널 AI 영화 시리즈": {
  "en": "NOW SHOWING · Original AI film series",
  "mn": "NOW SHOWING · Оригинал AI кино цуврал",
  "ja": "NOW SHOWING・オリジナルAI映画シリーズ"
 },
 "THE CRIMSON LANTERNS & THE BLACK MOON · 시라기리 퇴마기": {
  "en": "THE CRIMSON LANTERNS & BLACK MOON · Shirakiri the Exorcist",
  "mn": "THE CRIMSON LANTERNS & BLACK MOON · Чөтгөрөн дардаг Ширакири",
  "ja": "THE CRIMSON LANTERNS & BLACK MOON・退魔師シラキリ"
 },
 "🏮 제1부 풀 실사 · 3:31": {
  "en": "🏮 Part 1 · Full live-action · 3:31",
  "mn": "🏮 1-р бүлэг · Бүрэн бодит · 3:31",
  "ja": "🏮 第1部・フル実写・3:31"
 },
 "🎬 제2부 제1·2장 선공개 · 10:00": {
  "en": "🎬 Part 2 Ch.1–2 preview · 10:00",
  "mn": "🎬 2-р бүлгийн 1,2-р бүлэг урьдчилсан · 10:00",
  "ja": "🎬 第2部 第1・2章 先行公開・10:00"
 },
 "🌐 5개국어 CC": {
  "en": "🌐 CC in 5 languages",
  "mn": "🌐 5 хэлээр CC",
  "ja": "🌐 5言語CC"
 },
 "📺 재생목록 2편": {
  "en": "📺 2-video playlist",
  "mn": "📺 2 бичлэгийн жагсаалт",
  "ja": "📺 プレイリスト2本"
 },
 "▶ 바로보기": {
  "en": "▶ Watch now",
  "mn": "▶ Шууд үзэх",
  "ja": "▶ 今すぐ観る"
 },
 "▶ 붉은 제등 정주행 바로보기": {
  "en": "▶ Binge The Crimson Lanterns",
  "mn": "▶ Улаан дэнлүүг цуварч үзэх",
  "ja": "▶ 紅き提灯を一気見"
 },
 "《붉은 제등과 검은 달》 정주행 바로보기": {
  "en": "Binge The Crimson Lanterns & the Black Moon",
  "mn": "«Улаан дэнлүү ба хар сар»-ыг цуварч үзэх",
  "ja": "『紅き提灯と黒き月』を一気見"
 },
 "01 《붉은 제등과 검은 달》 슬라이드 보기": {
  "en": "Show slide 01: The Crimson Lanterns & the Black Moon",
  "mn": "01 «Улаан дэнлүү ба хар сар» слайдыг үзэх",
  "ja": "01『紅き提灯と黒き月』スライドを見る"
 },
 "1부 풀 실사 3:31 · 2부 제1·2장 선공개 10:00": {
  "en": "Part 1 full live-action 3:31 · Part 2 Ch.1–2 preview 10:00",
  "mn": "1-р бүлэг бүрэн бодит 3:31 · 2-р бүлгийн 1,2-р бүлэг урьдчилсан 10:00",
  "ja": "第1部 フル実写 3:31・第2部 第1・2章 先行公開 10:00"
 },
 "《철갑: 평양 04시》": {
  "en": "Ironclad: Pyongyang 04:00",
  "mn": "«Төмөр хуяг: Пхеньян 04:00»",
  "ja": "『鉄甲：平壌04時』"
 },
 "NOW SHOWING · SF 밀리터리 스릴러": {
  "en": "NOW SHOWING · Sci-fi military thriller",
  "mn": "NOW SHOWING · SF цэргийн триллер",
  "ja": "NOW SHOWING・SFミリタリースリラー"
 },
 "IRON PROTOCOL · 1~5부 풀 실사 리메이크": {
  "en": "IRON PROTOCOL · Parts 1–5 full live-action remake",
  "mn": "IRON PROTOCOL · 1–5-р бүлэг бүрэн бодит ремейк",
  "ja": "IRON PROTOCOL・第1〜5部 フル実写リメイク"
 },
 "🤖 1~5부 완결 · 3:30 × 5": {
  "en": "🤖 Parts 1–5 complete · 3:30 × 5",
  "mn": "🤖 1–5-р бүлэг бүрэн · 3:30 × 5",
  "ja": "🤖 第1〜5部 完結・3:30 × 5"
 },
 "🎞 3분 영화판": {
  "en": "🎞 3-min movie cut",
  "mn": "🎞 3 минутын кино хувилбар",
  "ja": "🎞 3分映画版"
 },
 "100% 풀 실사 1080p": {
  "en": "100% full live-action 1080p",
  "mn": "100% бүрэн бодит 1080p",
  "ja": "100%フル実写1080p"
 },
 "📺 정주행 7편": {
  "en": "📺 7-video binge",
  "mn": "📺 7 бичлэгийн цуврал",
  "ja": "📺 一気見7本"
 },
 "▶ 철갑 1~5부 정주행": {
  "en": "▶ Binge Ironclad Parts 1–5",
  "mn": "▶ Төмөр хуяг 1–5-р бүлийг цуварч үзэх",
  "ja": "▶ 鉄甲 第1〜5部を一気見"
 },
 "《철갑: 평양 04시》 1~5부 정주행": {
  "en": "Binge Ironclad: Pyongyang 04:00 Parts 1–5",
  "mn": "«Төмөр хуяг: Пхеньян 04:00» 1–5-р бүлийг цуварч үзэх",
  "ja": "『鉄甲：平壌04時』第1〜5部を一気見"
 },
 "02 《철갑: 평양 04시》 슬라이드 보기": {
  "en": "Show slide 02: Ironclad: Pyongyang 04:00",
  "mn": "02 «Төмөр хуяг: Пхеньян 04:00» слайдыг үзэх",
  "ja": "02『鉄甲：平壌04時』スライドを見る"
 },
 "1~5부 풀 실사 리메이크 · 3분 영화판": {
  "en": "Parts 1–5 full live-action remake · 3-min movie cut",
  "mn": "1–5-р бүлэг бүрэн бодит ремейк · 3 минутын кино хувилбар",
  "ja": "第1〜5部 フル実写リメイク・3分映画版"
 },
 "SERIES PASS · 정주행": {
  "en": "SERIES PASS · Binge",
  "mn": "SERIES PASS · Цуврал",
  "ja": "SERIES PASS・一気見"
 },
 "🎟 한 번에 몰아보는 시리즈 정주행": {
  "en": "🎟 Binge whole series in one sitting",
  "mn": "🎟 Цувралыг нэг дор цуварч үзэх",
  "ja": "🎟 シリーズを一気見"
 },
 "시리즈 01 · 2편": {
  "en": "Series 01 · 2 eps",
  "mn": "Цуврал 01 · 2 анги",
  "ja": "シリーズ01・2本"
 },
 "시리즈 02 · 7편": {
  "en": "Series 02 · 7 eps",
  "mn": "Цуврал 02 · 7 анги",
  "ja": "シリーズ02・7本"
 },
 "시리즈 03 · 5편 완결": {
  "en": "Series 03 · 5 eps complete",
  "mn": "Цуврал 03 · 5 анги бүрэн",
  "ja": "シリーズ03・5本 完結"
 },
 "시리즈 04 · 본편": {
  "en": "Series 04 · Feature",
  "mn": "Цуврал 04 · Бүрэн хэсэг",
  "ja": "シリーズ04・本編"
 },
 "🏮 《붉은 제등과 검은 달》": {
  "en": "🏮 The Crimson Lanterns & the Black Moon",
  "mn": "🏮 «Улаан дэнлүү ба хар сар»",
  "ja": "🏮 『紅き提灯と黒き月』"
 },
 "🤖 《철갑: 평양 04시》": {
  "en": "🤖 Ironclad: Pyongyang 04:00",
  "mn": "🤖 «Төмөр хуяг: Пхеньян 04:00»",
  "ja": "🤖 『鉄甲：平壌04時』"
 },
 "📡 《38선 위의 신호》": {
  "en": "📡 Signal on the 38th Parallel",
  "mn": "📡 «38-р өргөн чөлөөний дохио»",
  "ja": "📡 『38度線の上の信号』"
 },
 "🦸 《서울 히어로즈: 청소왕의 역습》": {
  "en": "🦸 Seoul Heroes: The Cleaning King Strikes Back",
  "mn": "🦸 «Сөүлийн баатрууд: Цэвэрлэгчийн хаан»",
  "ja": "🦸 『ソウル・ヒーローズ：掃除王の逆襲』"
 },
 "제1부 풀 실사 리메이크 3:31 · 제2부 제1·2장 선공개 10:00 · 5개국어 CC": {
  "en": "Part 1 full live-action remake 3:31 · Part 2 Ch.1–2 preview 10:00 · CC in 5 languages",
  "mn": "1-р бүлэг бүрэн бодит ремейк 3:31 · 2-р бүлгийн 1,2-р бүлэг урьдчилсан 10:00 · 5 хэлээр CC",
  "ja": "第1部 フル実写リメイク 3:31・第2部 第1・2章 先行公開 10:00・5言語CC"
 },
 "제1~5부 풀 실사 리메이크 (3:30 × 5) · 3분 영화판 · 제4부 오프닝 예고편": {
  "en": "Parts 1–5 full live-action remake (3:30 × 5) · 3-min movie cut · Part 4 opening teaser",
  "mn": "1–5-р бүлэг бүрэн бодит ремейк (3:30 × 5) · 3 минутын кино хувилбар · 4-р бүлгийн эхлэлийн трейлер",
  "ja": "第1〜5部 フル実写リメイク（3:30 × 5）・3分映画版・第4部オープニング予告編"
 },
 "제1~5부 완결 · 2087 드론 군단 SF 밀리터리 스릴러 · 풀 실사 영화판": {
  "en": "Parts 1–5 complete · 2087 drone-army sci-fi military thriller · full live-action feature",
  "mn": "1–5-р бүлэг бүрэн · 2087 дрон цэргийн SF цэргийн триллер · бүрэн бодит кино",
  "ja": "第1〜5部 完結・2087ドローン軍団 SFミリタリースリラー・フル実写映画版"
 },
 "100% 풀 실사 히어로 영화 샘플 · 8분 20초 · 80샷 · HEVC 1080p": {
  "en": "100% live-action hero film sample · 8:20 · 80 shots · HEVC 1080p",
  "mn": "100% бүрэн бодит баатар киноны жишээ · 8 минут 20 секунд · 80 кадр · HEVC 1080p",
  "ja": "100%フル実写ヒーロー映画サンプル・8分20秒・80ショット・HEVC 1080p"
 },
 "▶ 38선 1~5부 정주행": {
  "en": "▶ Binge Signal 38 Parts 1–5",
  "mn": "▶ 38-р өргөн чөлөө 1–5-р бүлийг цуварч үзэх",
  "ja": "▶ 38度線 第1〜5部を一気見"
 },
 "《38선 위의 신호》 1~5부 정주행": {
  "en": "Binge Signal on the 38th Parallel Parts 1–5",
  "mn": "«38-р өргөн чөлөөний дохио» 1–5-р бүлийг цуварч үзэх",
  "ja": "『38度線の上の信号』第1〜5部を一気見"
 },
 "▶ 서울 히어로즈 바로보기": {
  "en": "▶ Watch Seoul Heroes",
  "mn": "▶ Сөүлийн баатруудыг үзэх",
  "ja": "▶ ソウル・ヒーローズを観る"
 },
 "《서울 히어로즈: 청소왕의 역습》 바로보기": {
  "en": "Watch Seoul Heroes: The Cleaning King Strikes Back",
  "mn": "«Сөүлийн баатрууд: Цэвэрлэгчийн хаан»-ыг үзэх",
  "ja": "『ソウル・ヒーローズ：掃除王の逆襲』を観る"
 },
 "NOW SCREENING · 에피소드": {
  "en": "NOW SCREENING · Episodes",
  "mn": "NOW SCREENING · Ангиуд",
  "ja": "NOW SCREENING・エピソード"
 },
 "🎬 상영 중 — 에피소드 & 시리즈": {
  "en": "🎬 Now Screening — Episodes & Series",
  "mn": "🎬 Одоо үзэгдэж буй — Анги & Цуврал",
  "ja": "🎬 上映中 — エピソード＆シリーズ"
 },
 "시리즈 필터": {
  "en": "Series filter",
  "mn": "Цувралын шүүлтүүр",
  "ja": "シリーズフィルター"
 },
 "🏮 붉은 제등": {
  "en": "🏮 Crimson Lanterns",
  "mn": "🏮 Улаан дэнлүү",
  "ja": "🏮 紅き提灯"
 },
 "🤖 철갑": {
  "en": "🤖 Ironclad",
  "mn": "🤖 Төмөр хуяг",
  "ja": "🤖 鉄甲"
 },
 "📡 38선": {
  "en": "📡 38th Parallel",
  "mn": "📡 38-р өргөн чөлөө",
  "ja": "📡 38度線"
 },
 "🦸 서울 히어로즈": {
  "en": "🦸 Seoul Heroes",
  "mn": "🦸 Сөүлийн баатрууд",
  "ja": "🦸 ソウル・ヒーローズ"
 },
 "📱 쇼츠": {
  "en": "📱 Shorts",
  "mn": "📱 Shorts",
  "ja": "📱 ショート"
 },
 "🏮 붉은 제등과 검은 달": {
  "en": "🏮 The Crimson Lanterns & the Black Moon",
  "mn": "🏮 «Улаан дэнлүү ба хар сар»",
  "ja": "🏮 『紅き提灯と黒き月』"
 },
 "🤖 철갑: 평양 04시": {
  "en": "🤖 Ironclad: Pyongyang 04:00",
  "mn": "🤖 «Төмөр хуяг: Пхеньян 04:00»",
  "ja": "🤖 『鉄甲：平壌04時』"
 },
 "📡 38선 위의 신호": {
  "en": "📡 Signal on the 38th Parallel",
  "mn": "📡 «38-р өргөн чөлөөний дохио»",
  "ja": "📡 『38度線の上の信号』"
 },
 "🦸 서울 히어로즈: 청소왕의 역습": {
  "en": "🦸 Seoul Heroes: The Cleaning King Strikes Back",
  "mn": "🦸 «Сөүлийн баатрууд: Цэвэрлэгчийн хаан»",
  "ja": "🦸 『ソウル・ヒーローズ：掃除王の逆襲』"
 },
 "🤣 조선 우주군: 1592 광선칼": {
  "en": "🤣 Joseon Space Force: 1592 Lightsaber",
  "mn": "🤣 «Чосон сансрын цэрэг: 1592 гэрлийн сэлэм»",
  "ja": "🤣 『朝鮮宇宙軍：1592光線刀』"
 },
 "🏮 붉은 제등 60초 예고편": {
  "en": "🏮 Crimson Lanterns 60s Trailer",
  "mn": "🏮 Улаан дэнлүү 60 секундын трейлер",
  "ja": "🏮 紅き提灯 60秒予告編"
 },
 "🌙 백야의 밀약 — 100일의 그림자": {
  "en": "🌙 White Night Pact — Shadow of 100 Days",
  "mn": "🌙 «Цагаан шөнийн нууц гэрээ — 100 өдрийн сүүдэр»",
  "ja": "🌙 『白夜の密約 — 100日の影』"
 },
 "🛰 시그널 2099 — 기억을 훔치는 자": {
  "en": "🛰 Signal 2099 — The Memory Thief",
  "mn": "🛰 «Сигнал 2099 — Дурсамж хулгайлагч»",
  "ja": "🛰 『シグナル2099 — 記憶を盗む者』"
 },
 "🎞 명작 극장": {
  "en": "🎞 Masterpiece Theatre",
  "mn": "🎞 Шилдэг бүтээлийн театр",
  "ja": "🎞 名作劇場"
 },
 "📱 쇼츠 상영관": {
  "en": "📱 Shorts Theater",
  "mn": "📱 Shorts танхим",
  "ja": "📱 ショート上映館"
 },
 "9:16 세로 · 드라마 & 코믹 반전": {
  "en": "9:16 vertical · drama & comic twists",
  "mn": "9:16 босоо · драма & инээдмийн эргэлт",
  "ja": "9:16縦型・ドラマ＆コメディ逆転"
 },
 "MASTERPIECE THEATRE · 명작 극장": {
  "en": "MASTERPIECE THEATRE · Masterpieces",
  "mn": "MASTERPIECE THEATRE · Шилдэг бүтээл",
  "ja": "MASTERPIECE THEATRE・名作劇場"
 },
 "🎞 명작 극장 — 30분 완결·단편 대작": {
  "en": "🎞 Masterpiece Theatre — 30-min features & short gems",
  "mn": "🎞 Шилдэг бүтээлийн театр — 30 минутын бүрэн бүтээл & богино хэмжээний шилдэг",
  "ja": "🎞 名作劇場 — 30分完結・短編大作"
 },
 "30분 완결로 공개한 장편과 10분·3분 단편을 모은 상영관입니다. 《둔검의 맹세》, 《동해 03시》, 《조선에 나타난 몽골리안》, 《먼지는 거짓말을 안 한다》 EP.1.": {
  "en": "A theater gathering the 30-minute complete features and 10-min and 3-min shorts: The Oath of the Blunt Blade, Donghae 03:00, The Mongolian Who Came to Joseon, and Dust Never Lies EP.1.",
  "mn": "30 минутын бүрэн бүтээл, 10 минут, 3 минутын богино хэмжээний бүтээлүүдийг цуглуулсан танхим: «Мохсон сэлэмний тангараг», «Дорнод тэнгисийн 03:00», «Чосонд ирсэн монгол», «Тоос худал хэлдэггүй» EP.1.",
  "ja": "30分完結で公開した長編と10分・3分の短編を集めた上映館です。『鈍剣の誓い』、『東海03時』、『朝鮮に現れたモンゴリアン』、『ホコリは嘘をつかない』EP.1。"
 },
 "🍿 달빛 시네마 — 컨텐츠 공작소 영화·드라마·애니 전용관": {
  "en": "🍿 Moonlight Cinema — Content Studio's dedicated film · drama · anime theater",
  "mn": "🍿 Сарны гэрэл Кино — Контент Студийн кино · драма · аниме тусгай танхим",
  "ja": "🍿 月明かりシネマ — コンテンツ工房 映画・ドラマ・アニメ専用館"
 },
 "📺 컨텐츠 공작소 채널": {
  "en": "📺 Content Studio channel",
  "mn": "📺 Контент Студи суваг",
  "ja": "📺 コンテンツ工房チャンネル"
 },
 "새 영화·드라마·쇼츠가 가장 먼저 공개되는 유튜브 채널입니다. 구독하고 새 개봉 소식을 가장 먼저 받아보세요.": {
  "en": "The YouTube channel where new films, dramas and shorts premiere first. Subscribe to hear about new releases before anyone else.",
  "mn": "Шинэ кино, драма, shorts хамгийн түрүүнд нээгддэг YouTube суваг. Бүртгүүлж шинэ нээлтийн мэдээг хамгийн түрүүнд аваарай.",
  "ja": "新しい映画・ドラマ・ショートが真っ先に公開されるYouTubeチャンネルです。登録して新作の公開情報をいち早く受け取りましょう。"
 },
 "▶ YouTube 컨텐츠 공작소 ↗": {
  "en": "▶ YouTube · Content Studio ↗",
  "mn": "▶ YouTube · Контент Студи ↗",
  "ja": "▶ YouTube コンテンツ工房 ↗"
 },
 "← 달빛 뮤직 홈으로 (index.html)": {
  "en": "← Back to Moonlight Music home (index.html)",
  "mn": "← Сарны гэрэл хөгжмийн эхлэл (index.html)",
  "ja": "← 月明かりミュージック ホームへ（index.html）"
 },
 "달빛 시네마 (DALBIT CINEMA)": {
  "en": "Moonlight Cinema (DALBIT CINEMA)",
  "mn": "Сарны гэрэл Кино (DALBIT CINEMA)",
  "ja": "月明かりシネマ（DALBIT CINEMA）"
 },
 "달빛 뮤직 공작소 · 컨텐츠 공작소 영화·드라마·애니 전용관": {
  "en": "Moonlight Music Studio · Content Studio's film · drama · anime theater",
  "mn": "Сарны гэрэл Хөгжмийн Студио · Контент Студийн кино · драма · аниме танхим",
  "ja": "月明かりミュージック工房・コンテンツ工房 映画・ドラマ・アニメ専用館"
 },
 "바로가기": {
  "en": "Quick links",
  "mn": "Шуурхай холбоос",
  "ja": "クイックリンク"
 },
 "🌙 월영 (WOLYEONG) 전용관": {
  "en": "🌙 WOLYEONG dedicated theater",
  "mn": "🌙 WOLYEONG тусгай танхим",
  "ja": "🌙 WOLYEONG 専用館"
 },
 "💜 길터 (GILTEO) 전용관": {
  "en": "💜 GILTEO dedicated theater",
  "mn": "💜 GILTEO тусгай танхим",
  "ja": "💜 GILTEO 専用館"
 },
 "▶ 컨텐츠 공작소 YouTube": {
  "en": "▶ Content Studio YouTube",
  "mn": "▶ Контент Студи YouTube",
  "ja": "▶ コンテンツ工房 YouTube"
 },
 "🏮 붉은 제등과 검은 달 재생목록": {
  "en": "🏮 The Crimson Lanterns & the Black Moon playlist",
  "mn": "🏮 «Улаан дэнлүү ба хар сар» жагсаалт",
  "ja": "🏮 『紅き提灯と黒き月』プレイリスト"
 },
 "🤖 철갑: 평양 04시 재생목록": {
  "en": "🤖 Ironclad: Pyongyang 04:00 playlist",
  "mn": "🤖 «Төмөр хуяг: Пхеньян 04:00» жагсаалт",
  "ja": "🤖 『鉄甲：平壌04時』プレイリスト"
 },
 "📡 38선 위의 신호 재생목록": {
  "en": "📡 Signal on the 38th Parallel playlist",
  "mn": "📡 «38-р өргөн чөлөөний дохио» жагсаалт",
  "ja": "📡 『38度線の上の信号』プレイリスト"
 },
 "🦸 서울 히어로즈 재생목록": {
  "en": "🦸 Seoul Heroes playlist",
  "mn": "🦸 «Сөүлийн баатрууд» жагсаалт",
  "ja": "🦸 ソウル・ヒーローズ プレイリスト"
 },
 "🎨 30분 컬렉션 재생목록": {
  "en": "🎨 30-min Collection playlist",
  "mn": "🎨 30 минутын цуглуулга жагсаалт",
  "ja": "🎨 30分コレクション プレイリスト"
 },
 "본 페이지의 영화·드라마·애니·쇼츠는 컨텐츠 공작소 오리지널 AI 제작 콘텐츠입니다.": {
  "en": "All films, dramas, anime and shorts on this page are original AI-produced content by Content Studio.",
  "mn": "Энэ хуудасны кино, драма, аниме, shorts бүгд Контент Студийн оригинал AI агуулга юм.",
  "ja": "このページの映画・ドラマ・アニメ・ショートはコンテンツ工房のオリジナルAI制作コンテンツです。"
 },
 "© 2026 달빛 뮤직 공작소 · Moonlight Music Studio · 달빛 시네마 (Dalbit Cinema) ·": {
  "en": "© 2026 Moonlight Music Studio · Moonlight Cinema (Dalbit Cinema) ·",
  "mn": "© 2026 Сарны гэрэл Хөгжмийн Студио · Сарны гэрэл Кино (Dalbit Cinema) ·",
  "ja": "© 2026 月明かりミュージック工房・月明かりシネマ（Dalbit Cinema）・"
 },
 "달빛 뮤직 홈": {
  "en": "Moonlight Music home",
  "mn": "Сарны гэрэл хөгжмийн эхлэл",
  "ja": "月明かりミュージック ホーム"
 },
 "⏮ 이전 회차": {
  "en": "⏮ Previous episode",
  "mn": "⏮ Өмнөх анги",
  "ja": "⏮ 前の話"
 },
 "다음 회차 ▶": {
  "en": "Next episode ▶",
  "mn": "Дараагийн анги ▶",
  "ja": "次の話 ▶"
 },
 "시리즈 회차": {
  "en": "Series episodes",
  "mn": "Цувралын ангиуд",
  "ja": "シリーズのエピソード"
 },
 "붉은 제등과 검은 달": {
  "en": "The Crimson Lanterns & the Black Moon",
  "mn": "«Улаан дэнлүү ба хар сар»",
  "ja": "『紅き提灯と黒き月』"
 },
 "철갑: 평양 04시": {
  "en": "Ironclad: Pyongyang 04:00",
  "mn": "«Төмөр хуяг: Пхеньян 04:00»",
  "ja": "『鉄甲：平壌04時』"
 },
 "38선 위의 신호": {
  "en": "Signal on the 38th Parallel",
  "mn": "«38-р өргөн чөлөөний дохио»",
  "ja": "『38度線の上の信号』"
 },
 "서울 히어로즈": {
  "en": "Seoul Heroes",
  "mn": "«Сөүлийн баатрууд»",
  "ja": "ソウル・ヒーローズ"
 },
 "쇼츠 {n}편 · 9:16 세로": {
  "en": "Shorts {n} · 9:16 vertical",
  "mn": "Shorts {n} · 9:16 босоо",
  "ja": "ショート{n}本・9:16縦型"
 },
 "전체 {n}편 · 시리즈 {a}편 + 쇼츠 {b}편": {
  "en": "All {n} · Series {a} + Shorts {b}",
  "mn": "Бүгд {n} · Цуврал {a} + Shorts {b}",
  "ja": "全{n}本・シリーズ{a}本＋ショート{b}本"
 },
 "{cat} {n}편": {
  "en": "{cat} · {n}",
  "mn": "{cat} · {n}",
  "ja": "{cat}・{n}本"
 },
 "전체 28편 · 시리즈 15편 + 쇼츠 13편": {
  "en": "All 28 · Series 15 + Shorts 13",
  "mn": "Бүгд 28 · Цуврал 15 + Shorts 13",
  "ja": "全28本・シリーズ15本＋ショート13本"
 },
 "16곡 연속듣기": {
  "en": "Play 16 tracks",
  "mn": "16 дуу дараалан",
  "ja": "16曲連続再生"
 },
 "▶ 16곡 무한 반복 연속듣기": {
  "en": "▶ Endless loop of all 16 tracks",
  "mn": "▶ 16 дууг тасралтгүй давтан сонсох",
  "ja": "▶ 16曲を無限リピート連続再生"
 },
 "▶ YouTube 공식 재생목록 ↗": {
  "en": "▶ Official YouTube playlist ↗",
  "mn": "▶ YouTube албан жагсаалт ↗",
  "ja": "▶ YouTube公式プレイリスト ↗"
 },
 "16곡 Tracklist ↓": {
  "en": "16-track Tracklist ↓",
  "mn": "16 дууны жагсаалт ↓",
  "ja": "16曲トラックリスト ↓"
 },
 "🎬 Official MV 극장 — 대표 MV 6편": {
  "en": "🎬 Official MV Theater — 6 featured MVs",
  "mn": "🎬 Албан MV театр — онцлох 6 MV",
  "ja": "🎬 Official MV劇場 — 代表MV 6本"
 },
 "🎸 16곡 연속듣기 — 1집 & 정규 2집": {
  "en": "🎸 16 tracks in a row — 1st & 2nd Album",
  "mn": "🎸 16 дуу дараалан — 1, 2-р цомог",
  "ja": "🎸 16曲連続再生 — 1st＆2ndアルバム"
 },
 "🌕 콘셉트 & 세계관 — 붉은 달과 백야의 검": {
  "en": "🌕 Concept & World — The Red Moon and the White Night Blade",
  "mn": "🌕 Концепц & ертөнц — Улаан сар ба цагаан шөнийн сэлэм",
  "ja": "🌕 コンセプト＆世界観 — 赤い月と白夜の剣"
 },
 "폭풍의 붉은 달과 눈 내리는 백야. 월영 (WOLYEONG)의 두 아트워크가 보여 주는 조선 퓨전 헤비록의 세계입니다.": {
  "en": "The storm's red moon and a snowing white night. The world of Joseon fusion heavy rock shown by WOLYEONG's two artworks.",
  "mn": "Шуурганы улаан сар ба цас бударч буй цагаан шөнө. WOLYEONG-ийн хоёр бүтээлээр харуулах Чосон фьюжн хэви рокийн ертөнц.",
  "ja": "嵐の赤い月と雪の降る白夜。WOLYEONGの2つのアートワークが示す朝鮮フュージョンヘビーロックの世界です。"
 },
 "📡 SNS · 레이블 연결": {
  "en": "📡 SNS · Label links",
  "mn": "📡 SNS · Лэйблийн холбоос",
  "ja": "📡 SNS・レーベルリンク"
 },
 "월영 (WOLYEONG)의 소식은 달빛 뮤직 공작소의 공식 채널에서 가장 먼저 만날 수 있습니다.": {
  "en": "WOLYEONG's news arrives first on the official channels of Moonlight Music Studio.",
  "mn": "WOLYEONG-ийн мэдээ Сарны гэрэл Хөгжмийн Студиогийн албан сувгуудад хамгийн түрүүнд гарна.",
  "ja": "WOLYEONGのニュースは月明かりミュージック工房の公式チャンネルでいち早く届きます。"
 },
 "▶ YouTube 재생목록 ↗": {
  "en": "▶ YouTube playlist ↗",
  "mn": "▶ YouTube жагсаалт ↗",
  "ja": "▶ YouTubeプレイリスト ↗"
 },
 "▶ 공식 재생목록 바로듣기 ↗": {
  "en": "▶ Play official playlist ↗",
  "mn": "▶ Албан жагсаалтыг шууд тоглуулах ↗",
  "ja": "▶ 公式プレイリストをすぐ再生 ↗"
 },
 "🌕 정규 2집 4곡": {
  "en": "🌕 2nd Album · 4 tracks",
  "mn": "🌕 2-р цомгийн 4 дуу",
  "ja": "🌕 2ndアルバム4曲"
 },
 "🌕 정규 2집 4곡 ↗": {
  "en": "🌕 2nd Album · 4 tracks ↗",
  "mn": "🌕 2-р цомгийн 4 дуу ↗",
  "ja": "🌕 2ndアルバム4曲 ↗"
 },
 "🎸 월영 (WOLYEONG) · 1집 & 정규 2집 16곡 — 공식 재생목록": {
  "en": "🎸 WOLYEONG · 1st & 2nd Album 16 tracks — Official Playlist",
  "mn": "🎸 WOLYEONG · 1, 2-р цомгийн 16 дуу — Албан жагсаалт",
  "ja": "🎸 WOLYEONG・1st＆2ndアルバム16曲 — 公式プレイリスト"
 },
 "월영 연대기 RPG — 월영의 세계관을 직접 플레이": {
  "en": "Wolyeong Chronicles RPG — play inside WOLYEONG's world",
  "mn": "Wolyeong Chronicles RPG — WOLYEONG-ийн ертөнцийг өөрөө тогло",
  "ja": "月影年代記RPG — WOLYEONGの世界観を自分でプレイ"
 },
 "▶ 16곡 공식 재생목록": {
  "en": "▶ Official 16-track playlist",
  "mn": "▶ 16 дууны албан жагсаалт",
  "ja": "▶ 16曲公式プレイリスト"
 },
 "▶ 월영 공식 재생목록 (16곡)": {
  "en": "▶ WOLYEONG official playlist (16 tracks)",
  "mn": "▶ WOLYEONG албан жагсаалт (16 дуу)",
  "ja": "▶ WOLYEONG公式プレイリスト（16曲）"
 },
 "▶ YouTube 재생목록 열기 ↗": {
  "en": "📺 Open YouTube playlist ↗",
  "mn": "📺 YouTube жагсаалт нээх ↗",
  "ja": "📺 YouTubeプレイリストを開く ↗"
 },
 "⚔️ 월영 연대기 RPG 플레이 →": {
  "en": "Play Wolyeong Chronicles RPG →",
  "mn": "Wolyeong Chronicles RPG тоглох →",
  "ja": "月影年代記RPGをプレイ →"
 },
 "🔁 7곡 무한 반복 연속듣기": {
  "en": "🔁 Endless loop of all 7 tracks",
  "mn": "🔁 7 дууг тасралтгүй давтан сонсох",
  "ja": "🔁 7曲を無限リピート連続再生"
 },
 "💜 YouTube 재생목록 ↗": {
  "en": "💜 YouTube playlist ↗",
  "mn": "💜 YouTube жагсаалт ↗",
  "ja": "💜 YouTubeプレイリスト ↗"
 },
 "Tracklist 보기 ↓": {
  "en": "See Tracklist ↓",
  "mn": "Дууны жагсаалт үзэх ↓",
  "ja": "Tracklistを見る ↓"
 },
 "🎬 Official MV 극장": {
  "en": "🎬 Official MV Theater",
  "mn": "🎬 Албан MV театр",
  "ja": "🎬 Official MV劇場"
 },
 "💜 Tracklist — DEBUT SINGLE 01": {
  "en": "💜 Tracklist — DEBUT SINGLE 01",
  "mn": "💜 Tracklist — DEBUT SINGLE 01",
  "ja": "💜 Tracklist — DEBUT SINGLE 01"
 },
 "✨ 콘셉트 & 세계관 — 두 개의 빛": {
  "en": "✨ Concept & World — Two Lights",
  "mn": "✨ Концепц & ертөнц — Хоёр гэрэл",
  "ja": "✨ コンセプト＆世界観 — ふたつの光"
 },
 "다크 퍼플의 보랏빛 네온 링과 눈부신 골든 라이트. 길터 (GILTEO)의 두 아트워크가 보여 주는 4인조 걸크러시의 세계입니다.": {
  "en": "A dark purple violet neon ring and dazzling golden light. The world of four-member girl crush shown by GILTEO's two artworks.",
  "mn": "Хар ягаан өнгийн ягаан неон цагираг ба гялтганасан алтан гэрэл. GILTEO-ийн хоёр бүтээлээр харуулах 4 гишүүнтэй girl crush ертөнц.",
  "ja": "ダークパープルの紫のネオンリングと眩しいゴールデンライト。GILTEOの2つのアートワークが示す4人組ガールクラッシュの世界です。"
 },
 "길터 (GILTEO)의 소식은 달빛 뮤직 공작소의 공식 채널에서 가장 먼저 만날 수 있습니다.": {
  "en": "GILTEO's news arrives first on the official channels of Moonlight Music Studio.",
  "mn": "GILTEO-ийн мэдээ Сарны гэрэл Хөгжмийн Студиогийн албан сувгуудад хамгийн түрүүнд гарна.",
  "ja": "GILTEOのニュースは月明かりミュージック工房の公式チャンネルでいち早く届きます。"
 },
 "▶ 전용 재생목록 바로듣기 ↗": {
  "en": "▶ Play dedicated playlist ↗",
  "mn": "▶ Тусгай жагсаалтыг шууд тоглуулах ↗",
  "ja": "▶ 専用プレイリストをすぐ再生 ↗"
 },
 "에일릿 (EILEEN) 정규 1집": {
  "en": "EILEEN · 1st Studio Album",
  "mn": "EILEEN · 1-р студийн цомог",
  "ja": "EILEEN・1stフルアルバム"
 },
 "월영 (WOLYEONG) 정규 1집": {
  "en": "WOLYEONG · 1st Studio Album",
  "mn": "WOLYEONG · 1-р студийн цомог",
  "ja": "WOLYEONG・1stフルアルバム"
 },
 "에일릿 (EILEEN) 정규 1집 · Official Music Video": {
  "en": "EILEEN · 1st Studio Album · Official Music Video",
  "mn": "EILEEN · 1-р студийн цомог · Official Music Video",
  "ja": "EILEEN・1stフルアルバム・Official Music Video"
 },
 "루나틱 (LUNATIK) · 2ND SINGLE 02": {
  "en": "LUNATIK · 2ND SINGLE 02",
  "mn": "LUNATIK · 2ND SINGLE 02",
  "ja": "LUNATIK・2ND SINGLE 02"
 },
 "루나틱 (LUNATIK) · 3RD SINGLE 03": {
  "en": "LUNATIK · 3RD SINGLE 03",
  "mn": "LUNATIK · 3RD SINGLE 03",
  "ja": "LUNATIK・3RD SINGLE 03"
 },
 "루나틱 (LUNATIK) · 4TH SINGLE 04": {
  "en": "LUNATIK · 4TH SINGLE 04",
  "mn": "LUNATIK · 4TH SINGLE 04",
  "ja": "LUNATIK・4TH SINGLE 04"
 },
 "월영 (WOLYEONG) 1집 · Official Music Video": {
  "en": "WOLYEONG · 1st Album · Official Music Video",
  "mn": "WOLYEONG · 1-р цомог · Official Music Video",
  "ja": "WOLYEONG・1stアルバム・Official Music Video"
 },
 "월영 (WOLYEONG) 정규 2집": {
  "en": "WOLYEONG · 2nd Studio Album",
  "mn": "WOLYEONG · 2-р студийн цомог",
  "ja": "WOLYEONG・2ndフルアルバム"
 },
 "풍류 (PUNGRYU) · DEBUT SINGLE 01": {
  "en": "PUNGRYU · DEBUT SINGLE 01",
  "mn": "PUNGRYU · DEBUT SINGLE 01",
  "ja": "PUNGRYU・DEBUT SINGLE 01"
 },
 "풍류 (PUNGRYU) · 2ND SINGLE 02": {
  "en": "PUNGRYU · 2ND SINGLE 02",
  "mn": "PUNGRYU · 2ND SINGLE 02",
  "ja": "PUNGRYU・2ND SINGLE 02"
 },
 "풍류 (PUNGRYU) · 3RD SINGLE 03": {
  "en": "PUNGRYU · 3RD SINGLE 03",
  "mn": "PUNGRYU · 3RD SINGLE 03",
  "ja": "PUNGRYU・3RD SINGLE 03"
 },
 "풍류 (PUNGRYU) · 5TH SINGLE 05": {
  "en": "PUNGRYU · 5TH SINGLE 05",
  "mn": "PUNGRYU · 5TH SINGLE 05",
  "ja": "PUNGRYU・5TH SINGLE 05"
 },
 "풍류 (PUNGRYU) · 6TH SINGLE 06": {
  "en": "PUNGRYU · 6TH SINGLE 06",
  "mn": "PUNGRYU · 6TH SINGLE 06",
  "ja": "PUNGRYU・6TH SINGLE 06"
 },
 "루나틱 (LUNATIK) · DEBUT SINGLE 01": {
  "en": "LUNATIK · DEBUT SINGLE 01",
  "mn": "LUNATIK · DEBUT SINGLE 01",
  "ja": "LUNATIK・DEBUT SINGLE 01"
 },
 "야월 (YAWOL) · DEBUT SINGLE 01": {
  "en": "YAWOL · DEBUT SINGLE 01",
  "mn": "YAWOL · DEBUT SINGLE 01",
  "ja": "YAWOL・DEBUT SINGLE 01"
 },
 "야월 (YAWOL) · SINGLE 03": {
  "en": "YAWOL · SINGLE 03",
  "mn": "YAWOL · SINGLE 03",
  "ja": "YAWOL・SINGLE 03"
 },
 "야월 (YAWOL) · SINGLE 04": {
  "en": "YAWOL · SINGLE 04",
  "mn": "YAWOL · SINGLE 04",
  "ja": "YAWOL・SINGLE 04"
 },
 "길터 (GILTEO) · DEBUT SINGLE 01": {
  "en": "GILTEO · DEBUT SINGLE 01",
  "mn": "GILTEO · DEBUT SINGLE 01",
  "ja": "GILTEO・DEBUT SINGLE 01"
 },
 "길터 (GILTEO) · TRACK 04": {
  "en": "GILTEO · TRACK 04",
  "mn": "GILTEO · TRACK 04",
  "ja": "GILTEO・TRACK 04"
 },
 "길터 (GILTEO) · TRACK 05": {
  "en": "GILTEO · TRACK 05",
  "mn": "GILTEO · TRACK 05",
  "ja": "GILTEO・TRACK 05"
 },
 "길터 (GILTEO) · TRACK 06": {
  "en": "GILTEO · TRACK 06",
  "mn": "GILTEO · TRACK 06",
  "ja": "GILTEO・TRACK 06"
 },
 "약 빨고 만든 발라드 1탄": {
  "en": "Ballad Vol.1 — Made on a Whim",
  "mn": "Баллад 1-р цомог — Сэтгэлээр бүтээсэн",
  "ja": "バラード第1弾 — 勢いで作ったバラード"
 },
 "약 빨고 만든 발라드 1탄 · Official Music Video": {
  "en": "Ballad Vol.1 — Made on a Whim · Official Music Video",
  "mn": "Баллад 1-р цомог — Сэтгэлээр бүтээсэн · Official Music Video",
  "ja": "バラード第1弾 — 勢いで作ったバラード・Official Music Video"
 },
 "우리의 디스코 밤": {
  "en": "Our Disco Night",
  "mn": "Бидний диско үдэш",
  "ja": "私たちのディスコの夜"
 },
 "에일릿 (EILEEN) · Official MV": {
  "en": "EILEEN · Official MV",
  "mn": "EILEEN · Official MV",
  "ja": "EILEEN・Official MV"
 },
 "공식 실사 뮤직비디오": {
  "en": "Official Live-Action Music Video",
  "mn": "Албан бодит хөгжмийн дүрс бичлэг",
  "ja": "公式実写ミュージックビデオ"
 },
 "감성 스펙트럼 · Official Audio": {
  "en": "Emotional Spectrum · Official Audio",
  "mn": "Сэтгэлийн спектр · Official Audio",
  "ja": "エモーショナル・スペクトラム・Official Audio"
 },
 "[WORLD] 글로벌 팝 · English / World Music": {
  "en": "[WORLD] Global Pop · English / World Music",
  "mn": "[WORLD] Дэлхийн поп · English / World Music",
  "ja": "[WORLD] グローバルポップ・English / World Music"
 },
 "몽골 [WORLD] 정규 1집 · VOL.1": {
  "en": "Mongolia [WORLD] 1st Studio Album · VOL.1",
  "mn": "Монгол [WORLD] 1-р студийн цомог · VOL.1",
  "ja": "モンゴル [WORLD] 1stフルアルバム・VOL.1"
 },
 "몽골 [WORLD] · SINGLE — 비의 향기 (Scent of Rain)": {
  "en": "Mongolia [WORLD] · SINGLE — Scent of Rain",
  "mn": "Монгол [WORLD] · SINGLE — Борооны үнэр (Scent of Rain)",
  "ja": "モンゴル [WORLD]・SINGLE — 雨の香り（Scent of Rain）"
 },
 "몽골 [WORLD] · SINGLE — 너의 눈빛 (Your Eyes)": {
  "en": "Mongolia [WORLD] · SINGLE — Your Eyes (Чиний Нүд)",
  "mn": "Монгол [WORLD] · SINGLE — Чиний Нүд (Your Eyes)",
  "ja": "モンゴル [WORLD]・SINGLE — あなたの瞳（Your Eyes）"
 },
 "디스코 · 트로트 스페셜": {
  "en": "Disco · Trot Special",
  "mn": "Диско · Трот тусгай",
  "ja": "ディスコ・トロット特集"
 },
 "카페 · 로파이 BGM": {
  "en": "Café · Lo-Fi BGM",
  "mn": "Кафе · Лоу-фай BGM",
  "ja": "カフェ・ローファイBGM"
 },
 "공식 MV": {
  "en": "Official MV",
  "mn": "Албан MV",
  "ja": "公式MV"
 },
 "몽골 [WORLD]": {
  "en": "Mongolia [WORLD]",
  "mn": "Монгол [WORLD]",
  "ja": "モンゴル [WORLD]"
 },
 "K-POP 걸그룹": {
  "en": "K-POP Girl Group",
  "mn": "K-POP охидын хамтлаг",
  "ja": "K-POPガールズグループ"
 },
 "감성 발라드": {
  "en": "Emotional Ballad",
  "mn": "Сэтгэлд хүрэх баллад",
  "ja": "感動バラード"
 },
 "싱글": {
  "en": "Single",
  "mn": "Сингл",
  "ja": "シングル"
 },
 "트로트 MV": {
  "en": "Trot MV",
  "mn": "Трот MV",
  "ja": "トロットMV"
 },
 "Lo-Fi · 30분": {
  "en": "Lo-Fi · 30 min",
  "mn": "Lo-Fi · 30 мин",
  "ja": "Lo-Fi・30分"
 },
 "7080 겨울 발라드 · 그 겨울 다방 창가": {
  "en": "7080 Winter Ballad · The Winter Dabang Window",
  "mn": "7080 өвлийн баллад · Тэр өвлийн цайны газрын цонх",
  "ja": "7080冬のバラード・あの冬のダバンの窓辺"
 },
 "약 빨고 만든 발라드 1탄 · 감성 명곡 12선": {
  "en": "Ballad Vol.1 · 12 Emotional Classics",
  "mn": "Баллад 1-р цомог · Сэтгэлд хүрсэн 12 дуу",
  "ja": "バラード第1弾・感動の名曲12選"
 },
 "에일릿 (EILEEN) 정규 1집 · K-POP 걸그룹 16곡": {
  "en": "EILEEN 1st Studio Album · 16 K-POP tracks",
  "mn": "EILEEN 1-р студийн цомог · 16 K-POP дуу",
  "ja": "EILEEN 1stフルアルバム・K-POPガールズグループ16曲"
 },
 "월영 (WOLYEONG) · 1집 & 정규 2집 16곡": {
  "en": "WOLYEONG · 1st & 2nd Album, 16 tracks",
  "mn": "WOLYEONG · 1, 2-р цомгийн 16 дуу",
  "ja": "WOLYEONG・1st＆2ndアルバム16曲"
 },
 "월영 (WOLYEONG) · 정규 2집": {
  "en": "WOLYEONG · 2nd Studio Album",
  "mn": "WOLYEONG · 2-р студийн цомог",
  "ja": "WOLYEONG・2ndフルアルバム"
 },
 "야월 (YAWOL) · DEBUT SINGLE 01 & SINGLE 03 & SINGLE 04 & SINGLE 05": {
  "en": "YAWOL · DEBUT SINGLE 01 & SINGLE 03 & SINGLE 04 & SINGLE 05",
  "mn": "YAWOL · DEBUT SINGLE 01 & SINGLE 03 & SINGLE 04 & SINGLE 05",
  "ja": "YAWOL・DEBUT SINGLE 01 & SINGLE 03 & SINGLE 04 & SINGLE 05"
 },
 "루나틱 (LUNATIK) · DEBUT SINGLE 01 & 2ND SINGLE 02 & 3RD SINGLE 03 & 4TH SINGLE 04": {
  "en": "LUNATIK · DEBUT SINGLE 01 & 2ND SINGLE 02 & 3RD SINGLE 03 & 4TH SINGLE 04",
  "mn": "LUNATIK · DEBUT SINGLE 01 & 2ND SINGLE 02 & 3RD SINGLE 03 & 4TH SINGLE 04",
  "ja": "LUNATIK・DEBUT SINGLE 01 & 2ND SINGLE 02 & 3RD SINGLE 03 & 4TH SINGLE 04"
 },
 "풍류 (PUNGRYU) · 달빛 아래 풍류 & 달빛 주문 & 붉은 실 & 달빛 주막 & 달빛잔 풍류 & 풍류의 밤 & 날아라 황금 나비 & 여덟 번째 박자 & 맥이 뛴다": {
  "en": "PUNGRYU · Moonlight Pungryu & Moonlight Spell & Red Thread & Moonlight Tavern & Dalbitjan Pungryu & Pungryuui Bam & Fly, Golden Butterfly & The Eighth Beat & Maek-i Ttwinda",
  "mn": "PUNGRYU · Moonlight Pungryu & Moonlight Spell & Red Thread & Moonlight Tavern & Dalbitjan Pungryu & Pungryuui Bam & Наран алтан эрвээхэй нис & Найм дахь цохилт & Маг доргилно",
  "ja": "PUNGRYU・月明かりの下の風流 & 月明かりの呪文 & 赤い糸 & 月明かりの宿 & 月明かりの盃の風流 & 風流の夜 & 날아라 황금 나비 & 여덟 번째 박자 & 맥이 뛴다"
 },
 "길터 (GILTEO) 전곡 모음 · 8곡 연속듣기 (DEBUT SINGLE)": {
  "en": "GILTEO · All tracks, 8 in a row (DEBUT SINGLE)",
  "mn": "GILTEO · Бүх дуу, 8 дараалан (DEBUT SINGLE)",
  "ja": "GILTEO・全曲まとめ8曲連続再生（DEBUT SINGLE）"
 },
 "디스코 · 레트로 · 트로트 스페셜": {
  "en": "Disco · Retro · Trot Special",
  "mn": "Диско · Ретро · Трот тусгай",
  "ja": "ディスコ・レトロ・トロット特集"
 },
 "7080 레트로 디스코 · 우리의 디스코 밤 & 다시 너와 춤을 출래 & 미러볼 아래서": {
  "en": "7080 Retro Disco · Our Disco Night & Let's Dance Again & Under the Mirrorball",
  "mn": "7080 ретро диско · Бидний диско үдэш & Дахин чамтай бүжихээр & Толин бөмбөлгийн доор",
  "ja": "7080レトロディスコ・私たちのディスコの夜＆다시 너와 춤을 출래＆ミラーボールの下で"
 },
 "☕ 카페 · 로파이 BGM (Lo-Fi & Cafe)": {
  "en": "☕ Café · Lo-Fi BGM (Lo-Fi & Cafe)",
  "mn": "☕ Кафе · Лоу-фай BGM (Lo-Fi & Cafe)",
  "ja": "☕ カフェ・ローファイBGM（Lo-Fi & Cafe）"
 }
};
  var __HTMLD = {
 "idx.heroTitle": {
  "en": "By the light of night,<br>we sing <span class=\"grad\">today's heart</span>.",
  "mn": "Шөнийн гэрлээр,<br><span class=\"grad\">өнөөдрийн сэтгэлийг</span> дуулна.",
  "ja": "夜の光で、<br><span class=\"grad\">今日の心</span>を歌います。"
 },
 "idx.heroSub": {
  "en": "Korean traditional × hip-hop duo <b>PUNGRYU</b>, K-POP girl group <b>EILEEN</b>, Joseon fusion female rock band <b>WOLYEONG</b>, 5-member boy group <b>LUNATIK</b>, 5-member Japanese theatrical-anime traditional fusion group <b>YAWOL</b>, rookie 4-member girl group <b>GILTEO</b>, heartfelt ballads and 7080 retro disco, and <b>[WORLD]</b> global pop · ballads, café · lo-fi BGM and trot. An original music label where AI and human sensibility meet.",
  "mn": "солонгос уламжлалт хөгжим × хип хоп дуэт <b>PUNGRYU</b>, K-POP охидын хамтлаг <b>EILEEN</b>, Чосон фьюжн эмэгтэй рок хамтлаг <b>WOLYEONG</b>, 5 гишүүнтэй хөвгүүдийн хамтлаг <b>LUNATIK</b>, Японы театрын аниме хэв маягийн уламжлалт фьюжн 5 охин <b>YAWOL</b>, шинэ 4 гишүүнтэй охидын хамтлаг <b>GILTEO</b>, сэтгэлд хүрэх баллад, 7080 ретро диско, <b>[WORLD]</b> дэлхийн поп · баллад, кафе · лоу-фай BGM, трот хүртэл. AI болон хүний мэдрэмж нийлсэн оригинал хөгжмийн лэйбл.",
  "ja": "韓国伝統音楽×ヒップホップデュオ<b>PUNGRYU</b>、K-POPガールズグループ<b>EILEEN</b>、朝鮮フュージョン女性ロックバンド<b>WOLYEONG</b>、5人組ボーイズグループ<b>LUNATIK</b>、女性5人組の日本劇場版アニメ風伝統フュージョングループ<b>YAWOL</b>、新人4人組ガールズグループ<b>GILTEO</b>、心に響くバラードと7080レトロディスコ、<b>[WORLD]</b>グローバルポップ・バラード、カフェ・ローファイBGM、トロットまで。AIと人の感性が出会って生まれたオリジナル音楽レーベルです。"
 },
 "cin.hero1.title": {
  "en": "The Crimson Lanterns &amp; the <span class=\"grad\">Black Moon</span>",
  "mn": "«Улаан дэнлүү ба <span class=\"grad\">хар сар</span>»",
  "ja": "『紅き提灯と<span class=\"grad\">黒き月</span>』"
 },
 "cin.hero2.title": {
  "en": "Ironclad: <span class=\"grad\">Pyongyang 04:00</span>",
  "mn": "«Төмөр хуяг: <span class=\"grad\">Пхеньян 04:00</span>»",
  "ja": "『鉄甲：<span class=\"grad\">平壌04時</span>』"
 },
 "cin.hero1.desc": {
  "en": "A shrine maiden guarding a thousand-year seal, and the last exorcist swordsman. Back as a 100% live-action 1080p remake, <b>The Crimson Lanterns &amp; the Black Moon</b> — binge <b>Part 1, the 3:30 full live-action remake</b> and <b>Part 2 Chapters 1–2 preview (10 min)</b> all at once.",
  "mn": "Мянган жилийн тамгыг хамгаалах бөө охин ба сүүлчийн чөтгөрөн дардаг сэлэмтэн. 100% бодит 1080p ремейкээр эргэн ирсэн <b>«Улаан дэнлүү ба хар сар»</b> — <b>1-р бүлэг 3 минут 30 секундын бодит ремейк</b> болон <b>2-р бүлгийн 1, 2-р дэлгэцийн урьдчилсан (10 мин)</b>-ийг нэг дор цуварч үзээрэй.",
  "ja": "千年の封印を守る巫女と最後の退魔剣士。100%フル実写1080pリメイクで帰ってきた<b>『紅き提灯と黒き月』</b> — <b>第1部 3分30秒フル実写リメイク</b>と<b>第2部 第1・2章 先行公開（10分）</b>をまとめて一気見してください。"
 },
 "cin.hero2.desc": {
  "en": "2027, 80 m under the DMZ. A protocol wakes at 04:00. Watch the remake binge of <b>Ironclad: Pyongyang 04:00 Parts 1–5</b>, completed with 40 shots of 100% live-action 1080p, and the <b>3-minute cinemascope movie cut</b> right now.",
  "mn": "2027 он, DMZ-ийн 80 м гүнд. 04:00 цагт сэрсэн протокол. <b>«Төмөр хуяг: Пхеньян 04:00» 1–5-р бүлэг</b>-ийг 40 кадрын 100% бодит 1080p-ээр бүрэн хийсэн ремейк цуврал болон <b>3 минутын синемаскоп кино хувилбар</b>-ыг одоо үзээрэй.",
  "ja": "2027年、DMZ地下80m。04時に目覚めたプロトコル。<b>『鉄甲：平壌04時』第1〜5部</b>を40ショット100%フル実写1080pで完走したリメイク一気見と、<b>3分シネマスコープ映画版</b>を今すぐご覧ください。"
 },
 "cin.pass.desc": {
  "en": "Press a binge button to auto-play from Part 1 in order. <b>The Crimson Lanterns &amp; the Black Moon</b>, <b>Ironclad: Pyongyang 04:00 Parts 1–5</b>, <b>Signal on the 38th Parallel Parts 1–5 (complete)</b>, <b>Seoul Heroes: The Cleaning King Strikes Back</b>.",
  "mn": "Цуварч үзэх товчийг дарвал 1-р бүлгээс дараалан автоматаар тоглоно. <b>«Улаан дэнлүү ба хар сар»</b>, <b>«Төмөр хуяг: Пхеньян 04:00» 1–5-р бүлэг</b>, <b>«38-р өргөн чөлөөний дохио» 1–5-р бүлэг бүрэн</b>, <b>«Сөүлийн баатрууд: Цэвэрлэгчийн хаан»</b>.",
  "ja": "一気見ボタンを押すと第1部から順番に自動連続再生されます。<b>『紅き提灯と黒き月』</b>、<b>『鉄甲：平壌04時』第1〜5部</b>、<b>『38度線の上の信号』第1〜5部 完結</b>、<b>『ソウル・ヒーローズ：掃除王の逆襲』</b>。"
 },
 "cin.show.desc": {
  "en": "Pick a series with the filter tabs. Tapping an episode card plays it instantly on this page and continues automatically to the next episode of the same series. Previous/next episode buttons and an <b>Open YouTube playlist</b> button are also provided.",
  "mn": "Шүүлтүүрийн табуудаар цувралаа сонгоно уу. Бүлгийн картыг дарвал энэ хуудсан дээр шууд тоглож, мөн цувралын дараагийн бүлэг рүү автоматаар үргэлжилнэ. Өмнөх · дараах бүлгийн товч болон <b>YouTube жагсаалт нээх</b> товч мөн байна.",
  "ja": "フィルタータブでシリーズを選べます。エピソードカードを押すとこのページ内ですぐに再生され、同じシリーズの次の話へ自動で続きます。前へ・次へのボタンと<b>YouTubeプレイリストを開く</b>ボタンも用意されています。"
 },
 "cin.shorts.head": {
  "en": "📱 Shorts Theater <span>9:16 vertical · drama &amp; comic twists</span>",
  "mn": "📱 Shorts танхим <span>9:16 босоо · драма &amp; инээдмийн эргэлт</span>",
  "ja": "📱 ショート上映館 <span>9:16縦型・ドラマ＆コメディ逆転</span>"
 },
 "cin.shorts.desc": {
  "en": "Comic-twist shorts of 《Joseon Space Force: 1592 Lightsaber》, the 60-second trailer of 《The Crimson Lanterns &amp; the Black Moon》, original short dramas 《White Night Pact》 Ep.1–6 and 《Signal 2099》 Ep.1–5 (Season 1 complete). Tap one to continue to the next episode of the same series.",
  "mn": "«Чосон сансрын цэрэг: 1592 гэрлийн сэлэм» инээдмийн эргэлттэй shorts, «Улаан дэнлүү ба хар сар» 60 секундын трейлер, оригинал shorts драма «Цагаан шөнийн нууц гэрээ» 1–6-р анги, «Сигнал 2099» 1–5-р анги (1-р улирал бүрэн)-ийг цуглуулсан. Нэгийг дарвал мөн цувралын дараагийн анги үргэлжилнэ.",
  "ja": "『朝鮮宇宙軍：1592光線刀』コメディ逆転ショート、『紅き提灯と黒き月』60秒予告編、オリジナルショートドラマ『白夜の密約』第1〜6話と『シグナル2099』第1〜5話（シーズン1完結）を集めました。1本押すと同じシリーズの次の話へ続きます。"
 },
 "cin.about.p1": {
  "en": "Moonlight Cinema is a dedicated theater for watching original AI films, dramas and anime released on <b>Content Studio (@monotr-z8n)</b>, sister channel of Moonlight Music Studio, just like at the movies. The Crimson Lanterns &amp; the Black Moon, Ironclad: Pyongyang 04:00 Parts 1–5 full live-action remake, Signal on the 38th Parallel Parts 1–5 complete, Seoul Heroes: The Cleaning King Strikes Back, comic and historical shorts, and 30-minute masterpiece features — all in one place.",
  "mn": "Сарны гэрэл Кино нь Сарны гэрэл Хөгжмийн Студиогийн хамтрагч суваг <b>Контент Студи (@monotr-z8n)</b>-д нийтлэгдсэн оригинал AI кино, драма, аниме-г кино театрын адил үзэх тусгай танхим юм. «Улаан дэнлүү ба хар сар», «Төмөр хуяг: Пхеньян 04:00» 1–5-р бүлгийн бүрэн бодит ремейк, «38-р өргөн чөлөөний дохио» 1–5-р бүлэг бүрэн, «Сөүлийн баатрууд: Цэвэрлэгчийн хаан», инээдмийн болон түүхэн shorts, 30 минутын бүрэн шилдэг бүтээлүүдийг нэг дор цуглуулсан.",
  "ja": "月明かりシネマは、月明かりミュージック工房の姉妹チャンネル<b>コンテンツ工房（@monotr-z8n）</b>で公開したオリジナルAI映画・ドラマ・アニメを映画館のように鑑賞する専用館です。『紅き提灯と黒き月』、『鉄甲：平壌04時』第1〜5部フル実写リメイク、『38度線の上の信号』第1〜5部完結、『ソウル・ヒーローズ：掃除王の逆襲』、コメディ・時代劇ショート、30分完結の名作まで一か所に集めました。"
 },
 "cin.about.p2": {
  "en": "Tap an episode card to play it instantly inside this page, and it continues automatically to the next episode of the same series. Every video is 100% original AI-produced content.",
  "mn": "Бүлгийн картыг дарвал энэ хуудсан дотор шууд тоглох бөгөөд мөн цувралын дараагийн бүлэг рүү автоматаар үргэлжилнэ. Бүх бичлэг 100% оригинал AI агуулга юм.",
  "ja": "エピソードカードを押すとこのページ内ですぐに再生され、同じシリーズの次の話へ自動で続きます。すべての映像は100%オリジナルAI制作コンテンツです。"
 },
 "cin.about.p3": {
  "en": "Music lives at <b>Moonlight Music Studio</b> (96 tracks), and solo artist theaters are on the <b>WOLYEONG</b> and <b>GILTEO</b> dedicated pages.",
  "mn": "Хөгжим нь <b>Сарны гэрэл Хөгжмийн Студио</b> (96 дуу), уран бүтээлчдийн бие даасан танхим нь <b>WOLYEONG</b>, <b>GILTEO</b> тусгай хуудсууд дээр байна.",
  "ja": "音楽は<b>月明かりミュージック工房</b>（全96曲）で、アーティスト単独館は<b>WOLYEONG</b>・<b>GILTEO</b>専用ページでご覧いただけます。"
 },
 "wol.heroTagline": {
  "en": "A <b>4-member female rock band</b> singing Joseon fusion heavy rock · stars of ⚔️ Wolyeong Chronicles RPG",
  "mn": "Чосон фьюжн хэви рок дуулдаг <b>4 гишүүнтэй эмэгтэй рок хамтлаг</b> · ⚔️ Wolyeong Chronicles RPG-ийн гол баатрууд",
  "ja": "朝鮮フュージョンヘビーロックを歌う<b>4人組女性ロックバンド</b>・⚔️ 月影年代記RPGの主人公"
 },
 "wol.heroDesc": {
  "en": "A guitar riff bursting from palace tiles on the night the red moon rises. <b>WOLYEONG</b> brings together 10 tracks from the 1st album, 2 Official MVs, and the 4 tracks of the 2nd album <b>“Red Moon Rising”</b>, <b>“White Night Blade”</b>, <b>“Part the Black Wave”</b> and <b>“Dawn Highway”</b> — <b>16 tracks</b> in one place. Press once to loop all 16 tracks endlessly.",
  "mn": "Улаан сар мандах шөнө ордны ваар дээрээс тэсрэх гитарын рифф. <b>WOLYEONG</b> 1-р цомгийн 10 дуу, 2 албан MV, мөн 2-р цомгийн <b>«Улаан сар мандана»</b> · <b>«Цагаан шөнийн сэлмийн бүжиг»</b> · <b>«Хар давалгааг хуваа»</b> · <b>«Үүрийн хурдны зам»</b> хүртэл нийт <b>16 дуу</b>-ыг нэг дор цуглуулсан. Нэг товчоор 16 дууг тасралтгүй давтан сонсоорой.",
  "ja": "赤い月が昇る夜、宮殿の瓦の上で弾けるギターリフ。<b>WOLYEONG</b>は1stアルバム10曲とOfficial MV 2本、そして2ndアルバム<b>「赤い月が昇る」</b>・<b>「白夜の剣舞」</b>・<b>「黒い波を切り裂け」</b>・<b>「夜明けの高速道路」</b>まで全<b>16曲</b>を一か所に集めました。ボタン1つで16曲を無限リピート連続再生できます。"
 },
 "wol.tlDesc": {
  "en": "WOLYEONG 1st album 10 tracks + 2 Official MVs + 2nd album 4 tracks — 16 tracks · 62:59. Press <b>▶ 16 tracks endless loop</b> and it plays from 01 to 16, then returns to 01 without stopping. Tap a track to play it right away.",
  "mn": "WOLYEONG 1-р цомгийн 10 дуу + 2 албан MV + 2-р цомгийн 4 дуу, нийт 16 дуу · 62:59. <b>▶ 16 дууг тасралтгүй давтах</b>-ыг дарвал 01-ээс 16 хүртэл тоглоод дахин 01 рүү буцаж, зогсолтгүй үргэлжилнэ. Дууг дарвал тэр дуу шууд тоглоно.",
  "ja": "WOLYEONG 1stアルバム10曲＋Official MV 2本、2ndアルバム4曲まで全16曲・62:59。<b>▶ 16曲を無限リピート連続再生</b>を押すと01番から16番まで流れ、終わると01番へ戻って止まらずに続きます。曲を押すとその曲がすぐに再生されます。"
 },
 "wol.mvDesc": {
  "en": "Tap a card to play WOLYEONG's Official MV right in this page's player. Enjoy six 100% live-action cinematic MVs — from the 2nd album's “Red Moon Rising”, “White Night Blade”, “Part the Black Wave” and “Dawn Highway” to the 1st album's “Draw the Sword Beneath the Moon” and “Brakes Are Broken”.",
  "mn": "Картыг дарвал энэ хуудасны тоглуулагч дээр WOLYEONG-ийн албан MV шууд тоглоно. 2-р цомгийн «Улаан сар мандана», «Цагаан шөнийн сэлмийн бүжиг», «Хар давалгааг хуваа», «Үүрийн хурдны зам», 1-р цомгийн «Сарны доор сэлмээ гарга» болон «Тоормос эвдэрсэн» хүртэл зургаан 100% бодит кинематограф MV-г үзээрэй.",
  "ja": "カードを押すとこのページのプレイヤーでWOLYEONGのOfficial MVがすぐに再生されます。2ndアルバム「赤い月が昇る」・「白夜の剣舞」・「黒い波を切り裂け」・「夜明けの高速道路」と、1stアルバムのOfficial MV「月の下で剣を抜け」・「ブレーキは壊れている」まで、6本の100%実写シネマティックMVをお楽しみください。"
 },
 "gil.heroTagline": {
  "en": "6th artist of Moonlight Music Studio · <b>4-member girl group</b>",
  "mn": "Сарны гэрэл Хөгжмийн Студиогийн 6 дахь уран бүтээлч · <b>4 гишүүнтэй охидын хамтлаг</b>",
  "ja": "月明かりミュージック工房 6番目のアーティスト・<b>4人組ガールズグループ</b>"
 },
 "gil.heroDesc": {
  "en": "On a violet neon ring, four charms turn the game around. Rookie 4-member girl-crush group <b>GILTEO</b> opened a fierce first stage with the debut song <b>“Move Over”</b>, TRACK 02 <b>“Open the Door”</b> and TRACK 03 <b>“Watch Me Take The Light”</b>, filled a sunset outdoor stage with petals and confetti on TRACK 04 <b>“Gilteo's Song”</b>, completed a non-stop Korean traditional hip-hop girl-group anthem with TRACK 05 <b>“Run Till Dawn”</b>, and opened a stadium arena pouring violet lasers and fireworks plus a golden confetti encore stage with TRACK 06 <b>“Our Stage”</b>, and raced across a fireworks-burst outdoor stadium main stage, a neon fire tunnel runway, a Han River fireworks barge water stage and a giant confetti·laser encore dome with TRACK 07 <b>“Our Stage (Fireworks Ver.)”</b>, and chased down four neon spaces — a neon interrogation room, a siren neon alley, a rooftop investigation HQ and a police-station neon lobby — in 158 rapid beat cuts with TRACK 08 <b>“I'll Arrest You”</b>.",
  "mn": "Ягаан неон цагираг дээр дөрвөн гишүүний харизма тоглоомыг эргүүлнэ. Шинэ 4 гишүүнтэй girl-crush хамтлаг <b>GILTEO</b> дебют дуу <b>«Зам тавь»</b>, TRACK 02 <b>«Хаалгыг онгойлго»</b>, TRACK 03 <b>«Watch Me Take The Light»</b>-ээр ширүүн анхны тайзыг нээж, TRACK 04 <b>«Гилтеогийн дуу»</b>-гаар наран жаргах задгай тайзыг цэцэг, конфеттигээр дүүргэж, TRACK 05 <b>«Үүр хүртэл гүй (Run Till Dawn)»</b>-гээр шөнө дуусах хүртэл зогсохгүй солонгос уламжлалт хип хоп охидын хамтлагийн дуулал бүтээж, TRACK 06 <b>«Бидний тайз»</b>-аар ягаан лазер, гал ходоодтой цэнгэлдэх талбай, алтан конфетти анкор тайзыг нээж, TRACK 07 <b>«Бидний тайз (галт цэцэг Ver.)»</b>-ээр алтан·ягаан галт цэцэг асгарах задгай цэнгэлдэх үндсэн тайз, неон галын хонгил, Хан голын галт цэцгийн баржтай усан тайз, аварга конфетти·лазер анкор бөмбөгөрийг 119 бит кадрын хутга бүжгээр туулсан. Мөн TRACK 08 <b>«Би чамайг баривчлах болно»</b>-оор неон мөрдөгчийн өрөө, сирена неон гудамж, дээврийн мөрдөгчдийн байр, цагдаагийн неон лобби гэсэн 4 орон зайг 158 хурдтай бит кадраар туулсан.",
  "ja": "紫のネオンリングの上で、4人のカリスマが盤面をひっくり返す。新人4人組ガールクラッシュグループ<b>GILTEO</b>はデビュー曲<b>「다 비켜（どけ）」</b>、TRACK 02<b>「문을 열어（扉を開けて）」</b>、TRACK 03<b>「Watch Me Take The Light」</b>で強烈な初ステージを開き、TRACK 04<b>「길터의 노래（GILTEOの歌）」</b>で夕焼けの野外ステージを花びらと紙吹雪で満たし、TRACK 05<b>「새벽까지 달려（Run Till Dawn）」</b>で夜が明けるまで止まらない国楽ヒップホップガールズグループのアンセムを完成させ、TRACK 06<b>「우리의 무대（私たちのステージ）」</b>で紫のレーザーと炎が降り注ぐスタジアムアリーナと黄金の紙吹雪のアンコールステージを開きました。そしてTRACK 07<b>「우리의 무대 (불꽃 Ver.)（私たちのステージ（花火 Ver.））」</b>では、黄金・バイオレットの花火が降り注ぐ野外スタジアムのメインステージ、ネオンファイアトンネルのランウェイ、漢江の花火バージのウォーターステージ、巨大な紙吹雪・レーザーのアンコールドームを119カットのビートカット剣舞で駆け抜けました。そしてTRACK 08<b>「체포하겠어（逮捕しちゃう）」</b>では、マゼンタ・シアンのネオン尋問室、サイレン・ネオン路地、屋上捜査本部、警察署ネオンロビーの4空間を158カットの高速ビートカットで駆け抜けました。"
 },
 "gil.tlDesc": {
  "en": "GILTEO debut single tracklist. From 01 “Move Over”, 02 “Open the Door”, 03 “Watch Me Take The Light”, 04 “Gilteo's Song”, 05 “Run Till Dawn”, 06 “Our Stage” to 08 “I'll Arrest You” — every track can be played right now.",
  "mn": "GILTEO-ийн дебют синглийн дууны жагсаалт. 01 «Зам тавь», 02 «Хаалгыг онгойлго», 03 «Watch Me Take The Light», 04 «Гилтеогийн дуу», 05 «Үүр хүртэл гүй», 06 «Бидний тайз», 07 «Бидний тайз (галт цэцэг Ver.)», 08 «Би чамайг баривчлах болно» бүгдийг одоо шууд тоглуулж болно.",
  "ja": "GILTEOデビューシングルのトラックリスト。01「다 비켜」、02「문을 열어」、03「Watch Me Take The Light」、04「길터의 노래」、05「새벽까지 달려」、06「우리의 무대」、07「우리의 무대 (불꽃 Ver.)」、08「체포하겠어（逮捕しちゃう）」まですべて今すぐ再生できます。"
 },
 "gil.mvDesc": {
  "en": "Tap a card to play GILTEO's Official MV right in this page's player. Enjoy all eight — from the debut song “Move Over” to TRACK 02 “Open the Door”, TRACK 03 “Watch Me Take The Light”, TRACK 04 “Gilteo's Song”, TRACK 05 “Run Till Dawn”, TRACK 06 “Our Stage”, TRACK 07 “Our Stage (Fireworks Ver.)” and the new TRACK 08 “I'll Arrest You”.",
  "mn": "Картыг дарвал энэ хуудасны тоглуулагч дээр GILTEO-ийн албан MV шууд тоглоно. Дебют дуу «Зам тавь»-аас TRACK 02 «Хаалгыг онгойлго», TRACK 03 «Watch Me Take The Light», TRACK 04 «Гилтеогийн дуу», TRACK 05 «Үүр хүртэл гүй», TRACK 06 «Бидний тайз», TRACK 07 «Бидний тайз (галт цэцэг Ver.)», шинэ TRACK 08 «Би чамайг баривчлах болно» хүртэл наймыг бүгдийг үзээрэй.",
  "ja": "カードを押すとこのページのプレイヤーでGILTEOのOfficial MVがすぐに再生されます。デビュー曲「다 비켜」からTRACK 02「문을 열어」、TRACK 03「Watch Me Take The Light」、TRACK 04「길터의 노래」、TRACK 05「새벽까지 달려」、TRACK 06「우리의 무대」、TRACK 07「우리의 무대 (불꽃 Ver.)（私たちのステージ（花火 Ver.））」、そして新曲TRACK 08「체포하겠어（逮捕しちゃう）」まで8本すべてお楽しみください。"
 }
};
  var __TITLES = {
 "index": {
  "ko": "달빛 뮤직 공작소 — Official AI Music Label | 에일릿 · 월영 · 루나틱 · 야월 · 풍류 · 길터 · 96곡",
  "en": "Moonlight Music Studio — Official AI Music Label | EILEEN · WOLYEONG · LUNATIK · YAWOL · PUNGRYU · GILTEO · 96 tracks",
  "mn": "Сарны гэрэл Хөгжмийн Студио — Албан AI хөгжмийн лэйбл | EILEEN · WOLYEONG · LUNATIK · YAWOL · PUNGRYU · GILTEO · 96 дуу",
  "ja": "月明かりミュージック工房 — Official AI Music Label｜EILEEN・WOLYEONG・LUNATIK・YAWOL・PUNGRYU・GILTEO・全96曲"
 },
 "cinema": {
  "ko": "🍿 달빛 시네마 — 컨텐츠 공작소 영화·드라마·애니 전용관 | 달빛 뮤직 공작소",
  "en": "🍿 Moonlight Cinema — Content Studio film · drama · anime theater | Moonlight Music Studio",
  "mn": "🍿 Сарны гэрэл Кино — Контент Студийн кино · драма · аниме танхим | Сарны гэрэл Хөгжмийн Студио",
  "ja": "🍿 月明かりシネマ — コンテンツ工房 映画・ドラマ・アニメ専用館｜月明かりミュージック工房"
 },
 "wolyeong": {
  "ko": "월영 (WOLYEONG) — 16곡 무한 반복 연속듣기 · 조선 퓨전 헤비록 | 달빛 뮤직 공작소",
  "en": "WOLYEONG — Endless loop of 16 tracks · Joseon Fusion Heavy Rock | Moonlight Music Studio",
  "mn": "WOLYEONG — 16 дуу тасралтгүй давталт · Чосон фьюжн хэви рок | Сарны гэрэл Хөгжмийн Студио",
  "ja": "WOLYEONG — 16曲無限リピート連続再生・朝鮮フュージョンヘビーロック｜月明かりミュージック工房"
 },
 "gilteo": {
  "ko": "길터 (GILTEO) — 「체포하겠어」 Official MV · TRACK 08 | 달빛 뮤직 공작소 6번째 아티스트",
  "en": "GILTEO — “I'll Arrest You” Official MV · TRACK 08 | 6th artist of Moonlight Music Studio",
  "mn": "GILTEO — «Би чамайг баривчлах болно» Official MV · TRACK 08 | Сарны гэрэл Хөгжмийн Студиогийн 6 дахь уран бүтээлч",
  "ja": "GILTEO — 「체포하겠어」 Official MV・TRACK 08｜月明かりミュージック工房 6番目のアーティスト"
 }
};
  var __PAGE = ["index", "cinema", "wolyeong", "gilteo"];

  var current = 'ko';
  var listeners = [];
  var switcher = null;
  var started = false;
  var observer = null;

  function isLang(s) { return LANGS.indexOf(s) !== -1; }
  function normalize(s) { return String(s).replace(/\s+/g, ' ').trim(); }

  function readStore() {
    try { var v = localStorage.getItem(STORE_KEY); return isLang(v) ? v : null; } catch (e) { return null; }
  }
  function writeStore(v) {
    try { localStorage.setItem(STORE_KEY, v); } catch (e) {}
  }
  function queryLang() {
    try {
      var m = /[?&]lang=([^&#]+)/.exec(location.search || '');
      if (m) { var q = decodeURIComponent(m[1]).toLowerCase().slice(0, 2); if (isLang(q)) return q; }
    } catch (e) {}
    return null;
  }
  function resolveLang() {
    var q = queryLang();
    if (q) { writeStore(q); return q; }
    var saved = readStore();
    if (saved) return saved;
    var nav = '';
    try { nav = String(navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase(); } catch (e) {}
    if (!nav) return 'ko';
    if (nav.indexOf('ko') === 0) return 'ko';
    if (nav.indexOf('mn') === 0) return 'mn';
    if (nav.indexOf('ja') === 0) return 'ja';
    return 'en';
  }

  function lookup(text, lang) {
    if (lang === 'ko') return null;
    var e = __D[text] || __D[normalize(text)];
    if (e && e[lang]) return e[lang];
    return null;
  }
  function t(key, params) {
    var s = key;
    if (current !== 'ko') {
      var e = __D[key];
      if (e && e[current]) s = e[current];
    }
    if (params) {
      s = s.replace(/\{(\w+)\}/g, function (_, k) { return params[k] != null ? String(params[k]) : ''; });
    }
    return s;
  }
  function tr(text) {
    if (current === 'ko') return text;
    var r = lookup(text, current);
    return r != null ? r : text;
  }

  function trNode(node, lang) {
    var val = node.nodeValue;
    if (!val || !/\S/.test(val)) return;
    if (lang === 'ko') {
      if (node.__dlko != null && node.nodeValue !== node.__dlko) node.nodeValue = node.__dlko;
      return;
    }
    if (node.__dlko == null) node.__dlko = val;
    var orig = node.__dlko;
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(orig);
    if (!m) return;
    var trv = lookup(m[2], lang) || lookup(normalize(m[2]), lang);
    var out = trv != null ? (m[1] + trv + m[3]) : orig;
    if (node.nodeValue !== out) node.nodeValue = out;
  }

  var ATTRS = ['placeholder', 'aria-label', 'title'];
  function trAttrs(el, lang) {
    if (!el.getAttribute) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (!el.hasAttribute(a)) continue;
      var pk = '__dlko_' + a;
      if (el[pk] == null) el[pk] = el.getAttribute(a);
      var orig = el[pk];
      var out = orig;
      if (lang !== 'ko') { var r = lookup(orig, lang); if (r != null) out = r; }
      if (el.getAttribute(a) !== out) el.setAttribute(a, out);
    }
  }

  function trHtml(el, lang) {
    var key = el.getAttribute('data-i18n-html');
    var e = __HTMLD[key];
    if (!e) return;
    if (el.__dlkoHtml == null) el.__dlkoHtml = el.innerHTML;
    var out = (lang === 'ko') ? el.__dlkoHtml : (e[lang] || el.__dlkoHtml);
    if (el.innerHTML !== out) el.innerHTML = out;
  }

  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, LINK: 1, META: 1, TEMPLATE: 1 };
  function walkNode(node, lang) {
    if (!node) return;
    if (node.nodeType === 3) { trNode(node, lang); return; }
    if (node.nodeType !== 1 && node.nodeType !== 9 && node.nodeType !== 11) return;
    if (node.nodeType === 1) {
      if (SKIP_TAGS[node.tagName]) return;
      if (node.getAttribute('data-i18n-skip') != null) return;
      trAttrs(node, lang);
      if (node.getAttribute('data-i18n-html') != null) { trHtml(node, lang); return; }
    }
    for (var ch = node.firstChild; ch; ch = ch.nextSibling) walkNode(ch, lang);
  }

  function applyDom() {
    if (!document.body) return;
    walkNode(document.body, current);
    if (switcher) syncSwitcher();
  }

  function pageKey() {
    var p = (location.pathname || '').split('/').pop() || '';
    p = p.toLowerCase();
    if (p === '' || p === 'index.html') return 'index';
    if (p === 'cinema.html') return 'cinema';
    if (p === 'wolyeong.html') return 'wolyeong';
    if (p === 'gilteo.html') return 'gilteo';
    return null;
  }
  function applyTitle() {
    var k = pageKey();
    if (!k || !__TITLES[k] || !__TITLES[k][current]) return;
    try { document.title = __TITLES[k][current]; } catch (e) {}
  }

  var CSS = [
    '.dl-i18n{display:inline-flex;align-items:center;gap:1px;flex:0 0 auto;padding:3px;border-radius:999px;',
    'border:1px solid rgba(255,255,255,.14);background:rgba(8,12,26,.55);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);',
    'margin-left:6px;vertical-align:middle;line-height:1}',
    '.dl-i18n button{appearance:none;-webkit-appearance:none;border:0;background:transparent;color:#c9d0e8;font-family:inherit;',
    'font-size:10.5px;font-weight:800;line-height:1;letter-spacing:.02em;padding:5px 6px;border-radius:999px;cursor:pointer;',
    'white-space:nowrap;display:inline-flex;align-items:center;gap:2px;transition:background .16s,color .16s;text-transform:uppercase}',
    '.dl-i18n button:hover{color:#fff;background:rgba(255,255,255,.1)}',
    '.dl-i18n button.is-on{background:linear-gradient(135deg,#ffe9a8,#f5c451 55%,#d99b26);color:#1b1304}',
    '.dl-i18n button:focus-visible{outline:2px solid #ffdf9a;outline-offset:2px}',
    '.dl-i18n .dl-flag{display:none;font-size:10.5px;line-height:1}',
    '@media(min-width:1500px){.dl-i18n .dl-flag{display:inline}}',
    '@media(max-width:760px){.dl-i18n{margin-left:auto;padding:2px;gap:0}.dl-i18n button{padding:4px 6px;font-size:10px}}',
    '@media(max-width:360px){.dl-i18n button{padding:4px 4px;font-size:9.5px}}',
    /* CJK (JA) / latin (EN, MN) wrapping: keep-all breaks Japanese sentences without spaces */
    'html[data-dl-lang="ja"] body *{word-break:normal}',
    'html[data-dl-lang="ja"] p,html[data-dl-lang="ja"] h1,html[data-dl-lang="ja"] h2,html[data-dl-lang="ja"] h3,html[data-dl-lang="ja"] dd,html[data-dl-lang="ja"] li,html[data-dl-lang="ja"] .concept-title,html[data-dl-lang="ja"] .series-name,html[data-dl-lang="ja"] .artist-name{overflow-wrap:anywhere}',
    'html[data-dl-lang="en"] p,html[data-dl-lang="en"] h1,html[data-dl-lang="en"] h2,html[data-dl-lang="en"] h3,html[data-dl-lang="en"] dd,html[data-dl-lang="en"] li,html[data-dl-lang="en"] .hero-title,html[data-dl-lang="en"] .section-title{overflow-wrap:break-word}',
    'html[data-dl-lang="mn"] p,html[data-dl-lang="mn"] h1,html[data-dl-lang="mn"] h2,html[data-dl-lang="mn"] h3,html[data-dl-lang="mn"] dd,html[data-dl-lang="mn"] li,html[data-dl-lang="mn"] .hero-title,html[data-dl-lang="mn"] .section-title{overflow-wrap:break-word}',
    /* grid items must be allowed to shrink below their nowrap content (cinema about grid, long translated buttons) */
    '.about-grid>*{min-width:0}',
    '@media(max-width:640px){.about-card .btn{white-space:normal;height:auto;line-height:1.35;text-align:center}}',
    '.hero-grid>*,.service-grid>*,.lounge-grid>*,.artist-grid>*,.series-strip>*{min-width:0}'
  ].join('\n');

  function injectStyle() {
    if (document.getElementById('dl-i18n-style')) return;
    var st = document.createElement('style');
    st.id = 'dl-i18n-style';
    st.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(st);
  }

  function syncSwitcher() {
    if (!switcher) return;
    var btns = switcher.querySelectorAll('button[data-lang]');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-lang') === current;
      btns[i].classList.toggle('is-on', on);
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function buildSwitcher() {
    var host = document.querySelector('.site-header .header-inner');
    if (!host) return;
    var existing = host.querySelector('.dl-i18n');
    if (existing) { switcher = existing; syncSwitcher(); return; }
    var box = document.createElement('div');
    box.className = 'dl-i18n';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Language');
    box.setAttribute('data-i18n-skip', '');
    for (var i = 0; i < PILL.length; i++) {
      (function (p) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('data-lang', p.code);
        b.setAttribute('title', p.name);
        b.setAttribute('aria-label', p.name);
        b.setAttribute('aria-pressed', 'false');
        var fl = document.createElement('span');
        fl.className = 'dl-flag'; fl.setAttribute('aria-hidden', 'true'); fl.textContent = p.flag;
        var cd = document.createElement('span');
        cd.className = 'dl-code'; cd.textContent = p.label;
        b.appendChild(fl); b.appendChild(cd);
        b.addEventListener('click', function () { setLang(p.code); });
        box.appendChild(b);
      })(PILL[i]);
    }
    host.appendChild(box);
    switcher = box;
    syncSwitcher();
  }

  function startObserver() {
    if (observer || !global.MutationObserver || !document.body) return;
    observer = new MutationObserver(function (muts) {
      if (current === 'ko') return;
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type !== 'childList') continue;
        for (var j = 0; j < m.addedNodes.length; j++) {
          var n = m.addedNodes[j];
          var tgt = m.target && m.target.nodeType === 1 ? m.target : null;
          if (tgt && tgt.closest && tgt.closest('[data-i18n-html],[data-i18n-skip],.dl-i18n')) continue;
          if (n.nodeType === 1 && n.closest && n.closest('[data-i18n-skip],.dl-i18n')) continue;
          walkNode(n, current);
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function setLang(lang) {
    if (!isLang(lang)) lang = 'ko';
    current = lang;
    writeStore(lang);
    try { document.documentElement.setAttribute('lang', lang); } catch (e) {}
    try { document.documentElement.setAttribute('data-dl-lang', lang); } catch (e) {}
    applyDom();
    applyTitle();
    if (switcher) syncSwitcher();
    for (var i = 0; i < listeners.length; i++) { try { listeners[i](lang); } catch (e) {} }
    try { document.dispatchEvent(new CustomEvent('dalbit:langchange', { detail: { lang: lang } })); } catch (e) {}
  }

  function init() {
    if (started) return;
    started = true;
    injectStyle();
    buildSwitcher();
    try { document.documentElement.setAttribute('lang', current); } catch (e) {}
    try { document.documentElement.setAttribute('data-dl-lang', current); } catch (e) {}
    applyDom();
    applyTitle();
    startObserver();
  }

  current = resolveLang();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  global.DalbitI18n = {
    langs: LANGS.slice(),
    page: ["index", "cinema", "wolyeong", "gilteo"],
    get lang() { return current; },
    t: t,
    tr: tr,
    setLang: setLang,
    onChange: function (fn) { if (typeof fn === 'function') listeners.push(fn); },
    apply: applyDom,
    init: init
  };
})(window);
