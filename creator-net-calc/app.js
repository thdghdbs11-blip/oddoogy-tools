/* =========================================================
   oddoogy · N잡 실수령액 · 플랫폼 수수료 역산기
   외부 라이브러리·서버 없이 동작하는 단일 스크립트
   ========================================================= */
(function () {
  "use strict";

  /* ---------------- 문구 ---------------- */
  const STR = {
    ko: {
      "brand.tag": "N잡 수익 도구",
      "nav.other": "숏폼 안전영역 체커 →",
      "hero.kicker": "Freelance tool 02",
      "hero.h1": "팔기 전에 알아야 할<br><em>실수령액</em>과 최소 판매가",
      "hero.lede": "크몽·숨고·Fiverr·Upwork는 같은 10만 원이라도 통장에 남는 돈이 다릅니다. 플랫폼 수수료와 3.3% 원천징수, 부가세를 한 번에 반영하고, 목표 금액을 받으려면 얼마에 팔아야 하는지까지 역산합니다.",
      "hero.pill1b": "무료",
      "hero.pill1": "· 회원가입 없음",
      "hero.pill2": "크몽 구간 요율 그대로 계산",
      "hero.pill3": "모든 계산은 브라우저에서",
      "s1.title": "1 · 어디에 팔까",
      "p.direct": "직접 결제",
      "p.custom": "직접 설정",
      "p.customS": "입력",
      "s2.title": "2 · 금액",
      "m.net": "목표 실수령액 → 판매가",
      "m.netS": "역산",
      "m.gross": "판매가 → 실수령액",
      "m.grossS": "계산",
      "sw.withhold": "원천징수 3.3%",
      "sw.withholdD": "사업소득으로 지급될 때 (개인 프리랜서)",
      "sw.vat": "부가세 10% 별도 청구",
      "sw.vatD": "일반과세 사업자·세금계산서 발행 시",
      "sw.fee": "플랫폼 수수료율",
      "sw.feeD": "직접 설정할 때만 사용합니다",
      "s3.title": "3 · 같은 금액, 플랫폼별 실수령",
      "cmp.platform": "플랫폼",
      "cmp.fee": "수수료",
      "cmp.net": "실수령액",
      "cmp.note": "현재 입력한 판매가 기준입니다. 원천징수 설정을 그대로 적용해 비교합니다.",
      "cmp.noteNet": "역산한 판매가 {p}로 각 플랫폼에서 팔았을 때의 실수령액입니다.",
      "s4.title": "4 · 월 목표와 실질 시급",
      "s4.month": "월 목표 실수령액",
      "s4.hours": "건당 작업 시간",
      "s4.hunit": "시간",
      "s4.perJob": "건당 실수령",
      "s4.count": "월 필요 건수",
      "s4.monthHours": "월 필요 작업시간",
      "s4.wage": "실질 시급",
      "r.price": "판매가 (공급가액)",
      "r.vat": "부가세 (그대로 납부)",
      "r.customer": "고객 결제액",
      "r.fee": "플랫폼 수수료",
      "r.withhold": "원천징수 3.3%",
      "r.net": "실수령액",
      "r.barNet": "내 몫",
      "r.barFee": "플랫폼",
      "r.barTax": "세금",
      "btn.copy": "결과 복사",
      "btn.share": "공유",
      "tip.title": "가격 정할 때 체크",
      "tip.1": "수정 횟수와 범위를 먼저 정하면 추가 작업 손실을 막습니다.",
      "tip.2": "70만 원 경계에서는 1원 차이로 구간 요율이 바뀝니다.",
      "tip.3": "원천징수는 5월에 정산되는 선납 세금입니다.",
      "info.title": "수수료는 '몇 %'가 아니라 구조입니다",
      "info.lead": "같은 10만 원을 팔아도 크몽에서는 75,030원, Fiverr에서는 76,700원, 직접 결제에서는 96,700원이 남습니다(개인·원천징수 3.3% 기준). 금액이 커질수록 차이는 더 벌어집니다.",
      "info.b1t": "크몽 — 구간이 내려가는 요율",
      "info.b1": "서비스 이용료 16.4%(70만 원까지) · 9.4%(200만 원까지) · 4.4%(초과분), 결제망 이용료 3.3%, 그 합계의 부가세 10%. 70만 원 이하라면 21.67%가 빠지고, 350만 원 판매는 3,039,650원이 남습니다.",
      "info.b2t": "숨고 — 판매자 0%, 대신 견적 비용",
      "info.b2": "고수에게는 거래 수수료가 없고, 숨고페이 결제 때 고객이 3.5%를 부담합니다. 대신 견적을 보낼 때마다 숨고캐시가 차감되므로, 실제 원가는 '건당 견적 비용 × 성사율'로 봐야 합니다.",
      "info.b3t": "Fiverr · Upwork — 해외 수수료",
      "info.b3": "Fiverr는 판매 금액의 20%를 떼고(구매자는 5.5% 별도), Upwork는 계약별로 0~15%(보통 10%)가 고정됩니다. 해외 소득이라 3.3% 원천징수는 보통 적용되지 않습니다.",
      "info.how": "역산 공식",
      "info.how1": "정액 수수료라면 최소 판매가 = 목표 실수령액 ÷ (1 − 플랫폼 수수료율 − 원천징수율).",
      "info.how2": "크몽처럼 구간 요율이면 판매가가 바뀔 때 요율도 바뀌므로, 목표를 만족하는 값을 반복 계산으로 찾아 100원 단위로 올림합니다.",
      "info.how3": "부가세를 별도 청구하면 고객 결제액은 10% 늘지만, 그 돈은 내 수익이 아니라 납부할 세금이라 실수령액에 넣지 않습니다.",
      "info.faqTitle": "자주 묻는 질문",
      "faq.q1": "크몽 수수료는 20%인가요?",
      "faq.a1": "부가세를 뺀 숫자입니다. 70만 원 이하 판매는 (16.4% + 3.3%) × 1.1 = 21.67%가 실제로 빠집니다. 카테고리에 따라 요율이 달라질 수 있어, 최종 금액은 크몽 [판매 관리 → 수익 관리 → 수익금 계산기]에서 확인하세요.",
      "faq.q2": "3.3% 원천징수는 손해인가요?",
      "faq.a2": "선납 세금입니다. 다음 해 5월 종합소득세 신고에서 정산되고, 실제 세금이 적으면 돌려받습니다. 다만 그때까지 현금이 묶이므로 '지금 통장에 남는 돈'은 줄어듭니다.",
      "faq.q3": "부가세 10%는 어디로 가나요?",
      "faq.a3": "일반과세 사업자가 별도 청구한 부가세는 고객이 내지만 내 수익이 아니라 나중에 납부할 세금입니다. 개인 프리랜서라면 이 항목을 꺼 두세요.",
      "faq.q4": "70만 원에서 뭐가 달라지나요?",
      "faq.a4": "크몽 1구간(16.4%)이 끝나는 지점입니다. 700,000원과 700,100원의 실수령액 차이는 요율이 바뀌어 생기는 계단이 있어, 금액을 정할 때 경계 바로 위는 오히려 손해일 수 있습니다.",
      "faq.q5": "이 계산이 세무 상 정확한가요?",
      "faq.a5": "참고용 추정입니다. 실제 세금은 소득 규모·업종·과세 유형·경비에 따라 달라지므로, 신고 전에는 세무사나 홈택스에서 확인하세요. 이 도구는 세무 조언을 제공하지 않습니다.",
      "info.src": "수수료 출처: 크몽 전문가센터 '판매 수수료 정책'(2024-08-20 게시 · 2026년 확인), 숨고 고객센터 숨고페이 안내, Fiverr 세일러 요율(20%), Upwork 프리랜서 서비스 수수료(0~15%). 플랫폼이 요율을 바꿀 수 있으니 결제 전 실제 안내를 확인하세요. 이 사이트는 해당 플랫폼과 제휴 관계가 없습니다.",
      "offer.title": "정산을 표로 관리하고 싶다면",
      "offer.body": "oddoogy는 크몽·숨고·Fiverr 정산을 한 장에 모으는 구글시트·엑셀 매출 정산 대시보드를 만듭니다. 플랫폼 수수료와 원천징수가 자동으로 빠지고, 목표 달성률 KPI와 월별 차트까지 한 화면에 들어갑니다. 59,000원부터, 작업일 2~5일입니다.",
      "offer.cta": "크몽에서 제작 의뢰하기 →",
      "footer.line": "혼자 하는 일을 조금 더 빨리.",
      "footer.home": "도구 전체",
      "footer.other": "숏폼 안전영역 체커",
      "footer.kmong": "크몽 제작 의뢰",
      "footer.fine": "© 2026 oddoogy tools · 프리랜서·N잡러를 위한 무료 계산 도구. 세무·법률 조언이 아닙니다. 상표는 각 소유자의 것입니다.",
      /* dynamic */
      "note.kmong": "서비스 이용료 16.4%(70만 원까지)·9.4%(200만 원까지)·4.4%(초과분) + 결제망 이용료 3.3% + 그 합계의 부가세 10%. 70만 원 이하라면 21.67%가 빠집니다.",
      "note.soomgo": "고수에게는 거래 수수료가 없습니다. 대신 견적 발송에 숨고캐시가 들고, 숨고페이 결제 때 고객이 3.5%를 부담합니다.",
      "note.fiverr": "판매 금액의 20%가 떨어집니다. 구매자는 5.5%와 소액 주문 수수료를 따로 냅니다. 해외 소득이라 3.3% 원천징수는 보통 없습니다.",
      "note.upwork": "계약마다 0~15% 사이에서 정해지고 계약 시작 시 고정됩니다. 보통 10%로 계산합니다.",
      "note.direct": "플랫폼 수수료가 없는 대신 세금계산서·입금 확인·환불을 직접 처리해야 합니다.",
      "note.custom": "수수료율을 직접 넣어 계산합니다. 결제 대행(PG) 수수료나 카드 수수료를 합쳐 넣어도 됩니다.",
      "amt.gross": "판매가 (고객이 보는 가격)",
      "amt.net": "목표 실수령액 (통장에 남길 금액)",
      "big.gross": "내 통장에 남는 금액",
      "big.net": "필요한 최소 판매가",
      "sub.gross": "고객 결제액 {c} · 실효 수수료율 {r}",
      "sub.netOver": "목표보다 {d} 많습니다 (100원 단위 올림) · 고객 결제액 {c}",
      "sub.netExact": "목표와 같습니다 · 고객 결제액 {c}",
      "fee.detail.kmong": "이용료 {s} + 결제망 {n} + 수수료 부가세 {v}",
      "fee.detail.flat": "판매가의 {p}%",
      "fee.detail.zero": "수수료 없음",
      "unit.won": "₩{n}",
      "unit.count": "{n}건",
      "unit.hours": "{n}시간",
      "unit.month": "{n}개월",
      "vat.on": "부가세 별도 청구 중 · 고객 결제액에 10%가 더해집니다",
      "vat.off": "부가세 미청구 (개인·면세)",
      "withhold.on": "원천징수 3.3% 적용 중",
      "withhold.off": "원천징수 없음 (사업자·해외)",
      "toast.copied": "결과를 복사했습니다",
      "toast.link": "링크를 복사했습니다",
      "toast.fail": "복사하지 못했습니다. 직접 선택해 주세요",
      "copy.head": "oddoogy 실수령액 계산기",
      "copy.platform": "플랫폼",
      "copy.price": "판매가",
      "copy.customer": "고객 결제액",
      "copy.fee": "수수료",
      "copy.tax": "원천징수",
      "copy.net": "실수령액",
      "copy.rate": "실효 수수료율",
      "copy.month": "월 {n}건 · 실질 시급 {w}"
    },
    en: {
      "brand.tag": "Freelance money tools",
      "nav.other": "Safe-zone checker →",
      "hero.kicker": "Freelance tool 02",
      "hero.h1": "Know your <em>take-home</em><br>before you set the price",
      "hero.lede": "The same 100,000 won leaves a different amount in your account on Kmong, Soomgo, Fiverr and Upwork. Add platform fees, 3.3% withholding and VAT in one place — then work backwards from the amount you actually want.",
      "hero.pill1b": "Free",
      "hero.pill1": "· no sign-up",
      "hero.pill2": "Kmong tiered fees, exactly",
      "hero.pill3": "everything runs in your browser",
      "s1.title": "1 · Where you sell",
      "p.direct": "Direct",
      "p.custom": "Custom",
      "p.customS": "enter",
      "s2.title": "2 · Amount",
      "m.net": "Target take-home → price",
      "m.netS": "reverse",
      "m.gross": "Price → take-home",
      "m.grossS": "forward",
      "sw.withhold": "3.3% withholding",
      "sw.withholdD": "When paid as business income (individual)",
      "sw.vat": "Bill 10% VAT separately",
      "sw.vatD": "Registered business issuing invoices",
      "sw.fee": "Platform fee rate",
      "sw.feeD": "Used only for the custom platform",
      "s3.title": "3 · Same price, every platform",
      "cmp.platform": "Platform",
      "cmp.fee": "Fee",
      "cmp.net": "Take-home",
      "cmp.note": "Based on the price above, with your withholding setting applied to each platform.",
      "cmp.noteNet": "Take-home on each platform if you sell at the solved price {p}.",
      "s4.title": "4 · Monthly target & real hourly rate",
      "s4.month": "Monthly take-home target",
      "s4.hours": "Hours per job",
      "s4.hunit": "h",
      "s4.perJob": "Per job",
      "s4.count": "Jobs per month",
      "s4.monthHours": "Hours per month",
      "s4.wage": "Real hourly rate",
      "r.price": "Price (net of VAT)",
      "r.vat": "VAT (owed, not yours)",
      "r.customer": "Customer pays",
      "r.fee": "Platform fee",
      "r.withhold": "Withholding 3.3%",
      "r.net": "Take-home",
      "r.barNet": "Yours",
      "r.barFee": "Platform",
      "r.barTax": "Tax",
      "btn.copy": "Copy result",
      "btn.share": "Share",
      "tip.title": "Before you set a price",
      "tip.1": "Define revision limits first — that is where extra hours go.",
      "tip.2": "At the 700,000 won tier, one won changes the rate.",
      "tip.3": "Withholding is a prepayment settled next May.",
      "info.title": "A fee is a structure, not a percentage",
      "info.lead": "Sell the same 100,000 won and Kmong leaves 75,030, Fiverr leaves 76,700, direct payment leaves 96,700 (individual, 3.3% withholding on). The gap widens as the amount grows.",
      "info.b1t": "Kmong — tiers that fall as you earn",
      "info.b1": "Service fee 16.4% (to 700k), 9.4% (to 2M), 4.4% (above), payment-network fee 3.3%, plus 10% VAT on those fees. Under 700k that is 21.67%; a 3,500,000 sale leaves 3,039,650.",
      "info.b2t": "Soomgo — 0% for the seller, but leads cost",
      "info.b2": "No transaction fee for the provider; the customer pays 3.5% on Soomgo Pay. Quotes cost cache credits, so your real cost is quote spend × conversion rate.",
      "info.b3t": "Fiverr · Upwork — marketplace fees",
      "info.b3": "Fiverr keeps 20% (buyers pay 5.5% more); Upwork fixes a fee per contract between 0% and 15%, usually 10%. Overseas income, so the 3.3% withholding usually does not apply.",
      "info.how": "The reverse formula",
      "info.how1": "Flat fee: minimum price = target take-home ÷ (1 − platform fee − withholding).",
      "info.how2": "With tiers like Kmong, the rate changes as the price changes, so the tool iterates until it finds the matching price and rounds up to 100 won.",
      "info.how3": "Billing VAT raises what the customer pays by 10%, but that money is tax owed, not income, so it stays out of take-home.",
      "info.faqTitle": "FAQ",
      "faq.q1": "Is the Kmong fee 20%?",
      "faq.a1": "That figure excludes VAT. Under 700,000 the real deduction is (16.4% + 3.3%) × 1.1 = 21.67%. Rates vary by category — check Kmong's own revenue calculator for the final number.",
      "faq.q2": "Is 3.3% withholding a loss?",
      "faq.a2": "It is tax paid early. It is settled in the May income-tax filing and refunded if you overpaid — but until then the cash is tied up.",
      "faq.q3": "Where does the 10% VAT go?",
      "faq.a3": "A registered business collects it for the tax office; it is never your revenue. Individual freelancers who don't bill VAT should switch it off.",
      "faq.q4": "Why does 700,000 matter?",
      "faq.a4": "It is where Kmong's first tier ends. The rate steps down (or up) at that line, so pricing just above it can leave you with less than just below.",
      "faq.q5": "Is this tax advice?",
      "faq.a5": "No — it is an estimate. Actual tax depends on income, industry, VAT status and expenses. Confirm with a tax professional before filing.",
      "info.src": "Fee sources: Kmong Expert Center 'Sales fee policy' (published 2024-08-20, checked 2026), Soomgo Help Center (Soomgo Pay), Fiverr seller share (80%), Upwork freelancer service fee (0–15%). Platforms change rates — confirm at checkout. Not affiliated with any platform.",
      "offer.title": "Want the numbers in one sheet?",
      "offer.body": "oddoogy builds a Google Sheets / Excel payout dashboard that pulls Kmong, Soomgo and Fiverr settlements into one view, deducts platform fees and withholding automatically, and shows monthly charts and a target KPI. From KRW 59,000, 2–5 working days.",
      "offer.cta": "Order on Kmong →",
      "footer.line": "A little faster at working alone.",
      "footer.home": "All tools",
      "footer.other": "Safe-zone checker",
      "footer.kmong": "Order on Kmong",
      "footer.fine": "© 2026 oddoogy tools · Free calculators for freelancers and side hustlers. Not tax or legal advice. Trademarks belong to their owners.",
      "note.kmong": "Service fee 16.4% (to 700k) · 9.4% (to 2M) · 4.4% (above), network fee 3.3%, plus 10% VAT on the fees. Under 700k that is 21.67%.",
      "note.soomgo": "No transaction fee for the provider. Quotes cost cache credits and the customer pays 3.5% on Soomgo Pay.",
      "note.fiverr": "Fiverr keeps 20% of the sale. Buyers pay 5.5% plus a small-order fee. Overseas income — 3.3% withholding usually does not apply.",
      "note.upwork": "Set per contract between 0% and 15% and fixed once it starts. 10% is the usual figure.",
      "note.direct": "No platform fee, but invoicing, payment chasing and refunds are on you.",
      "note.custom": "Enter any rate — a payment-gateway or card fee works too.",
      "amt.gross": "Price (what the customer sees)",
      "amt.net": "Target take-home (what lands in your account)",
      "big.gross": "What lands in your account",
      "big.net": "Minimum price you need",
      "sub.gross": "Customer pays {c} · effective fee {r}%",
      "sub.net": "target {t} · customer pays {c}",
      "sub.netOver": "{d} above target (rounded up to 100 won) · customer pays {c}",
      "sub.netExact": "Exactly on target · customer pays {c}",
      "fee.detail.kmong": "service {s} + network {n} + VAT on fees {v}",
      "fee.detail.flat": "{p}% of the price",
      "fee.detail.zero": "no fee",
      "unit.won": "₩{n}",
      "unit.count": "{n} jobs",
      "unit.hours": "{n} h",
      "unit.month": "{n} months",
      "vat.on": "VAT billed separately · customer pays 10% more",
      "vat.off": "No VAT (individual)",
      "withhold.on": "3.3% withholding applied",
      "withhold.off": "No withholding (business or overseas)",
      "toast.copied": "Result copied",
      "toast.link": "Link copied",
      "toast.fail": "Couldn't copy — please select manually",
      "copy.head": "oddoogy take-home calculator",
      "copy.platform": "Platform",
      "copy.price": "Price",
      "copy.customer": "Customer pays",
      "copy.fee": "Platform fee",
      "copy.tax": "Withholding",
      "copy.net": "Take-home",
      "copy.rate": "Effective fee rate",
      "copy.month": "{n} jobs/month · real hourly {w}"
    }
  };

  const PLATFORMS = {
    kmong: { label: "크몽", kind: "kmong" },
    soomgo: { label: "숨고", kind: "flat", pct: 0 },
    fiverr: { label: "Fiverr", kind: "flat", pct: 20 },
    upwork: { label: "Upwork", kind: "flat", pct: 10 },
    direct: { kind: "flat", pct: 0 },
    custom: { kind: "flat", pct: null }
  };
  const WITHHOLD = 0.033;
  const VAT = 0.10;

  let lang = "ko";
  let platform = "kmong";
  let mode = "gross";
  let withHold = true;
  let withVat = false;
  let customPct = 10;

  const $ = (id) => document.getElementById(id);
  const T = (key, vars) => {
    let s = (STR[lang] && STR[lang][key]) || STR.ko[key] || key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]); });
    return s;
  };
  const won = (n) => "₩" + Math.round(n).toLocaleString(lang === "ko" ? "ko-KR" : "en-US");
  const platLabel = (key) => (PLATFORMS[key].label || T("p." + key));
  const pct = (n) => n === 0 ? "0%" : (n * 100).toFixed(n * 100 < 10 ? 1 : 1) + "%";

  /* ---------------- 수수료 엔진 ---------------- */
  function feeOf(price, key) {
    const p = PLATFORMS[key] || PLATFORMS.kmong;
    if (p.kind === "kmong") {
      // 화면에 보이는 금액들이 서로 맞아떨어지도록 항목별로 원 단위 반올림해 합산한다
      const service = Math.round(
        0.164 * Math.min(price, 700000) +
        0.094 * Math.max(0, Math.min(price, 2000000) - 700000) +
        0.044 * Math.max(0, price - 2000000)
      );
      const network = Math.round(price * 0.033);
      const vat = Math.round((service + network) * 0.10);
      return { service, network, vat, total: service + network + vat, ratio: price ? (service + network + vat) / price : 0 };
    }
    const rate = (p.pct === null ? customPct : p.pct) / 100;
    const fee = Math.round(price * rate);
    return { service: fee, network: 0, vat: 0, total: fee, ratio: rate };
  }

  function compute(price) {
    const fee = feeOf(price, platform);
    const vat = withVat ? Math.round(price * VAT) : 0;
    const withhold = withHold ? Math.round(price * WITHHOLD) : 0;
    return {
      price,
      fee,
      vat,
      withhold,
      customer: price + vat,
      net: price - fee.total - withhold,
      effRate: price ? (fee.total + withhold) / price : 0
    };
  }

  function solvePrice(target) {
    if (target <= 0) return 0;
    // 목표를 만족하는 판매가를 이분 탐색으로 찾는다 (수수료가 단조 증가하므로 수렴)
    let lo = 0, hi = Math.max(target * 2, 10000);
    let guard = 0;
    while (compute(hi).net < target && guard++ < 60) hi *= 2;
    for (let i = 0; i < 90; i++) {
      const mid = (lo + hi) / 2;
      if (compute(mid).net < target) lo = mid; else hi = mid;
    }
    return Math.ceil(hi / 100) * 100;
  }

  /* ---------------- 렌더 ---------------- */
  function currentPrice() {
    const input = Math.max(0, parseFloat($("amount").value) || 0);
    return mode === "net" ? solvePrice(input) : input;
  }

  function render() {
    const c = compute(currentPrice());
    const targetNet = Math.max(0, parseFloat($("amount").value) || 0);

    $("rBigLabel").textContent = T(mode === "net" ? "big.net" : "big.gross");
    $("amountLabel").textContent = T(mode === "net" ? "amt.net" : "amt.gross");
    $("rPlatform").textContent = platLabel(platform);

    if (mode === "net") {
      $("rMain").textContent = won(c.price);
      const d = c.net - targetNet;
      $("rSub").textContent = Math.abs(d) < 1
        ? T("sub.netExact", { c: won(c.customer) })
        : T("sub.netOver", { d: won(Math.abs(d)), c: won(c.customer) });
    } else {
      $("rMain").textContent = won(c.net);
      $("rSub").textContent = T("sub.gross", { c: won(c.customer), r: pct(c.effRate) });
    }

    $("vPrice").textContent = won(c.price);
    $("vVat").textContent = won(c.vat);
    $("rowVatSum").style.display = withVat ? "" : "none";
    $("vCustomer").textContent = won(c.customer);
    $("vFee").textContent = "-" + won(c.fee.total);
    $("vWithhold").textContent = withHold ? "-" + won(c.withhold) : "—";
    $("vNet").textContent = won(c.net);

    if (platform === "kmong") {
      $("rFeeDetail").textContent = T("fee.detail.kmong", { s: won(c.fee.service), n: won(c.fee.network), v: won(c.fee.vat) });
    } else if (c.fee.total <= 0) {
      $("rFeeDetail").textContent = T("fee.detail.zero");
    } else {
      $("rFeeDetail").textContent = T("fee.detail.flat", { p: ((c.fee.ratio) * 100).toFixed(c.fee.ratio * 100 % 1 ? 1 : 0) });
    }

    const base = c.price || 1;
    $("barNet").style.width = Math.max(0, Math.min(100, c.net / base * 100)) + "%";
    $("barNetLabel").textContent = pct(c.net / base);
    $("barFee").style.width = Math.max(0, Math.min(100, c.fee.total / base * 100)) + "%";
    $("barFeeLabel").textContent = pct(c.fee.total / base);
    $("barTax").style.width = Math.max(0, Math.min(100, c.withhold / base * 100)) + "%";
    $("barTaxLabel").textContent = pct(c.withhold / base);

    /* 비교 표 */
    const body = $("cmpBody");
    body.innerHTML = "";
    ["kmong", "soomgo", "fiverr", "upwork", "direct"].forEach((key) => {
      const f = feeOf(c.price, key);
      const wnd = withHold ? Math.round(c.price * WITHHOLD) : 0;
      const net = c.price - f.total - wnd;
      const tr = document.createElement("tr");
      if (key === platform) tr.style.background = "var(--green-lt)";
      tr.innerHTML =
        '<td style="font-weight:' + (key === platform ? "700" : "600") + '">' + platLabel(key) + "</td>" +
        '<td style="color:var(--muted)">' + (c.price ? pct(f.ratio) : "—") + "</td>" +
        '<td style="font-weight:650">' + won(net) + "</td>";
      body.appendChild(tr);
    });
    $("cmpNote") && ($("cmpNote").textContent = T(mode === "net" ? "cmp.noteNet" : "cmp.note", { p: won(c.price) }));

    /* 월 목표 */
    const hours = Math.max(0.25, parseFloat($("hours").value) || 1);
    const monthTarget = Math.max(0, parseFloat($("monthTarget").value) || 0);
    const per = c.net;
    const count = per > 0 ? Math.ceil(monthTarget / per) : 0;
    $("perJob").textContent = won(per);
    $("needCount").textContent = per > 0 ? T("unit.count", { n: count.toLocaleString() }) : "—";
    $("monthHours").textContent = per > 0 ? T("unit.hours", { n: (count * hours).toLocaleString() }) : "—";
    $("realWage").textContent = per > 0 ? won(per / hours) : "—";

    $("platformNote").textContent = T("note." + platform);
    writeState();
  }

  /* ---------------- 상태 ---------------- */
  function writeState() {
    const q = new URLSearchParams();
    q.set("p", platform);
    q.set("m", mode);
    q.set("a", String(Math.max(0, parseFloat($("amount").value) || 0)));
    if (!withHold) q.set("w", "0");
    if (withVat) q.set("v", "1");
    if (platform === "custom") q.set("f", String(customPct));
    if (lang === "en") q.set("l", "en");
    try { history.replaceState(null, "", location.pathname + "?" + q.toString()); } catch (e) { /* file:// 등에서는 주소를 고칠 수 없음 */ }
  }
  function readState() {
    const q = new URLSearchParams(location.search);
    if (PLATFORMS[q.get("p")]) platform = q.get("p");
    if (q.get("m") === "net" || q.get("m") === "gross") mode = q.get("m");
    if (q.get("a")) $("amount").value = q.get("a");
    if (q.get("w") === "0") withHold = false;
    if (q.get("v") === "1") withVat = true;
    if (q.get("f")) customPct = Math.max(0, Math.min(80, parseFloat(q.get("f")) || 10));
    if (q.get("l") === "en") lang = "en";
  }

  /* ---------------- 언어 ---------------- */
  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (STR[lang][k] !== undefined) el.innerHTML = STR[lang][k];
    });
    document.querySelectorAll(".lang-switch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.title = lang === "ko"
      ? "N잡 실수령액 계산기 · 크몽·숨고·Fiverr 수수료 역산 (2026)"
      : "Freelance Take-Home & Platform Fee Calculator (Kmong · Fiverr · Upwork)";
    render();
  }

  /* ---------------- 이벤트 ---------------- */
  document.querySelectorAll(".lang-switch button").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));

  document.querySelectorAll("#platformSeg button").forEach((b) => {
    b.addEventListener("click", () => {
      platform = b.dataset.platform;
      document.querySelectorAll("#platformSeg button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.platform === platform)));
      $("rowCustom").hidden = platform !== "custom";
      render();
    });
  });

  document.querySelectorAll("#modeSeg button").forEach((b) => {
    b.addEventListener("click", () => {
      // 모드를 바꾸기 전 값 기준으로 입력값을 옮겨 준다 (판매가 ↔ 실수령액)
      const prev = compute(currentPrice());
      mode = b.dataset.mode;
      document.querySelectorAll("#modeSeg button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.mode === mode)));
      $("amount").value = mode === "net" ? String(Math.round(prev.net)) : String(Math.round(prev.price));
      render();
    });
  });

  $("amount").addEventListener("input", render);
  $("monthTarget").addEventListener("input", render);
  $("hours").addEventListener("input", render);
  $("swWithhold").addEventListener("change", (e) => { withHold = e.target.checked; render(); });
  $("swVat").addEventListener("change", (e) => { withVat = e.target.checked; render(); });
  $("feePct").addEventListener("input", (e) => {
    customPct = Math.max(0, Math.min(80, parseFloat(e.target.value) || 0));
    render();
  });
  document.querySelectorAll("#quickAmts button").forEach((b) => {
    b.addEventListener("click", () => { $("amount").value = b.dataset.amt; render(); });
  });

  /* ---------------- 복사 / 공유 ---------------- */
  function summary() {
    const c = compute(currentPrice());
    const hours = Math.max(0.25, parseFloat($("hours").value) || 1);
    const monthTarget = Math.max(0, parseFloat($("monthTarget").value) || 0);
    const count = c.net > 0 ? Math.ceil(monthTarget / c.net) : 0;
    return [
      T("copy.head"),
      T("copy.platform") + ": " + platLabel(platform),
      T("copy.price") + ": " + won(c.price),
      T("copy.customer") + ": " + won(c.customer) + (withVat ? " (VAT 포함)" : ""),
      T("copy.fee") + ": " + won(c.fee.total),
      T("copy.tax") + ": " + (withHold ? won(c.withhold) : "-"),
      T("copy.net") + ": " + won(c.net),
      T("copy.rate") + ": " + pct(c.effRate),
      T("copy.month", { n: count, w: won(c.net / hours) }),
      location.href
    ].join("\n");
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        const ok = document.execCommand("copy"); ta.remove(); return ok;
      } catch (e2) { return false; }
    }
  }
  function toast(msg) {
    const el = $("toast");
    el.textContent = msg; el.style.opacity = "1"; el.style.transform = "translate(-50%,0)";
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.style.opacity = "0"; el.style.transform = "translate(-50%,20px)"; }, 2200);
  }

  $("btnCopy").addEventListener("click", async () => {
    const ok = await copyText(summary());
    toast(ok ? T("toast.copied") : T("toast.fail"));
    $("btnCopy").classList.add("is-done");
    setTimeout(() => $("btnCopy").classList.remove("is-done"), 1400);
  });
  $("btnShare").addEventListener("click", async () => {
    const url = location.href;
    if (navigator.share) {
      try { await navigator.share({ title: document.title, text: T("copy.head"), url }); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    const ok = await copyText(url);
    toast(ok ? T("toast.link") : T("toast.fail"));
  });

  /* ---------------- 시작 ---------------- */
  readState();
  document.querySelectorAll("#platformSeg button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.platform === platform)));
  document.querySelectorAll("#modeSeg button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.mode === mode)));
  $("swWithhold").checked = withHold;
  $("swVat").checked = withVat;
  $("feePct").value = customPct;
  $("rowCustom").hidden = platform !== "custom";
  applyLang(lang);
})();
