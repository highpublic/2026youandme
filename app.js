const dictionaries = {
  ko: {
    'hero.eyebrow': '강남 하이퍼블릭 처음이라면',
    'hero.title': '딱딱한 소개 말고,<br>바로 이해되는<br>유앤미 가이드',
    'hero.text': '하이퍼블릭의 구조, 당일 방문 가능 여부, 혼자 방문, 요금 체계와 주의사항까지 방문 전에 궁금한 내용을 가볍게 정리했습니다.',
    'hero.primary': '당일 상담',
    'hero.secondary': 'FAQ 먼저 보기',
    'hero.badge': '현재 안내 기준',
    'strip.one': '단독 방문 환영',
    'strip.two': '당일 문의 안내',
    'strip.three': '일일 출근 라인업',
    'strip.four': '프라이빗 룸 안내',
    'guide.eyebrow': 'Guide Desk',
    'guide.title': '방문 전에 알아두면 편한 기본 구조',
    'guide.card1.title': '하이퍼블릭이란?',
    'guide.card1.text': '퍼블릭의 빠른 진행과 룸싸롱의 프라이빗함이 결합된 독립 공간 기반의 즉석 선택형 엔터테인먼트입니다.',
    'guide.card2.title': '강남하이퍼블릭 차이',
    'guide.card2.text': '강남 지역 특성상 외모 수준, 서비스 품질, 분위기와 스타일 분화가 더 뚜렷하고 선택 폭이 넓습니다.',
    'guide.card3.title': '혼자 방문도 가능',
    'guide.card3.text': '1:1 매칭 구조라 단독 방문도 부담 없이 가능하며, 당일 상황 확인 후 편하게 안내받을 수 있습니다.',
    'price.eyebrow': 'Price Note',
    'price.title': '최저가 정찰제 기반으로 먼저 확인',
    'price.text': '요금은 일반적으로 주대와 이용 시간 단위 비용으로 구성됩니다. 웹 예약 이벤트나 당일 상황에 따라 안내가 달라질 수 있어, 방문 전 전담 채널 확인을 권장합니다.',
    'price.li1': '방문 인원과 시간대 기준으로 구성 확인',
    'price.li2': '예산에 맞춘 합리적인 선택지 안내',
    'price.li3': '주말·심야 시간대는 사전 문의 권장',
    'price.tile1': '구성 먼저 확인',
    'price.tile2': '예산 맞춤 제안',
    'price.tile3': '당일 상황 반영',
    'lineup.eyebrow': 'Lineup Roll',
    'lineup.title': '당일 분위기에 맞춰 확인하는 라인업',
    'lineup.text': '이미지는 예시이며 실제 출근 현황은 방문 전 문의 기준으로 안내됩니다.',
    'rooms.eyebrow': 'Rooms',
    'rooms.title': '프라이빗하지만 무겁지 않은 공간',
    'rooms.one': '라운지형 룸',
    'rooms.two': '파티형 룸',
    'rooms.three': '프라이빗 룸',
    'bottle.eyebrow': 'Drink Menu',
    'bottle.title': '대표 주류 안내',
    'bottle.text': '현장 재고와 이벤트 구성에 따라 일부 품목은 변경될 수 있습니다.',
    'faq.eyebrow': 'Frequently Asked Questions',
    'faq.title': '자주 묻는 질문',
    'visit.eyebrow': 'Visit',
    'visit.title': '강남 중심에서 편하게 문의하세요',
    'visit.text': '서울 서초구 나루터로 64 기준으로 안내됩니다. 정확한 입장 가능 여부와 예약 상황은 문의 버튼으로 확인해 주세요.',
    'visit.button': '문의 연결'
  },
  zh: {
    'hero.eyebrow': '第一次了解江南 Highpublic',
    'hero.title': '不用复杂说明，也能快速理解的 YOU & ME 指南',
    'hero.text': '这里整理了 Highpublic 的基本结构、当天到访、单人来访、费用体系与注意事项，方便到访前先确认。',
    'hero.primary': '当天咨询',
    'hero.secondary': '先看 FAQ',
    'hero.badge': '当前咨询时间',
    'strip.one': '可单人到访',
    'strip.two': '当天咨询',
    'strip.three': '每日出勤阵容',
    'strip.four': '私密包间说明',
    'guide.eyebrow': 'Guide Desk',
    'guide.title': '到访前先了解的基本结构',
    'guide.card1.title': 'Highpublic 是什么？',
    'guide.card1.text': '它是由 Public 发展而来的上位娱乐形式，结合快速流程与独立包间的私密感。',
    'guide.card2.title': '江南 Highpublic 的特点',
    'guide.card2.text': '由于江南区域特色，外貌水准、服务品质、空间氛围与店铺风格区分更明显。',
    'guide.card3.title': '一个人也可以到访',
    'guide.card3.text': '采用 1:1 匹配结构，单人到访也没有负担，可根据当天情况获得说明。',
    'price.eyebrow': 'Price Note',
    'price.title': '以明码价格为基础先确认',
    'price.text': '费用通常由酒水基础费用与时间单位费用组成。网页预约活动或当天情况可能不同，建议到访前通过专属渠道确认。',
    'price.li1': '按人数与时间段确认构成',
    'price.li2': '按预算提供合适选择',
    'price.li3': '周末与深夜建议提前咨询',
    'price.tile1': '先确认构成',
    'price.tile2': '预算定制建议',
    'price.tile3': '反映当天情况',
    'lineup.eyebrow': 'Lineup Roll',
    'lineup.title': '按当天氛围确认阵容',
    'lineup.text': '图片为示例，实际出勤情况以到访前咨询为准。',
    'rooms.eyebrow': 'Rooms',
    'rooms.title': '私密但不沉重的空间',
    'rooms.one': '休闲包间',
    'rooms.two': '聚会包间',
    'rooms.three': '私密包间',
    'bottle.eyebrow': 'Drink Menu',
    'bottle.title': '代表酒水说明',
    'bottle.text': '根据现场库存与活动构成，部分品项可能变更。',
    'faq.eyebrow': 'Frequently Asked Questions',
    'faq.title': '常见问题',
    'visit.eyebrow': 'Visit',
    'visit.title': '在江南中心轻松咨询',
    'visit.text': '以首尔瑞草区 Naru-teo-ro 64 为基准进行说明。准确入场与预约情况请通过咨询按钮确认。',
    'visit.button': '联系咨询'
  },
  ja: {
    'hero.eyebrow': '江南 Highpublic が初めてなら',
    'hero.title': '堅い説明ではなく、すぐ分かる YOU & ME ガイド',
    'hero.text': 'Highpublic の仕組み、当日訪問、1人利用、料金体系、注意事項まで、訪問前に知りたい内容を分かりやすく整理しました。',
    'hero.primary': '当日相談',
    'hero.secondary': 'FAQを見る',
    'hero.badge': '現在の案内時間',
    'strip.one': '1人訪問可能',
    'strip.two': '当日問い合わせ',
    'strip.three': '当日ラインナップ',
    'strip.four': 'プライベートルーム案内',
    'guide.eyebrow': 'Guide Desk',
    'guide.title': '訪問前に知っておきたい基本構造',
    'guide.card1.title': 'Highpublicとは？',
    'guide.card1.text': 'Public から発展した上位型エンターテインメントで、素早い進行と独立空間のプライベート感を組み合わせた形式です。',
    'guide.card2.title': '江南 Highpublic の違い',
    'guide.card2.text': '江南エリアの特性上、外見レベル、サービス品質、雰囲気、店舗ごとのスタイルの違いがより明確です。',
    'guide.card3.title': '1人でも利用可能',
    'guide.card3.text': '1:1 マッチング構造なので、単独訪問も問題ありません。当日の状況確認後、気軽に案内を受けられます。',
    'price.eyebrow': 'Price Note',
    'price.title': '明確な料金案内を基準に先に確認',
    'price.text': '料金は一般的に酒代と時間単位の利用料金で構成されます。Web予約イベントや当日の状況により変動するため、訪問前の確認をおすすめします。',
    'price.li1': '人数と時間帯に合わせて構成確認',
    'price.li2': '予算に合わせた選択肢を案内',
    'price.li3': '週末・深夜は事前問い合わせ推奨',
    'price.tile1': '構成を先に確認',
    'price.tile2': '予算別提案',
    'price.tile3': '当日状況を反映',
    'lineup.eyebrow': 'Lineup Roll',
    'lineup.title': '当日の雰囲気に合わせて確認するラインナップ',
    'lineup.text': '画像は例であり、実際の出勤状況は訪問前の問い合わせ基準で案内されます。',
    'rooms.eyebrow': 'Rooms',
    'rooms.title': 'プライベートでも重すぎない空間',
    'rooms.one': 'ラウンジ型ルーム',
    'rooms.two': 'パーティー型ルーム',
    'rooms.three': 'プライベートルーム',
    'bottle.eyebrow': 'Drink Menu',
    'bottle.title': '代表酒類案内',
    'bottle.text': '現場在庫とイベント構成により、一部品目は変更される場合があります。',
    'faq.eyebrow': 'Frequently Asked Questions',
    'faq.title': 'よくある質問',
    'visit.eyebrow': 'Visit',
    'visit.title': '江南中心で気軽にお問い合わせください',
    'visit.text': 'ソウル瑞草区ナルトロ64を基準に案内されます。正確な入場可否と予約状況は問い合わせボタンから確認してください。',
    'visit.button': '問い合わせ'
  }
};

