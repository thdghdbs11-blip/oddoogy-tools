/* =========================================================
   oddoogy · 숏폼 안전영역 체커 & 대본 길이 계산기
   외부 라이브러리·서버 없이 동작하는 단일 스크립트
   ========================================================= */
(function () {
  "use strict";

  /* ---------------- 문구 ---------------- */
  const STR = {
    ko: {
      "brand.tag": "숏폼 제작 도구",
      "nav.other": "실수령액 계산기 →",
      "hero.kicker": "Creator tool 01",
      "hero.h1": "자막이 버튼에 가리기 전에,<br><em>안전영역</em>부터 확인하세요",
      "hero.lede": "쇼츠·릴스·틱톡은 같은 9:16 영상이라도 UI가 덮는 자리가 다릅니다. 플랫폼을 고르고 내 영상을 올리면 가려지는 영역이 바로 표시되고, 대본 글자수로 예상 재생 시간까지 계산됩니다.",
      "hero.pill1b": "무료",
      "hero.pill1": "· 회원가입 없음",
      "hero.pill2": "기준 · 비율 자동 환산",
      "hero.pill3": "이미지는 브라우저 밖으로 나가지 않습니다",
      "s1.title": "1 · 플랫폼과 안전영역",
      "p.shorts": "유튜브 쇼츠",
      "p.reels": "인스타 릴스",
      "p.tiktok": "틱톡",
      "p.all": "3개 공통",
      "legend.risk": "UI에 가려지는 영역",
      "legend.safe": "안전영역",
      "btn.upload": "내 영상 프레임 올리기",
      "btn.mock": "UI 오버레이",
      "t.edge": "여백",
      "t.top": "위",
      "t.bottom": "아래",
      "t.left": "왼쪽",
      "t.right": "오른쪽",
      "t.box": "안전 박스",
      "s2.title": "2 · 대본 → 예상 재생 시간",
      "s2.scriptLabel": "대본을 붙여 넣으세요",
      "s2.placeholder": "예) 3년 동안 산 오븐, 한 번도 청소 안 했습니다. 오늘 10분이면 끝납니다. 먼저 문을 열고…",
      "s2.rateLabel": "말 속도",
      "s2.targetLabel": "목표 길이",
      "s3.title": "3 · 3초 훅 체크리스트",
      "c1.t": "첫 1초에 결과물을 먼저 보여준다",
      "c1.d": "완성된 모습을 먼저 보여주면 이탈이 줄어듭니다.",
      "c2.t": "3초 안에 얻을 것을 한 문장으로 말한다",
      "c2.d": "\"10분이면 끝\"처럼 숫자로 약속하면 시청 지속이 올라갑니다.",
      "c3.t": "자막은 한 줄 12자, 2줄 이내",
      "c3.d": "모바일 한 화면에서 한 번에 읽히는 길이입니다.",
      "c4.t": "중요한 글자는 안전영역 안에 있다",
      "c4.d": "아래 여백에 둔 자막은 설명·버튼에 가립니다.",
      "c5.t": "소리 없이 봐도 이해된다",
      "c5.d": "숏폼 상당수는 음소거 상태로 소비됩니다.",
      "c6.t": "마지막 1초에 다음 행동을 요청한다",
      "c6.d": "팔로우·저장·댓글 중 하나만, 짧게.",
      "r.label": "예상 재생 시간",
      "r.chars": "글자수 (공백 제외)",
      "r.words": "어절 수",
      "r.rate": "말 속도",
      "r.pause": "쉼 포함 (+10%)",
      "r.target": "목표 대비",
      "r.bar1": "목표 길이",
      "r.bar2": "예상 길이",
      "btn.copy": "결과 복사",
      "btn.share": "공유",
      "dl.title": "안전영역 PNG 가이드",
      "dl.desc": "편집 프로그램(프리미어·캡컷·미리캔버스)에 얹어 쓰는 1080×1920 투명 PNG입니다. 선택한 플랫폼 기준으로 만들어집니다.",
      "dl.btn": "PNG 내려받기",
      "info.title": "안전영역, 숫자로 보기",
      "info.lead": "플랫폼이 공개한 기준은 대부분 '광고'용이지만, 유기적(일반) 게시물도 같은 버튼·계정명·설명을 같은 자리에 그립니다. 그래서 광고 기준을 지키는 쪽이 안전합니다. 아래 수치는 1080×1920 프레임 기준입니다.",
      "info.b1t": "유튜브 쇼츠",
      "info.b1": "위 288 · 아래 672 · 왼쪽 48 · 오른쪽 192 → 안전 박스 840×960. 오른쪽이 네 배 넓은 이유는 좋아요·댓글·공유·리믹스 버튼이 세로로 서 있기 때문입니다. 안전 박스의 중심은 화면 중심(x=540)이 아니라 x=468입니다.",
      "info.b2t": "인스타 릴스",
      "info.b2": "위 14%(269) · 아래 35%(672) · 좌우 6%(65). 아래쪽이 큰 것은 계정명·본문·오디오가 몰려 있어서입니다. 릴스는 액션 버튼이 설명 영역 위로 솟아 있어 안전영역이 ㄴ자 모양이 됩니다.",
      "info.b3t": "틱톡",
      "info.b3": "위 240 · 아래 660 · 좌우 120. 오른쪽 아래에는 버튼 열(약 300px 폭, y 840부터)이 한 번 더 겹칩니다. 캡션이 길수록 아래 여백이 더 올라옵니다.",
      "info.how": "대본으로 길이를 계산하는 법",
      "info.how1": "한국어: 공백을 뺀 글자수 ÷ 1초당 글자수(보통 4.5~5.5자). 영어: 단어수 ÷ WPM × 60.",
      "info.how2": "쉼·호흡·자막 전환에 계산값의 약 10%를 더합니다.",
      "info.how3": "목표 길이를 넘으면 초과 초수 × 초당 글자수만큼 대본을 덜어냅니다. 도구가 줄일 글자수를 알려줍니다.",
      "info.faqTitle": "자주 묻는 질문",
      "faq.q1": "안전영역 밖에는 아무것도 두면 안 되나요?",
      "faq.a1": "배경·제품·움직임은 화면 끝까지 채워도 됩니다. 시청자가 반드시 읽거나 알아봐야 하는 것(자막, 로고, 얼굴, 가격)만 안전영역 안에 두세요.",
      "faq.q2": "셋 다 같은 영상으로 올리려면?",
      "faq.a2": "'3개 공통'을 고르면 위 288 · 아래 672 · 왼쪽 65 · 오른쪽 192(823×960)가 적용됩니다. 세 앱 중 가장 좁은 기준을 합친 값입니다.",
      "faq.q3": "해상도가 1080×1920이 아니면?",
      "faq.a3": "표의 % 값을 그대로 쓰면 됩니다. 4K 세로(2160×3840)는 픽셀을 두 배로 잡으세요. 720×1280이면 0.667을 곱합니다.",
      "faq.q4": "올린 이미지는 어디로 가나요?",
      "faq.a4": "브라우저 메모리에만 남고 서버로 전송되지 않습니다. 새로고침하면 사라집니다.",
      "faq.q5": "수치가 실제 앱과 조금 다른데요?",
      "faq.a5": "기기 비율·앱 버전·캡션 길이에 따라 UI 위치가 조금씩 달라집니다. 공개된 기준은 보수적(안전한 쪽) 값이니, 여유를 조금 더 두는 편이 좋습니다.",
      "info.src": "출처: Google Ads 도움말(세로형 동영상 광고 안전영역), Meta 광고 가이드(릴스 14%·35%·6%), TikTok 인피드 광고 템플릿 기준을 1080×1920으로 환산. 플랫폼이 예고 없이 바꿀 수 있으므로 업로드 전 앱에서 한 번 더 확인하세요. 이 도구는 어느 플랫폼과도 제휴 관계가 없습니다.",
      "offer.title": "편집을 매번 처음부터 하고 있다면",
      "offer.body": "oddoogy는 쇼츠·릴스·틱톡 숏폼 영상을 기획·대본부터 자막·BGM까지 제작합니다. 이 도구에서 확인한 안전영역·길이 기준을 그대로 적용해 15~30초 세로 영상으로 납품합니다. 59,000원부터, 작업일 2~5일입니다.",
      "offer.cta": "크몽에서 제작 의뢰하기 →",
      "footer.line": "혼자 하는 일을 조금 더 빨리.",
      "footer.home": "도구 전체",
      "footer.other": "실수령액 계산기",
      "footer.kmong": "크몽 제작 의뢰",
      "footer.fine": "© 2026 oddoogy tools · 쇼츠·릴스·틱톡 제작을 돕는 무료 도구 모음입니다. 이 사이트는 YouTube, Meta, TikTok과 제휴 관계가 없으며 상표는 각 소유자의 것입니다.",
      /* dynamic */
      "note.shorts": "쇼츠는 오른쪽 버튼 열이 세로로 길어 오른쪽 여백이 192px입니다. 자막은 화면 중심(x=540)이 아니라 안전 박스 중심(x=468)에 맞추세요.",
      "note.reels": "릴스는 아래 35%가 계정명·본문·오디오로 덮입니다. 액션 버튼이 설명 위로 솟아 안전영역이 ㄴ자 모양이 됩니다.",
      "note.tiktok": "틱톡은 오른쪽 아래에 버튼 열(약 300px 폭)이 한 번 더 겹칩니다. 캡션이 길수록 아래 여백은 더 올라옵니다.",
      "note.all": "세 앱에 같은 영상을 올릴 때의 공통값입니다. 가장 좁은 기준을 합쳐 823×960px만 안전합니다.",
      "rate.ko": "{v} 자/초 · {lvl}",
      "rate.en": "{v} WPM · {lvl}",
      "lvl.slow": "느림",
      "lvl.normal": "보통",
      "lvl.fast": "빠름",
      "hint.chars": "{n}자 · {w}어절",
      "hint.words": "{w}단어",
      "r.sub.empty": "대본을 입력하면 계산됩니다",
      "r.sub.ok": "목표 {t}초보다 {d}초 짧습니다 · {extra} 남음",
      "r.sub.long": "목표 {t}초보다 {d}초 깁니다 · 약 {cut} 줄이기",
      "r.fit.short": "{d}초 여유",
      "r.fit.long": "{d}초 초과",
      "r.fit.none": "—",
      "fit.empty": "목표 {t}초를 채우려면 대본을 더 넣으세요.",
      "fit.room": "목표 {t}초에 {d}초 여유가 있습니다. 대본을 {n} 정도 더 넣을 수 있습니다.",
      "fit.over": "목표 {t}초보다 {d}초 깁니다. 대본에서 {n} 정도를 덜어내거나, 말 속도를 {v}까지 올려 보세요.",
      "unit.char": "{n}자",
      "unit.word": "{n}단어",
      "unit.sec": "{n}초",
      "unit.secS": "{n}s",
      "score.msg.0": "항목을 눌러 점검하세요",
      "score.msg.1": "아직 초안 단계입니다. 상위 2개부터 고치세요.",
      "score.msg.2": "기본은 갖췄습니다. 안전영역과 자막 길이를 확인하세요.",
      "score.msg.3": "괜찮습니다. 남은 항목까지 채우면 완성도가 올라갑니다.",
      "score.msg.4": "좋습니다. 업로드 전 폰으로 한 번만 더 보세요.",
      "score.msg.5": "거의 완벽합니다. 첫 1초만 더 다듬으세요.",
      "score.msg.6": "체크리스트 통과. 올릴 준비됐습니다.",
      "toast.copied": "결과를 복사했습니다",
      "toast.link": "링크를 복사했습니다",
      "toast.fail": "복사하지 못했습니다. 직접 선택해 주세요",
      "toast.png": "PNG 가이드를 저장했습니다",
      "toast.shareFail": "공유 창을 열 수 없어 링크를 복사했습니다",
      "copy.head": "oddoogy 숏폼 계산기",
      "copy.platform": "플랫폼",
      "copy.dur": "예상 길이",
      "copy.chars": "대본",
      "copy.rate": "말 속도",
      "copy.safe": "안전영역",
      "copy.hook": "훅 체크"
    },
    en: {
      "brand.tag": "Shorts toolkit",
      "nav.other": "Take-home calculator →",
      "hero.kicker": "Creator tool 01",
      "hero.h1": "Check the <em>safe zone</em><br>before a button covers your caption",
      "hero.lede": "Shorts, Reels and TikTok all use 9:16, but each app covers a different part of the frame. Pick a platform, drop in your own frame, and the unsafe areas appear instantly — then turn your script length into an estimated runtime.",
      "hero.pill1b": "Free",
      "hero.pill1": "· no sign-up",
      "hero.pill2": "base · scales to any ratio",
      "hero.pill3": "your image never leaves the browser",
      "s1.title": "1 · Platform & safe zone",
      "p.shorts": "YouTube Shorts",
      "p.reels": "Instagram Reels",
      "p.tiktok": "TikTok",
      "p.all": "All three",
      "legend.risk": "Covered by the app UI",
      "legend.safe": "Safe zone",
      "btn.upload": "Upload your frame",
      "btn.mock": "UI overlay",
      "t.edge": "Margin",
      "t.top": "Top",
      "t.bottom": "Bottom",
      "t.left": "Left",
      "t.right": "Right",
      "t.box": "Safe box",
      "s2.title": "2 · Script → runtime",
      "s2.scriptLabel": "Paste your script",
      "s2.placeholder": "e.g. Three years with this oven and never cleaned it once. Today it takes ten minutes…",
      "s2.rateLabel": "Speaking pace",
      "s2.targetLabel": "Target length",
      "s3.title": "3 · First-3-second hook checklist",
      "c1.t": "Show the result in the first second",
      "c1.d": "Leading with the finished look keeps people from scrolling.",
      "c2.t": "Say the payoff in one sentence within 3 seconds",
      "c2.d": "A number (\"done in 10 minutes\") holds attention better.",
      "c3.t": "Captions 12 characters a line, two lines max",
      "c3.d": "That is what fits a phone screen in one glance.",
      "c4.t": "Important text sits inside the safe zone",
      "c4.d": "Text in the bottom margin is covered by caption and buttons.",
      "c5.t": "It makes sense with the sound off",
      "c5.d": "A large share of short-form is watched muted.",
      "c6.t": "Ask for one next step in the last second",
      "c6.d": "Follow, save or comment — just one, kept short.",
      "r.label": "Estimated runtime",
      "r.chars": "Characters (no spaces)",
      "r.words": "Words",
      "r.rate": "Speaking pace",
      "r.pause": "With pauses (+10%)",
      "r.target": "Against target",
      "r.bar1": "Target",
      "r.bar2": "Estimate",
      "btn.copy": "Copy result",
      "btn.share": "Share",
      "dl.title": "Safe-zone PNG guide",
      "dl.desc": "A transparent 1080×1920 PNG to drop into Premiere, CapCut or Canva. Generated for the platform you picked.",
      "dl.btn": "Download PNG",
      "info.title": "The numbers behind the safe zone",
      "info.lead": "The figures platforms publish are scoped to ads, but organic posts draw the same buttons, username and caption in the same places — so the ad numbers are the safe choice. Everything below is on a 1080×1920 frame.",
      "info.b1t": "YouTube Shorts",
      "info.b1": "Top 288 · bottom 672 · left 48 · right 192 → an 840×960 box. The right margin is four times the left because like, comment, share and remix buttons run down that side. The box centres on x=468, not the frame centre at 540.",
      "info.b2t": "Instagram Reels",
      "info.b2": "Top 14% (269) · bottom 35% (672) · sides 6% (65). The bottom band is large because username, caption and audio live there, and the action rail reaches above it, making the safe area L-shaped.",
      "info.b3t": "TikTok",
      "info.b3": "Top 240 · bottom 660 · sides 120, plus a button column roughly 300px wide from y=840 down on the right. Longer captions push the bottom margin higher.",
      "info.how": "How the runtime is estimated",
      "info.how1": "Korean: characters (no spaces) ÷ characters spoken per second (usually 4.5–5.5). English: words ÷ WPM × 60.",
      "info.how2": "Add about 10% for pauses, breathing and caption cuts.",
      "info.how3": "Over target? The tool tells you how many characters to cut, or how fast to speak.",
      "info.faqTitle": "FAQ",
      "faq.q1": "Should the margins stay completely empty?",
      "faq.a1": "Background, product and motion can fill the whole frame. Only what a viewer must read or recognise — captions, logo, face, price — needs to sit inside the safe zone.",
      "faq.q2": "One video for all three apps?",
      "faq.a2": "Choose \"All three\" for top 288 · bottom 672 · left 65 · right 192, an 823×960 box — the tightest combination of the three.",
      "faq.q3": "My resolution is not 1080×1920.",
      "faq.a3": "Use the percentage column as-is. For 4K vertical (2160×3840) double the pixels; for 720×1280 multiply by 0.667.",
      "faq.q4": "Where does my uploaded image go?",
      "faq.a4": "It stays in browser memory and is never uploaded. A refresh clears it.",
      "faq.q5": "The numbers differ slightly from my app.",
      "faq.a5": "Interface position shifts with device ratio, app version and caption length. The published numbers are conservative, so leave a little extra room.",
      "info.src": "Sources: Google Ads Help (safe zones for vertical video ads), Meta Ads Guide (Reels 14% / 35% / 6%), TikTok in-feed ad template, converted to 1080×1920. Platforms change without notice — check once in the app before publishing. This tool is not affiliated with any platform.",
      "offer.title": "Starting every edit from scratch?",
      "offer.body": "oddoogy plans, scripts and edits short-form video for Shorts, Reels and TikTok — hook, captions and BGM included — delivered as 15–30s vertical clips against the safe-zone and length numbers this tool gives you. From KRW 59,000, 2–5 working days.",
      "offer.cta": "Order on Kmong →",
      "footer.line": "A little faster at working alone.",
      "footer.home": "All tools",
      "footer.other": "Take-home calculator",
      "footer.kmong": "Order on Kmong",
      "footer.fine": "© 2026 oddoogy tools · Free tools for short-form creators. Not affiliated with YouTube, Meta or TikTok; trademarks belong to their owners.",
      "note.shorts": "Shorts keeps 192px on the right for the button column. Centre captions on the box's centre (x=468), not the frame's (x=540).",
      "note.reels": "Reels covers the bottom 35% with username, caption and audio, and the action rail rises above it, so the safe area is L-shaped.",
      "note.tiktok": "TikTok stacks a ~300px button column over the lower right as well. Longer captions raise the bottom margin further.",
      "note.all": "The shared value for posting one video everywhere: an 823×960 box is safe on all three.",
      "rate.ko": "{v} chars/sec · {lvl}",
      "rate.en": "{v} WPM · {lvl}",
      "lvl.slow": "slow",
      "lvl.normal": "steady",
      "lvl.fast": "fast",
      "hint.chars": "{n} chars · {w} words",
      "hint.words": "{w} words",
      "r.sub.empty": "Type a script to see the estimate",
      "r.sub.ok": "{d}s under your {t}s target · {extra} to spare",
      "r.sub.long": "{d}s over your {t}s target · cut {cut}",
      "r.fit.short": "{d}s spare",
      "r.fit.long": "{d}s over",
      "r.fit.none": "—",
      "fit.empty": "Add a script to fill {t}s.",
      "fit.room": "You have {d}s of room under {t}s — about {n} more.",
      "fit.over": "{d}s over {t}s. Cut about {n}, or raise the pace to {v}.",
      "unit.char": "{n} chars",
      "unit.word": "{n} words",
      "unit.sec": "{n}s",
      "unit.secS": "{n}s",
      "score.msg.0": "tap the items to review",
      "score.msg.1": "Still a draft. Fix the top two first.",
      "score.msg.2": "Basics are there. Check safe zone and caption length.",
      "score.msg.3": "Solid. The rest will lift the finish.",
      "score.msg.4": "Good. Watch it once on your phone before posting.",
      "score.msg.5": "Almost there — polish the first second.",
      "score.msg.6": "Checklist clear. Ready to post.",
      "toast.copied": "Result copied",
      "toast.link": "Link copied",
      "toast.fail": "Couldn't copy — please select it manually",
      "toast.png": "PNG guide saved",
      "toast.shareFail": "Couldn't open share — link copied instead",
      "copy.head": "oddoogy shorts calculator",
      "copy.platform": "Platform",
      "copy.dur": "Estimated runtime",
      "copy.chars": "Script",
      "copy.rate": "Pace",
      "copy.safe": "Safe zone",
      "copy.hook": "Hook score"
    }
  };

  const PLATFORMS = {
    shorts: { top: 288, bottom: 672, left: 48, right: 192 },
    reels: { top: 269, bottom: 672, left: 65, right: 65 },
    tiktok: { top: 240, bottom: 660, left: 120, right: 120 },
    all: { top: 288, bottom: 672, left: 65, right: 192 }
  };

  const W = 1080, H = 1920;
  let lang = "ko";
  let platform = "shorts";
  let target = 30;
  let rate = { ko: 5.0, en: 150 };
  let mockOn = true;
  let objectUrl = null;

  const $ = (id) => document.getElementById(id);
  const T = (key, vars) => {
    let s = (STR[lang] && STR[lang][key]) || STR.ko[key] || key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]); });
    return s;
  };
  const nf = (n, d) => {
    const v = Number(n) || 0;
    return v.toLocaleString(lang === "ko" ? "ko-KR" : "en-US", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  };

  /* ---------------- 상태 <-> URL ---------------- */
  function readState() {
    const q = new URLSearchParams(location.search);
    if (PLATFORMS[q.get("p")]) platform = q.get("p");
    if (q.get("t")) $("script").value = decodeURIComponent(q.get("t")).slice(0, 800);
    if (q.get("g") && [15, 30, 45, 60].includes(+q.get("g"))) target = +q.get("g");
    if (q.get("r")) { const r = parseFloat(q.get("r")); if (r > 0) rate.ko = r; }
    if (q.get("w")) { const w = parseFloat(q.get("w")); if (w > 0) rate.en = w; }
    if (q.get("h")) {
      const bits = q.get("h");
      document.querySelectorAll("[data-check]").forEach((cb, i) => { cb.checked = bits[i] === "1"; });
    }
    if (q.get("m") === "0") mockOn = false;
    if (q.get("l") === "en") lang = "en";
  }
  function writeState() {
    const q = new URLSearchParams();
    q.set("p", platform);
    const txt = $("script").value.trim();
    if (txt) q.set("t", txt.slice(0, 500));
    q.set("g", target);
    q.set("r", rate.ko.toFixed(1));
    q.set("w", String(rate.en));
    const bits = Array.from(document.querySelectorAll("[data-check]")).map((c) => (c.checked ? "1" : "0")).join("");
    if (bits.includes("1")) q.set("h", bits);
    if (!mockOn) q.set("m", "0");
    if (lang === "en") q.set("l", "en");
    try { history.replaceState(null, "", location.pathname + "?" + q.toString()); } catch (e) { /* file:// 등에서는 주소를 고칠 수 없음 */ }
  }

  /* ---------------- 언어 ---------------- */
  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (STR[lang][k] !== undefined) el.innerHTML = STR[lang][k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const k = el.dataset.i18nPh;
      if (STR[lang][k] !== undefined) el.placeholder = STR[lang][k];
    });
    document.querySelectorAll(".lang-switch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.title = lang === "ko"
      ? "숏폼 안전영역 체커 · 대본 길이 계산기 (쇼츠·릴스·틱톡 1080×1920)"
      : "Short-form Safe Zone Checker & Script Length Calculator (Shorts · Reels · TikTok)";
    syncRateMode();
    render();
  }

  /* ---------------- 플랫폼 / 미리보기 ---------------- */
  function setPlatform(p) {
    platform = p;
    document.querySelectorAll("#platformSeg button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.platform === p)));
    const z = PLATFORMS[p];
    $("zoneTop").style.height = (z.top / H * 100) + "%";
    $("zoneBottom").style.height = (z.bottom / H * 100) + "%";
    $("zoneLeft").style.width = (z.left / W * 100) + "%";
    $("zoneRight").style.width = (z.right / W * 100) + "%";
    $("zoneNotch").hidden = p !== "tiktok";

    const box = $("safeBox");
    box.style.top = (z.top / H * 100) + "%";
    box.style.bottom = (z.bottom / H * 100) + "%";
    box.style.left = (z.left / W * 100) + "%";
    box.style.right = (z.right / W * 100) + "%";

    $("tvTop").textContent = z.top; $("tpTop").textContent = (z.top / H * 100).toFixed(1) + "%";
    $("tvBottom").textContent = z.bottom; $("tpBottom").textContent = (z.bottom / H * 100).toFixed(1) + "%";
    $("tvLeft").textContent = z.left; $("tpLeft").textContent = (z.left / W * 100).toFixed(1) + "%";
    $("tvRight").textContent = z.right; $("tpRight").textContent = (z.right / W * 100).toFixed(1) + "%";
    $("safeSize").textContent = (W - z.left - z.right) + " × " + (H - z.top - z.bottom);

    $("platformNote").textContent = T("note." + p);
    $("rPlatform").textContent = T("p." + p);
    writeState();
  }

  /* ---------------- 대본 / 속도 ---------------- */
  const hangul = (s) => (s.match(/[\uac00-\ud7a3]/g) || []).length;
  const isKorean = (s) => hangul(s) > 0;

  function syncRateMode() {
    const txt = $("script").value;
    const koMode = txt.trim() ? isKorean(txt) : lang === "ko";
    const slider = $("rate");
    if (koMode) {
      slider.min = 3; slider.max = 7; slider.step = 0.1; slider.value = rate.ko;
      $("rateHint").textContent = T("rate.ko", { v: rate.ko.toFixed(1), lvl: levelName(rate.ko, 3.5, 6) });
      $("rateValue").textContent = rate.ko.toFixed(1);
    } else {
      slider.min = 110; slider.max = 200; slider.step = 5; slider.value = rate.en;
      $("rateHint").textContent = T("rate.en", { v: String(rate.en), lvl: levelName(rate.en, 130, 175) });
      $("rateValue").textContent = String(rate.en);
    }
  }
  function levelName(v, lo, hi) {
    if (v <= lo) return T("lvl.slow");
    if (v >= hi) return T("lvl.fast");
    return T("lvl.normal");
  }

  function stats() {
    const txt = $("script").value;
    const ko = txt.trim() ? isKorean(txt) : lang === "ko";
    const chars = txt.replace(/\s/g, "").length;
    const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
    const dur = ko ? (rate.ko ? chars / rate.ko : 0) : (rate.en ? words / rate.en * 60 : 0);
    return { txt, ko, chars, words, dur, durPause: dur * 1.1 };
  }

  /* ---------------- 렌더 ---------------- */
  function render() {
    const s = stats();
    $("rChars").textContent = s.ko ? T("unit.char", { n: nf(s.chars) }) : T("unit.word", { n: nf(s.words) });
    $("rWords").textContent = nf(s.words);
    $("rRate").textContent = s.ko ? rate.ko.toFixed(1) + (lang === "ko" ? " 자/초" : " chars/s") : rate.en + " WPM";
    $("rPause").textContent = T("unit.sec", { n: s.durPause.toFixed(1) });
    $("countHint").textContent = s.ko ? T("hint.chars", { n: nf(s.chars), w: nf(s.words) }) : T("hint.words", { w: nf(s.words) });

    const has = s.txt.trim().length > 0;
    if (!has) {
      $("rDuration").textContent = "0.0" + (lang === "ko" ? "초" : "s");
      $("rSub").textContent = T("r.sub.empty");
      $("rFit").textContent = T("r.fit.none");
      $("barEst").style.width = "0%";
      $("barTarget").style.width = "100%";
      $("barEstLabel").textContent = "0.0s";
      $("barTargetLabel").textContent = target + "s";
      $("fitNote").className = "note";
      $("fitNote").innerHTML = T("fit.empty", { t: target });
    } else {
      const d = s.dur;
      $("rDuration").textContent = lang === "ko" ? d.toFixed(1) + "초" : d.toFixed(1) + "s";
      const diff = target - d;
      const unitTxt = s.ko ? T("unit.char", { n: Math.ceil(Math.abs(diff) * rate.ko) }) : T("unit.word", { n: Math.ceil(Math.abs(diff) * rate.en / 60) });
      // 목표 초에 맞추려면 필요한 말 속도 (현재 속도 × 현재 길이 / 목표 길이)
      const paceRaw = Math.max(d, 0.1) > 0 ? (rate.ko * d / target) : rate.ko;
      const paceUp = s.ko ? Math.min(7, Math.max(3, Math.round(paceRaw * 10) / 10)) : Math.min(200, Math.round(rate.en * d / target / 5) * 5);
      if (diff >= 0) {
        $("rSub").textContent = T("r.sub.ok", { t: target, d: diff.toFixed(1), extra: unitTxt });
        $("rFit").textContent = T("r.fit.short", { d: diff.toFixed(1) });
        $("fitNote").className = "note ok";
        $("fitNote").innerHTML = T("fit.room", { t: target, d: diff.toFixed(1), n: unitTxt });
      } else {
        $("rSub").textContent = T("r.sub.long", { t: target, d: Math.abs(diff).toFixed(1), cut: unitTxt });
        $("rFit").textContent = T("r.fit.long", { d: Math.abs(diff).toFixed(1) });
        $("fitNote").className = "note warn";
        $("fitNote").innerHTML = T("fit.over", { t: target, d: Math.abs(diff).toFixed(1), n: unitTxt, v: s.ko ? paceUp + "자/초" : paceUp + " WPM" });
      }
      const max = Math.max(target, d) || 1;
      $("barEst").style.width = Math.max(2, d / max * 100) + "%";
      $("barTarget").style.width = target / max * 100 + "%";
      $("barEstLabel").textContent = d.toFixed(1) + "s";
      $("barTargetLabel").textContent = target + "s";
    }

    const checked = document.querySelectorAll("[data-check]:checked").length;
    $("scoreNum").textContent = checked;
    $("scoreTxt").textContent = "/ 6 · " + T("score.msg." + checked);
    $("scoreMeter").style.width = (checked / 6 * 100) + "%";

    $("platformNote").textContent = T("note." + platform);
    $("rPlatform").textContent = T("p." + platform);
    writeState();
  }

  /* ---------------- PNG ---------------- */
  function downloadPng() {
    const z = PLATFORMS[platform];
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const x = c.getContext("2d");

    x.fillStyle = "rgba(180,69,58,0.34)";
    x.fillRect(0, 0, W, z.top);
    x.fillRect(0, H - z.bottom, W, z.bottom);
    x.fillRect(0, z.top, z.left, H - z.top - z.bottom);
    x.fillRect(W - z.right, z.top, z.right, H - z.top - z.bottom);
    if (platform === "tiktok") x.fillRect(W - 300, 840, 300, H - 840);

    x.strokeStyle = "rgba(255,255,255,0.95)";
    x.lineWidth = 6;
    x.setLineDash([26, 18]);
    x.strokeRect(z.left, z.top, W - z.left - z.right, H - z.top - z.bottom);

    x.setLineDash([]);
    x.fillStyle = "rgba(255,255,255,0.95)";
    x.font = "600 34px 'Noto Sans KR', sans-serif";
    x.fillText("SAFE ZONE · " + T("p." + platform), z.left + 24, z.top + 54);
    x.font = "500 26px 'Noto Sans KR', sans-serif";
    x.fillStyle = "rgba(255,255,255,0.8)";
    x.fillText(W - z.left - z.right + " x " + (H - z.top - z.bottom) + " px", z.left + 24, z.top + 94);
    x.font = "500 24px 'Noto Sans KR', sans-serif";
    x.fillStyle = "rgba(255,255,255,0.55)";
    x.fillText("oddoogy tools", z.left + 24, H - z.bottom - 34);

    c.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "oddoogy-safezone-" + platform + "-1080x1920.png";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast(T("toast.png"));
    }, "image/png");
  }

  /* ---------------- 복사 / 공유 ---------------- */
  function summary() {
    const s = stats();
    const z = PLATFORMS[platform];
    const checked = document.querySelectorAll("[data-check]:checked").length;
    const lines = [
      T("copy.head"),
      T("copy.platform") + ": " + T("p." + platform),
      T("copy.dur") + ": " + (lang === "ko" ? s.dur.toFixed(1) + "초" : s.dur.toFixed(1) + "s") + " (목표 " + target + "s)",
      T("copy.chars") + ": " + (s.ko ? T("unit.char", { n: s.chars }) : T("unit.word", { n: s.words })),
      T("copy.rate") + ": " + (s.ko ? rate.ko.toFixed(1) + " 자/초" : rate.en + " WPM"),
      T("copy.safe") + ": T" + z.top + " B" + z.bottom + " L" + z.left + " R" + z.right,
      T("copy.hook") + ": " + checked + "/6",
      location.href
    ];
    return lines.join("\n");
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch (e2) { return false; }
    }
  }

  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.style.opacity = "1";
    el.style.transform = "translate(-50%,0)";
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.style.opacity = "0"; el.style.transform = "translate(-50%,20px)"; }, 2200);
  }

  /* ---------------- 이벤트 ---------------- */
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    b.addEventListener("click", () => applyLang(b.dataset.lang));
  });
  document.querySelectorAll("#platformSeg button").forEach((b) => {
    b.addEventListener("click", () => setPlatform(b.dataset.platform));
  });
  document.querySelectorAll("#targetSeg button").forEach((b) => {
    b.addEventListener("click", () => {
      target = +b.dataset.target;
      document.querySelectorAll("#targetSeg button").forEach((x) => x.setAttribute("aria-pressed", String(+x.dataset.target === target)));
      render();
    });
  });
  $("script").addEventListener("input", () => { syncRateMode(); render(); });
  $("rate").addEventListener("input", (e) => {
    const v = parseFloat(e.target.value);
    const koMode = $("rate").max <= 7;
    if (koMode) rate.ko = v; else rate.en = v;
    $("rateValue").textContent = koMode ? v.toFixed(1) : String(v);
    $("rateHint").textContent = koMode
      ? T("rate.ko", { v: v.toFixed(1), lvl: levelName(v, 3.5, 6) })
      : T("rate.en", { v: String(v), lvl: levelName(v, 130, 175) });
    render();
  });
  document.querySelectorAll("[data-check]").forEach((cb) => cb.addEventListener("change", render));

  $("btnMock").addEventListener("click", () => {
    mockOn = !mockOn;
    $("uiMock").style.opacity = mockOn ? "1" : "0";
    $("btnMock").setAttribute("aria-pressed", String(mockOn));
    writeState();
  });

  $("imgInput").addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = URL.createObjectURL(f);
    $("userImage").src = objectUrl;
    $("userImage").hidden = false;
  });
  $("btnReset").addEventListener("click", () => {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = null;
    $("userImage").hidden = true;
    $("userImage").removeAttribute("src");
    $("imgInput").value = "";
  });

  $("btnPng").addEventListener("click", downloadPng);
  $("btnCopy").addEventListener("click", async () => {
    const ok = await copyText(summary());
    toast(ok ? T("toast.copied") : T("toast.fail"));
    const b = $("btnCopy");
    b.classList.add("is-done");
    setTimeout(() => b.classList.remove("is-done"), 1400);
  });
  $("btnShare").addEventListener("click", async () => {
    const url = location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, text: T("copy.head") + " · " + T("p." + platform), url });
        return;
      } catch (e) { if (e && e.name === "AbortError") return; }
    }
    const ok = await copyText(url);
    toast(ok ? T("toast.link") : T("toast.shareFail"));
  });

  /* ---------------- 시작 ---------------- */
  readState();
  document.querySelectorAll("#targetSeg button").forEach((x) => x.setAttribute("aria-pressed", String(+x.dataset.target === target)));
  if (!mockOn) { $("uiMock").style.opacity = "0"; $("btnMock").setAttribute("aria-pressed", "false"); }
  setPlatform(platform);
  applyLang(lang);
})();