const faqData = {
  ko: [
    ['하이퍼블릭이란 정확히 무엇인가요?', '하이퍼블릭은 퍼블릭에서 발전한 상위 형태의 엔터테인먼트로, 독립 공간 기반의 즉석 선택이 핵심입니다. 퍼블릭의 빠른 진행과 룸싸롱의 프라이빗함이 결합된 구조입니다.'],
    ['강남하이퍼블릭과 일반 하이퍼블릭의 차이는?', '강남하이퍼블릭은 강남 지역 특성상 외모 수준, 서비스 품질, 프리미엄 분위기가 한층 강합니다. 업소별 스타일 분화도 더 뚜렷하며, 선택 폭이 넓은 것이 특징입니다.'],
    ['예약 없이 당일 방문 가능한가요?', '당일 문의 후 입장이 가능한 경우가 많습니다. 다만 주말이나 심야 시간대는 사전 문의가 유리하며, 대기 여부를 미리 확인하는 것을 권장합니다.'],
    ['혼자 방문해도 되나요?', '네, 1:1 매칭 구조이므로 단독 방문도 전혀 문제없습니다. 단독 고객 비율도 상당히 높은 편이며, 부담 없이 이용 가능합니다.'],
    ['강남하이퍼블릭 요금 체계는 어떻게 되나요?', '업소마다 다르지만 일반적으로 주대, 즉 테이블 기본 비용과 60분 단위 이용 요금으로 구성됩니다. 웹 예약 이벤트 시 할인이 적용될 수 있으며, 정확한 요금은 전담 채널을 통해 확인 가능합니다.'],
    ['강남하이퍼블릭 이용 시 주의사항은?', '과도한 음주는 자제하시고, 업소 내 규정을 준수해 주세요. 예약 시간을 지키는 것이 원활한 진행에 도움이 되며, 문의 시 정확한 정보를 전달할수록 더 나은 서비스를 받으실 수 있습니다.']
  ],
  zh: [
    ['Highpublic 到底是什么？', 'Highpublic 是从 Public 发展而来的上位娱乐形式，核心是基于独立空间的即时选择。它结合了 Public 的快速流程与包间形式的私密感。'],
    ['江南 Highpublic 和一般 Highpublic 有什么区别？', '江南 Highpublic 因区域特性，在外貌水准、服务质量和氛围上更突出。不同店铺的风格区分也更明显，选择范围更广。'],
    ['没有预约当天可以到访吗？', '很多情况下当天咨询后可以入场。不过周末或深夜时段建议提前咨询，并先确认是否需要等待。'],
    ['一个人也可以去吗？', '可以。因为是 1:1 匹配结构，单独到访完全没有问题，单人顾客比例也较高，可以轻松使用。'],
    ['江南 Highpublic 的费用体系是什么？', '不同店铺会有所不同，但通常由酒水基础费用和 60 分钟单位利用费用组成。网页预约活动可能有优惠，准确费用可通过专属渠道确认。'],
    ['使用江南 Highpublic 时需要注意什么？', '请避免过度饮酒，并遵守店内规定。准时到达有助于顺利进行，咨询时提供准确的信息也能获得更合适的 안내。']
  ],
  ja: [
    ['Highpublicとは正確に何ですか？', 'Highpublic は Public から発展した上位型エンターテインメントで、独立空間を基盤とした即時選択が中心です。Public の速い進行と個室のプライベート感が結合した構造です。'],
    ['江南 Highpublic と一般 Highpublic の違いは？', '江南 Highpublic は地域特性上、外見レベル、サービス品質、プレミアムな雰囲気がより強い傾向です。店舗ごとのスタイル分化も明確で、選択肢が広いことが特徴です。'],
    ['予約なしで当日訪問できますか？', '当日問い合わせ後に入場できる場合が多いです。ただし週末や深夜は事前問い合わせが有利で、待機の有無を先に確認することをおすすめします。'],
    ['1人で訪問しても大丈夫ですか？', 'はい。1:1 マッチング構造のため単独訪問も問題ありません。単独のお客様も比較的多く、気軽に利用できます。'],
    ['江南 Highpublic の料金体系は？', '店舗により異なりますが、一般的には酒代、つまりテーブル基本費用と 60 分単位の利用料金で構成されます。Web予約イベント時は割引が適用される場合があり、正確な料金は専用チャンネルで確認できます。'],
    ['利用時の注意事項は？', '過度な飲酒は控え、店舗内の規定を守ってください。予約時間を守るとスムーズで、問い合わせ時に正確な情報を伝えるほどより良い案内を受けられます。']
  ]
};

const lineup = ['루비27.gif', '민아23.gif', '비니21.gif', '서현26.gif', '슬빈29.gif', '시아24.gif', '아윤20.gif', '예진쿠쿠23.gif', '유아22.gif', '유정26.gif', '이안24.gif', '주민21.gif', '지민25.gif', '채윤27.gif'];
const bottles = [
  ['다이앤', '₩120,000', '다이앤.png'],
  ['윈저 아이스', '₩160,000', '윈저아이스.png'],
  ['스카치블루 21', '₩410,000', '스카치블루21.png'],
  ['글랜피딕 12', '₩300,000', '글랜피딕12.png'],
  ['발베니 12', '₩500,000', '발베니12.png'],
  ['로얄살루트', '₩700,000', '로얄살루트.png'],
  ['모엣샹동', '₩250,000', '모엣샹동.png'],
  ['돔페리뇽', '₩900,000', '돔페리뇽.png'],
  ['죠니블루', '₩550,000', '죠니블루.png'],
  ['골든블루 22', '₩450,000', '골든블루22.png']
];

let currentLang = 'ko';

function applyLanguage(lang) {
  currentLang = lang;
  const dict = dictionaries[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (dict[key]) {
      if (key === 'hero.title') node.innerHTML = dict[key];
      else node.textContent = dict[key];
    }
  });
  document.querySelectorAll('.lang').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.lang === lang);
  });
  renderFaq(lang);
}

function renderFaq(lang) {
  const root = document.getElementById('faqList');
  root.innerHTML = '';
  faqData[lang].forEach(([question, answer], index) => {
    const item = document.createElement('article');
    item.className = `faq-item${index === 0 ? ' is-open' : ''}`;
    item.innerHTML = `
      <button class="faq-question" type="button" aria-expanded="${index === 0}">
        <span>${question}</span><span>${index === 0 ? '-' : '+'}</span>
      </button>
      <div class="faq-answer">${answer}</div>
    `;
    const button = item.querySelector('button');
    button.addEventListener('click', () => {
      const isOpen = item.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(isOpen));
      button.lastElementChild.textContent = isOpen ? '-' : '+';
    });
    root.appendChild(item);
  });
}

function renderLineup() {
  const track = document.getElementById('lineupTrack');
  const doubled = [...lineup, ...lineup];
  track.innerHTML = doubled.map((file) => `
    <figure class="lineup-card"><img src="images/gif/${file}" alt="라인업 이미지 ${file.replace('.gif', '')}"></figure>
  `).join('');
}

function renderBottles() {
  const grid = document.getElementById('bottleGrid');
  grid.innerHTML = bottles.map(([name, price, file]) => `
    <article class="bottle-card">
      <img src="images/alcohol/${file}" alt="${name}">
      <b>${name}</b>
      <span>${price}</span>
    </article>
  `).join('');
}

function updateClock() {
  const target = document.getElementById('clock');
  const now = new Date();
  target.textContent = now.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false });
}

document.querySelectorAll('.lang').forEach((button) => {
  button.addEventListener('click', () => applyLanguage(button.dataset.lang));
});

renderLineup();
renderBottles();
applyLanguage('ko');
updateClock();
setInterval(updateClock, 1000);




