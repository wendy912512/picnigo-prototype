/* PicniGo Prototype V1 — 全部使用假資料（mock data），不串接真實資料庫、登入或金流 */

// ---------- 假資料 ----------
const PACKS = [
  { id: 'winter', name: '暖暖野餐包', tag: '冬季限定', color: '#e07a5f', min: 4, max: 6, price: 449,
    desc: '保暖毯、熱飲組，冬天野餐也不怕冷',
    items: ['大野餐墊（防潮底層）', '刷毛毯 ×3', '保溫壺 2L', '熱飲杯組 ×6', '暖暖包 ×6', '露營燈'] },
  { id: 'party', name: '朋友派對包', color: '#4e9a63', min: 4, max: 6, price: 399,
    desc: '大野餐墊加喇叭，朋友聚會最熱鬧',
    items: ['大野餐墊', '藍牙喇叭', '飛盤', '遮陽傘', '杯盤餐具組 ×6'] },
  { id: 'game', name: '桌遊野餐包', color: '#5b7fb8', min: 3, max: 6, price: 349,
    desc: '防風桌遊配矮桌，邊玩邊吃',
    items: ['防風桌遊 2 款', '矮桌', '靠墊 ×4', '野餐墊'] },
  { id: 'sunset', name: '夕陽音樂包', color: '#f2b84b', min: 2, max: 4, price: 299,
    desc: '折疊椅和露營燈，看夕陽聽音樂',
    items: ['折疊椅 ×4', '露營燈', '藍牙喇叭', '毯子 ×2'] },
  { id: 'duo', name: '兩人輕野餐包', color: '#d4869c', min: 1, max: 2, price: 199,
    desc: '輕巧好帶，適合約會',
    items: ['野餐墊', '提籃', '杯盤組 ×2', '小花瓶'] }
];

// 方案詳細資訊：亮點 + 店家附贈餐點（含在價格內）
const PACK_EXTRA = {
  winter: { highlights: ['刷毛毯＋暖暖包，12 月傍晚也不冷', '2L 保溫壺，熱飲可以喝一整個下午', '附露營燈，日落後也能待'], food: ['熱可可沖泡包 ×6', '暖暖點心盒（餅乾、蜂蜜蛋糕）'] },
  party: { highlights: ['藍牙喇叭＋飛盤，朋友聚會最熱鬧', '遮陽傘，白天也舒適', '6 人份杯盤餐具'], food: ['洋芋片分享桶', '氣泡飲 ×4'] },
  game: { highlights: ['2 款防風桌遊，戶外也能玩', '矮桌＋靠墊，久坐不累', '適合 3–6 人'], food: ['分享餅乾盒', '瓶裝茶 ×4'] },
  sunset: { highlights: ['折疊椅看夕陽最舒服', '露營燈＋喇叭，日落後氣氛好', '適合 2–4 人小聚'], food: ['起司餅乾盤', '氣泡水 ×4'] },
  duo: { highlights: ['輕巧提籃，一個人就拿得動', '附小花瓶，拍照好看', '價格最實惠'], food: ['兩人份小點心盒', '果汁 ×2'] }
};

const DURATIONS = [
  { id: '4h', label: '4 小時', add: 0 },
  { id: '6h', label: '6 小時', add: 100 },
  { id: 'day', label: '全天（10 小時）', add: 200 }
];

const ADDONS = [
  { id: 'pet', group: 'pet', name: '寵物同行模組', price: 79, meta: '寵物專用防水墊、折疊水碗、外出水壺、拾便袋', petOnly: false },
  { id: 'xmas', group: 'pet', name: '毛孩聖誕包', price: 129, meta: '寵物聖誕領巾、聖誕拍照道具、狗狗零食試吃包・12/1–12/25 限量 30 組', petOnly: false },
  { id: 'stroller', group: 'pet', name: '寵物推車', price: 120, meta: '適合小型犬、貓或年長毛孩', petOnly: true },
  { id: 'cocoa', group: 'food', name: '熱可可沖泡組（4 人份）', price: 80, meta: '常溫包裝・直接放進包裡', storage: 'room' },
  { id: 'snack', group: 'food', name: '分享點心盒', price: 120, meta: '餅乾、堅果、小蛋糕・常溫包裝', storage: 'room' },
  { id: 'petsnack', group: 'food', name: '狗狗零食試吃包', price: 45, meta: '合作寵物品牌・常溫包裝', storage: 'room', petOnly: true },
  { id: 'cafebox', group: 'food', name: '合作咖啡廳野餐盒', price: 150, meta: '三明治＋沙拉＋飲料・需冷藏，限門市取件', storage: 'cold', qty: true }
];

PACKS.forEach(p => Object.assign(p, PACK_EXTRA[p.id]));

const PLACES = {
  daan: { name: '大安森林公園', petRule: '寵物需全程牽繩，並自行清理排泄物（示意資料）' },
  huashan: { name: '華山大草原', petRule: '寵物需全程牽繩（示意資料）' },
  dadaocheng: { name: '大稻埕碼頭河濱', petRule: '河濱步道寵物需牽繩，注意自行車道（示意資料）' },
  meiti: { name: '美堤河濱公園', petRule: '寵物需全程牽繩（示意資料）' }
};

const LOCKERS = {
  daan: [
    { id: 'L1', name: '大安森林公園 新生南路側門取件櫃', dist: '公園入口旁', left: 3 },
    { id: 'L2', name: '捷運大安森林公園站 2 號出口取件櫃', dist: '步行 3 分鐘', left: 1 },
    { id: 'L3', name: '捷運信義安和站 4 號出口取件櫃', dist: '步行 12 分鐘', left: 5 }
  ],
  huashan: [
    { id: 'L4', name: '華山大草原 北側取件櫃', dist: '草原旁', left: 2 },
    { id: 'L5', name: '捷運忠孝新生站 1 號出口取件櫃', dist: '步行 5 分鐘', left: 4 }
  ],
  dadaocheng: [
    { id: 'L6', name: '大稻埕碼頭 5 號水門取件櫃', dist: '碼頭旁', left: 2 },
    { id: 'L7', name: '捷運北門站 3 號出口取件櫃', dist: '步行 15 分鐘', left: 6 }
  ],
  meiti: [
    { id: 'L8', name: '美堤河濱公園 入口取件櫃', dist: '公園入口旁', left: 3 },
    { id: 'L9', name: '捷運劍南路站 2 號出口取件櫃', dist: '步行 10 分鐘', left: 2 }
  ]
};

// 宅配服務範圍（示意）
const CITIES = {
  '台北市': ['中正區', '大同區', '中山區', '松山區', '大安區', '萬華區', '信義區', '士林區', '北投區', '內湖區', '南港區', '文山區'],
  '新北市': ['板橋區', '三重區', '中和區', '永和區', '新莊區', '新店區', '土城區', '蘆洲區', '汐止區', '林口區']
};
const fullAddr = () => S.city + S.district + S.address;
const STORE = { name: 'PicniGo 旗艦店（大安店）', addr: '台北市大安區復興南路二段（示意地址）', hours: '10:00–20:00', dist: '距大安森林公園步行 8 分鐘' };
const DELIVERY_FEE = 150;
const DEPOSIT = 300;

const DATES = [
  { id: '1213', label: '12/13（六）', weather: { temp: '18°C', sky: '多雲', rain: '10%' }, sunset: '17:08' },
  { id: '1214', label: '12/14（日）', weather: { temp: '19°C', sky: '晴', rain: '0%' }, sunset: '17:08' },
  { id: '1220', label: '12/20（六）', weather: { temp: '15°C', sky: '晴時多雲・有風', rain: '10%' }, sunset: '17:10' },
  { id: '1227', label: '12/27（六）', weather: { temp: '14°C', sky: '陰', rain: '30%' }, sunset: '17:13' }
];
// 各地點、各日期剩餘可預約組數（示意）；0 = 額滿
const AVAIL = {
  daan: { 1213: 4, 1214: 0, 1220: 6, 1227: 9 },
  huashan: { 1213: 2, 1214: 1, 1220: 5, 1227: 6 },
  dadaocheng: { 1213: 0, 1214: 3, 1220: 8, 1227: 8 },
  meiti: { 1213: 5, 1214: 2, 1220: 0, 1227: 7 }
};
const left = (place, date) => (AVAIL[place] || {})[date];
const availText = n => n === 0 ? '已額滿' : n <= 2 ? `剩 ${n} 組・快滿了` : `剩 ${n} 組`;

const TIMES = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

// ---------- 狀態 ----------
const initialState = () => ({
  people: 2, date: '', time: '', place: '', budget: '',
  pet: false, petType: '狗', petSize: '', diet: [],
  packId: '', duration: '4h', addons: {}, cafeQty: 1,
  method: '', lockerId: '', slot: '', city: '', district: '', address: '', phone: '',
  pay: 'card', agree: false, prefer: '', order: null, direct: false
});
let S = initialState();
let route = 'home';
const navStack = [];

const FLOW_FULL = ['conditions', 'plan', 'pack', 'pickup', 'confirm', 'done'];
// 直接預約（已選好野餐包）時跳過「填寫條件」與「AI 計畫」
const FLOW_DIRECT = ['pack', 'pickup', 'confirm', 'done'];
const FLOW_LABELS = { conditions: '填寫條件', plan: 'AI 計畫', pack: '加購', pickup: '取得方式', confirm: '確認', done: '完成' };
const flow = () => (S.direct ? FLOW_DIRECT : FLOW_FULL);
const FLOW_TITLES = { conditions: '告訴我們你的野餐', plan: 'AI 野餐計畫', pack: '包內容與加購', pickup: '選擇取得方式', confirm: '確認訂單', done: '預約完成' };

// ---------- 工具 ----------
const $ = (s, el = document) => el.querySelector(s);
const view = $('#view');
const fmt = n => 'NT$' + n.toLocaleString('en-US');
const pack = () => PACKS.find(p => p.id === S.packId);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2200);
}

function go(r, opts = {}) {
  H.detail = null;
  if (!opts.back && r !== route) navStack.push(route);
  route = r;
  T.log('view', r);
  if (r === 'orders') loadMyOrders();
  render();
  window.scrollTo(0, 0);
}
function back() {
  T.log('back', route);
  const prev = navStack.pop() || 'home';
  go(prev, { back: true });
}

// 取件時間：野餐開始時間前 10 分鐘開放
function pickupWindow() {
  if (!S.time) return '開始時間前 10 分鐘';
  const [h, m] = S.time.split(':').map(Number);
  const t = h * 60 + m - 10;
  const d = DATES.find(x => x.id === S.date);
  return `${d ? d.label + ' ' : ''}${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')} 起`;
}

// 宅配送達時間：野餐當天、開始前 90～30 分鐘送達
function deliveryWindow() {
  if (!S.time) return '野餐開始前送達';
  const [h, m] = S.time.split(':').map(Number);
  const f = t => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  const t = h * 60 + m;
  const d = DATES.find(x => x.id === S.date);
  return `${d ? d.label + ' ' : ''}${f(t - 90)}–${f(t - 30)}`;
}

function calc() {
  const p = pack();
  if (!p) return { lines: [], total: 0 };
  const lines = [[p.name + '（' + DURATIONS.find(d => d.id === S.duration).label + '）', p.price + DURATIONS.find(d => d.id === S.duration).add]];
  ADDONS.forEach(a => {
    if (S.addons[a.id]) {
      const q = a.qty ? S.cafeQty : 1;
      lines.push([a.name + (a.qty ? ' ×' + q : ''), a.price * q]);
    }
  });
  if (S.method === 'delivery') lines.push(['宅配運費（含收回）', DELIVERY_FEE]);
  const total = lines.reduce((s, l) => s + l[1], 0);
  return { lines, total };
}

// ---------- AI 推薦（規則式模擬） ----------
function recommend() {
  const month = 12; // 原型固定為 12 月
  const budgetTotal = S.budget ? Number(S.budget) * S.people : Infinity;
  const scored = PACKS.map(p => {
    let score = 0; const why = [];
    if (S.prefer === p.id) { score += 2; why.push('你選的情境'); }
    if (S.people >= p.min && S.people <= p.max) { score += 3; why.push(`適合 ${p.min}–${p.max} 人`); }
    else if (S.people > p.max) score -= 3;
    else score -= 1;
    if (p.id === 'winter' && (month === 12 || month <= 2)) { score += 2; why.push('12 月氣溫較低，附保暖用品'); }
    if (S.time && Number(S.time.slice(0, 2)) >= 15 && p.id === 'sunset') { score += 1; why.push('下午出發剛好看夕陽'); }
    const est = p.price + (S.pet ? 79 : 0);
    if (est <= budgetTotal) { score += 1; why.push(`預估 ${fmt(est)}，在預算內`); }
    else { score -= 2; why.push('可能超出預算'); }
    return { p, score, why };
  }).sort((a, b) => b.score - a.score);
  return scored;
}

// AI 建議「自行準備」的項目（不是 PicniGo 提供，不含在訂單內）
function selfPrepList() {
  const n = S.people;
  const list = [
    { t: `主食 ${n} 份`, d: '三明治、飯糰或捲餅，附近便利商店就買得到' },
    { t: '水果 1 盒', d: '超市切好的水果盒最方便，免削皮' },
    { t: `飲用水 ${n} 瓶`, d: '附贈飲品之外，建議每人再帶一瓶水' }
  ];
  if (S.pet) list.push({ t: `${S.petType === '貓' ? '貓咪' : '狗狗'}的飲用水與零食`, d: '水碗已含在寵物同行模組，零食可自備或加購' });
  return list;
}
function carryList(d) {
  const list = ['外套或薄毯（傍晚降溫）', '濕紙巾、面紙', '手機行動電源'];
  if (d && d.weather.rain !== '0%') list.push('折疊傘（降雨機率 ' + d.weather.rain + '）');
  if (S.pet) list.push('牽繩與拾便袋（公園規定）');
  return list;
}

// ---------- 畫面 ----------
const R = {};

// ---------- 首頁（插畫風入口網站版型） ----------
const H = { season: 'winter', mapFilter: 'all', pin: 'daan', search: null, petPin: 'daan' };

// 非野餐包的主題商品（加購品、即將開放、預告）
const EXTRAS = {
  newyear: { name: '跨年夜野餐包', color: '#5b6fa8', status: '即將開放', period: '12/31 限定', people: '4–6 人', price: 499, opens: '12/15 10:00 開放預約',
    desc: '在河濱等跨年煙火：露營燈、倒數燈串、保暖毯一次備齊。',
    highlights: ['倒數燈串＋露營燈，跨年氣氛滿點', '刷毛毯 ×4，深夜也保暖', '限 12/31 18:00–翌日 01:00 租借'],
    items: ['大野餐墊（防潮底層）', '露營燈 ×2', '倒數燈串', '刷毛毯 ×4', '保溫壺 2L'], food: ['熱可可沖泡包 ×4', '跨年小點心盒'] },
  spring: { name: '賞花野餐包', color: '#e9a3b5', status: '預告', period: '3–5 月', people: '2–6 人', price: 399, opens: '2 月中公布開放時間',
    desc: '防潑水野餐墊與拍照道具，賞花季必備。', highlights: ['防潑水墊，春雨後草地也能坐', '拍照道具組', '花季限定配色'],
    items: ['防潑水野餐墊', '拍照道具組', '提籃', '杯盤組 ×4'], food: ['櫻花風味點心盒', '氣泡水 ×4'] },
  summer: { name: '夜野餐包', color: '#3f6fa0', status: '預告', period: '6–8 月', people: '2–6 人', price: 399, opens: '5 月中公布開放時間',
    desc: '傍晚到晚上的夏夜野餐：驅蚊用品與保冷箱。', highlights: ['保冷箱，飲料一直冰涼', '天然驅蚊用品', '露營燈'],
    items: ['野餐墊', '保冷箱', '驅蚊用品組', '露營燈'], food: ['冰茶 ×4', '夏日水果杯 ×2'] },
  autumn: { name: '中秋烤肉包', color: '#c98b3c', status: '預告', period: '9 月', people: '4–8 人', price: 599, opens: '8 月中公布開放時間',
    desc: '中秋烤肉一次搞定：烤肉架、木炭、保暖毯。', highlights: ['烤肉架＋木炭，免自己準備', '保暖毯，賞月不怕冷', '限可烤肉的河濱區域使用'],
    items: ['烤肉架', '木炭 3kg', '夾子與手套', '保暖毯 ×2', '野餐墊'], food: ['柚子 ×2', '月餅禮盒（4 入）'] }
};

// 把野餐包、加購品、預告商品統一成同一種資料格式，給卡片與詳細資訊使用
function info(id) {
  const p = PACKS.find(x => x.id === id);
  if (p) return { id, kind: 'pack', name: p.name, color: p.color, status: '可預約', period: p.tag || '全年供應', people: `${p.min}–${p.max} 人`, price: p.price, unit: '起 / 4 小時', desc: p.desc, highlights: p.highlights, items: p.items, food: p.food };
  const a = ADDONS.find(x => x.id === id);
  if (a) {
    const ex = {
      pet: { color: '#b98e5a', period: '全年供應', desc: '帶毛孩野餐需要的用品一次備齊。', highlights: ['可加在任何一個野餐包', '與人用物品分開清潔、分開存放', '標示「寵物專用」'], items: ['寵物專用防水墊', '折疊水碗', '外出水壺', '拾便袋組'] },
      xmas: { color: '#d4869c', period: '12/1–12/25・限量 30 組', desc: '聖誕節限定的毛孩加購組合，和野餐包一起取件。', highlights: ['聖誕節限定拍照道具', '合作寵物品牌零食', '需搭配任一野餐包'], items: ['寵物聖誕領巾', '聖誕拍照道具組', '狗狗零食試吃包'] }
    }[id];
    return { id, kind: 'addon', name: a.name, status: '加購品', people: '搭配任一野餐包', price: a.price, unit: '/ 組', food: [], ...ex };
  }
  const e = EXTRAS[id];
  return { id, kind: 'soon', unit: '起', ...e };
}

const THEME_CARDS = [
  { season: 'winter', ref: 'winter', note: '冬季限定・4–6 人' },
  { season: 'winter', ref: 'newyear', note: '12/31 限定・露營燈、倒數燈串' },
  { season: 'pet', also: ['winter'], ref: 'xmas', note: '12/1–12/25・限量 30 組' },
  { season: 'pet', ref: 'pet', note: '可加在任何野餐包' },
  { season: 'all', also: ['winter'], ref: 'party', note: '全年供應・4–6 人' },
  { season: 'all', also: ['winter'], ref: 'game', note: '全年供應・3–6 人' },
  { season: 'all', ref: 'sunset', note: '全年供應・2–4 人' },
  { season: 'all', ref: 'duo', note: '全年供應・1–2 人' },
  { season: 'spring', ref: 'spring', note: '3–5 月・防潑水墊、拍照道具' },
  { season: 'summer', ref: 'summer', note: '6–8 月・驅蚊用品、保冷箱' },
  { season: 'autumn', ref: 'autumn', note: '9 月・烤肉架、炭、保暖毯' }
];
const SEASON_TABS = [['winter', '本季推薦'], ['all', '全年情境包'], ['pet', '毛孩'], ['spring', '春'], ['summer', '夏'], ['autumn', '秋']];

const SPOTS = [
  { id: 'meiti', name: '美堤河濱公園', type: 'locker', pet: true, x: 74, y: 16, info: '取件櫃 2 處・剩 5 組', rule: PLACES.meiti.petRule },
  { id: 'huashan', name: '華山大草原', type: 'locker', pet: true, x: 54, y: 40, info: '取件櫃 2 處・剩 6 組', rule: PLACES.huashan.petRule },
  { id: 'dadaocheng', name: '大稻埕碼頭河濱', type: 'locker', pet: true, x: 22, y: 34, info: '取件櫃 2 處・剩 8 組', rule: PLACES.dadaocheng.petRule },
  { id: 'daan', name: '大安森林公園', type: 'locker', pet: true, x: 60, y: 66, info: '取件櫃 3 處・剩 9 組', rule: PLACES.daan.petRule },
  { id: 'store', name: 'PicniGo 旗艦店', type: 'store', pet: false, x: 80, y: 80, info: '營業 10:00–20:00・可現場諮詢、取合作餐點', rule: '' }
];

const NEWS_DETAIL = {
  '12/05': '美堤河濱公園入口新增 2 座取件櫃，可取件、也可歸還，週末野餐更不用排隊。',
  '12/01': '毛孩聖誕包（+NT$129）開放加購，內含寵物聖誕領巾、拍照道具與零食試吃包，12/25 前限量 30 組，預約野餐包時於「加購」步驟加入。',
  '11/28': '冬季暖暖野餐包上架，附 2L 保溫壺、刷毛毯 ×3 與暖暖包，並內附熱可可沖泡包。'
};
const NEWS = [
  ['12/05', '美堤河濱公園新增 2 座取件櫃'],
  ['12/01', '毛孩聖誕包開放加購，限量 30 組'],
  ['11/28', '冬季暖暖野餐包上架，附保溫壺與刷毛毯']
];

// 首頁一般搜尋：依人數篩選野餐包、依地點顯示取件櫃餘量（與 AI 規劃分開）
function searchResults() {
  const q = H.search;
  if (!q) return '';
  const d = DATES.find(x => x.id === q.date);
  const pl = PLACES[q.place];
  const list = PACKS.filter(p => q.people >= p.min && q.people <= p.max);
  const n = q.place && q.date ? left(q.place, q.date) : null;
  const cond = [q.people + ' 人', d ? d.label : '不限日期', pl ? pl.name : '不限地點'].join('・');
  return `
  <section class="h-results band" id="results">
    <div class="h-results-head">
      <div><p class="h-kicker">搜尋結果</p><h2>${cond}</h2>
        <p class="small muted">${list.length ? `找到 ${list.length} 款適合的野餐包` : '沒有剛好符合人數的野餐包'}${n !== null && n > 0 ? `・${pl.name}這天${availText(n)}` : ''}</p></div>
      <button class="link small" data-act="clearSearch">清除搜尋 ✕</button>
    </div>
    ${n === 0 ? `<div class="avail-alert">${icon('rule')}<span><b>${pl.name} ${d.label} 已額滿。</b>可以改選下面其他日期：</span></div>` : ''}
    ${q.place && (n === null || n === 0) ? `<div class="avail-row"><span class="avail-label">${pl.name}各日期剩餘組數</span>${dateChips('searchDate', q.place, q.date)}</div>` : ''}
    ${list.length ? `<div class="h-results-grid">${list.map(p => `
      <article class="h-res" data-act="detail" data-id="${p.id}" role="button" tabindex="0" aria-label="查看${p.name}方案詳情">
        <div class="h-res-img" style="--g:${p.color}">${basketSvg()}</div>
        <div class="h-res-body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="small muted">${p.min}–${p.max} 人・${p.items.length} 件用品・附贈 ${p.food.length} 項點心</div>
          <div class="row between"><span class="price">${fmt(p.price)} <small>起 / 4 小時</small></span>
          <button class="btn small-btn" data-act="detail" data-id="${p.id}" data-book="1">預約</button></div>
        </div>
      </article>`).join('')}</div>`
    : `<div class="h-results-empty"><p>試試調整人數，或讓 AI 幫你組合最適合的方案。</p><button class="btn sun" data-act="quickPlan">${icon('spark')}<span>讓 AI 幫我規劃</span></button></div>`}
  </section>`;
}

// 偽隨機（固定種子），讓每次畫出的樹林都一樣
function seeded(seed) { let h = seed; return () => (h = (h * 1103515245 + 12345) % 2147483648) / 2147483648; }

function tree(x, y, s, kind, c1, c2) {
  if (kind === 'pine') {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-6" width="6" height="14" fill="#8a6a45"/>
      <path d="M0 -62 L20 -26 H10 L26 -6 H-26 L-10 -26 H-20Z" fill="${c1}"/><path d="M0 -62 L20 -26 H10 L26 -6 H0Z" fill="${c2}"/></g>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-14" width="6" height="22" fill="#8a6a45"/>
    <circle cx="0" cy="-34" r="22" fill="${c1}"/><circle cx="-12" cy="-22" r="14" fill="${c1}"/><circle cx="12" cy="-22" r="14" fill="${c2}"/><circle cx="6" cy="-40" r="12" fill="${c2}"/></g>`;
}

function forest(rnd, x0, x1, yBase, n, scale) {
  const greens = [['#5f9e4e', '#4c8a3d'], ['#7bb661', '#66a24f'], ['#3f7d45', '#346b3a'], ['#93c46f', '#7cb25b']];
  let out = '';
  const pts = Array.from({ length: n }, () => ({ x: x0 + rnd() * (x1 - x0), y: yBase + rnd() * 40 })).sort((a, b) => a.y - b.y);
  pts.forEach(p => {
    const g = greens[Math.floor(rnd() * greens.length)];
    out += tree(p.x, p.y, scale * (0.7 + rnd() * 0.6), rnd() > 0.55 ? 'pine' : 'round', g[0], g[1]);
  });
  return out;
}

function person(x, y, shirt, hair, sitting = true) {
  return `<g transform="translate(${x} ${y})">
    ${sitting ? `<rect x="-11" y="-6" width="22" height="10" rx="5" fill="#4b5a7a"/>` : `<rect x="-6" y="-2" width="5" height="18" rx="2" fill="#4b5a7a"/><rect x="1" y="-2" width="5" height="18" rx="2" fill="#4b5a7a"/>`}
    <rect x="-9" y="-28" width="18" height="24" rx="8" fill="${shirt}"/>
    <circle cx="0" cy="-36" r="9" fill="#f3cda6"/>
    <path d="M-9 -38 Q0 -50 9 -38 Q9 -44 0 -46 Q-9 -44 -9 -38Z" fill="${hair}"/></g>`;
}

function dog(x, y) {
  return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="-8" rx="16" ry="9" fill="#c8894f"/><circle cx="15" cy="-18" r="8" fill="#c8894f"/>
    <ellipse cx="19" cy="-24" rx="3" ry="6" fill="#8a5a30" transform="rotate(25 19 -24)"/><circle cx="18" cy="-19" r="1.4" fill="#233021"/>
    <rect x="-12" y="-2" width="4" height="8" fill="#c8894f"/><rect x="6" y="-2" width="4" height="8" fill="#c8894f"/>
    <path d="M-15 -12 q-8 -6 -6 -12" stroke="#c8894f" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
}

function picnic(x, y, pat, people) {
  return `<g transform="translate(${x} ${y})">
    <path d="M-90 0 L60 -14 L110 34 L-50 52Z" fill="url(#${pat})" stroke="#fff" stroke-width="2"/>
    <g transform="translate(10 18)"><rect x="-16" y="-14" width="32" height="20" rx="4" fill="#b07a45"/><path d="M-12 -14 Q0 -32 12 -14" stroke="#7d5530" stroke-width="3" fill="none"/></g>
    <circle cx="-30" cy="30" r="7" fill="#fff"/><circle cx="50" cy="8" r="6" fill="#fff"/>
    ${people}</g>`;
}

function heroSvg() {
  const rnd = seeded(7);
  return `<svg class="hero-art" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <pattern id="gc" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#e07a5f"/><rect width="8" height="16" fill="#fff" opacity=".45"/><rect width="16" height="8" fill="#fff" opacity=".45"/></pattern>
      <pattern id="gy" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#f2b84b"/><rect width="8" height="16" fill="#fff" opacity=".45"/><rect width="16" height="8" fill="#fff" opacity=".45"/></pattern>
    </defs>
    <rect width="1440" height="560" fill="#eef7e4"/>
    <circle cx="1210" cy="96" r="44" fill="#fbd46d"/>
    <g fill="#fff" opacity=".9"><ellipse cx="230" cy="90" rx="70" ry="20"/><ellipse cx="280" cy="76" rx="40" ry="18"/><ellipse cx="1010" cy="70" rx="60" ry="16"/><ellipse cx="1050" cy="60" rx="34" ry="14"/></g>
    <g stroke="#6b7466" stroke-width="2" fill="none" stroke-linecap="round"><path d="M360 140 q6 -6 12 0 q6 -6 12 0"/><path d="M400 120 q5 -5 10 0 q5 -5 10 0"/></g>
    <g transform="translate(1110 170) rotate(-12)"><path d="M0 -26 L18 0 L0 26 L-18 0Z" fill="#e07a5f"/><path d="M0 -26 L0 26 M-18 0 H18" stroke="#fff" stroke-width="2"/><path d="M0 26 C-10 80 30 120 10 190" stroke="#6b7466" stroke-width="1.5" fill="none"/></g>
    <path d="M0 300 Q200 220 420 280 T860 262 T1440 250 V560 H0Z" fill="#d3e8bd"/>
    ${forest(rnd, 0, 420, 250, 16, 0.7)}${forest(rnd, 1020, 1440, 236, 16, 0.7)}
    <path d="M0 372 Q260 300 520 360 T1040 344 T1440 334 V560 H0Z" fill="#b2d88f"/>
    ${forest(rnd, 0, 330, 330, 12, 1)}${forest(rnd, 1110, 1440, 320, 12, 1)}
    <path d="M0 452 Q300 402 640 442 T1440 432 V560 H0Z" fill="#98c96d"/>
    <path d="M1440 392 C1210 420 1040 408 900 452 S600 530 420 560 L560 560 C720 528 940 478 1080 456 S1300 424 1440 420Z" fill="#bfe3ee"/>
    ${forest(rnd, 0, 150, 430, 5, 1.25)}${forest(rnd, 1320, 1440, 420, 4, 1.25)}
    ${picnic(300, 470, 'gc', person(-40, 14, '#4e9a63', '#3a2a20') + person(-2, 4, '#f2b84b', '#233021') + person(70, 20, '#5b7fb8', '#6b4a2a'))}
    ${picnic(1150, 474, 'gy', person(-36, 12, '#e07a5f', '#233021') + person(40, 8, '#4e9a63', '#3a2a20') + dog(96, 40))}
    ${person(560, 520, '#d4869c', '#3a2a20', false)}${dog(610, 528)}
  </svg>`;
}

function treeStrip() {
  const rnd = seeded(21);
  let t = '';
  for (let x = 10; x < 1440; x += 34 + rnd() * 30) t += tree(x, 90, 0.8 + rnd() * 0.6, rnd() > 0.5 ? 'pine' : 'round', '#2f6b45', '#2f6b45');
  return `<svg viewBox="0 0 1440 92" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${t}<rect y="88" width="1440" height="4" fill="#2f6b45"/></svg>`;
}

function mapSvg() {
  return `<svg viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
    <rect width="1000" height="560" rx="28" fill="#f6f9ef"/>
    <g stroke="#e3e9d6" stroke-width="10" fill="none" stroke-linecap="round"><path d="M0 250 H1000"/><path d="M0 420 H1000"/><path d="M420 0 V560"/><path d="M700 0 V560"/><path d="M180 560 L560 120"/></g>
    <path d="M120 0 C180 120 140 220 210 300 S260 460 180 560 L120 560 C190 460 170 360 120 300 S60 120 60 0Z" fill="#bfe3ee"/>
    <path d="M1000 40 C880 60 820 120 760 90 S640 40 600 0 L640 0 C680 30 720 60 780 64 S900 20 1000 10Z" fill="#bfe3ee"/>
    <ellipse cx="600" cy="370" rx="80" ry="50" fill="#b2d88f"/>
    <ellipse cx="540" cy="225" rx="56" ry="30" fill="#b2d88f"/>
    <ellipse cx="760" cy="100" rx="60" ry="22" fill="#b2d88f"/>
    <path d="M160 160 q40 -10 60 30 q-20 40 -60 20Z" fill="#b2d88f"/>
    <text x="96" y="520" font-size="16" fill="#5b8aa0">淡水河</text><text x="880" y="34" font-size="16" fill="#5b8aa0">基隆河</text>
  </svg>`;
}

R.home = () => {
  const cards = THEME_CARDS.filter(c => c.season === H.season || (c.also || []).includes(H.season));
  const spots = SPOTS.filter(s => H.mapFilter === 'all' || (H.mapFilter === 'pet' ? s.pet : s.type === H.mapFilter));
  const sel = SPOTS.find(s => s.id === H.pin) || SPOTS[0];
  return `
  <section class="h-hero">
    ${heroSvg()}
    <div class="h-hero-copy">
      <span class="h-tag">冬季限定・暖暖野餐包上架</span>
      <h1>今天，一起去野餐吧</h1>
      <p>不用買、不用洗。告訴 AI 人數和地點，野餐包、吃什麼、誰帶什麼一次規劃好。</p>
      <form class="h-quick" onsubmit="return false" aria-label="搜尋野餐包">
        <label><span>人數</span><select id="qbPeople">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<option value="${n}" ${n === S.people ? 'selected' : ''}>${n} 人</option>`).join('')}</select></label>
        <label><span>日期</span><select id="qbDate"><option value="">不限日期</option>${DATES.map(d => `<option value="${d.id}" ${S.date === d.id ? 'selected' : ''}>${d.label}</option>`).join('')}</select></label>
        <label><span>地點</span><select id="qbPlace"><option value="">不限地點</option>${Object.entries(PLACES).map(([k, v]) => `<option value="${k}" ${S.place === k ? 'selected' : ''}>${v.name}</option>`).join('')}</select></label>
        <button class="btn" type="button" data-act="quickSearch">${icon('search')}<span>搜尋</span></button>
      </form>
      <div class="h-ai">
        <span class="h-ai-text">不知道怎麼選？</span>
        <button class="btn sun" type="button" data-act="quickPlan">${icon('spark')}<span>讓 AI 幫我規劃整場野餐</span></button>
      </div>
    </div>
  </section>

  ${searchResults()}

  <section class="h-news" aria-label="最新消息">
    <div class="h-news-inner">
      <div class="h-news-title"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 10v4h3l5 4V6L7 10H4z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>最新消息</div>
      <div class="h-ticker">
        <div class="h-ticker-track">
          ${[0, 1].map(k => `<ul ${k ? 'aria-hidden="true"' : ''}>${NEWS.map(n => `<li><span class="h-news-date">${n[0]}</span>${n[1]}</li>`).join('')}</ul>`).join('')}
        </div>
      </div>
      <button class="h-news-more" data-go="news">全部公告 →</button>
    </div>
  </section>

  <section class="h-themes band">
    <div class="h-head center">
      <p class="h-kicker">四季都有野餐的理由</p>
      <h2>本季主題包</h2>
    </div>
    <div class="h-pills" role="tablist">
      ${SEASON_TABS.map(t => `<button class="h-pill ${H.season === t[0] ? 'on' : ''}" data-act="season" data-v="${t[0]}">${t[1]}</button>`).join('')}
    </div>
    <div class="h-legend" aria-hidden="true">
      <span><i class="lg open"></i>可預約</span><span><i class="lg soon"></i>即將開放 / 預告</span><span><i class="lg addon"></i>加購品（需搭配野餐包）</span>
    </div>
    <div class="h-rail-wrap">
      <button class="h-arrow" data-act="rail" data-d="-1" aria-label="上一組" disabled>‹</button>
      <div class="h-rail" id="rail">
        ${cards.map(themeCard).join('')}
      </div>
      <button class="h-arrow" data-act="rail" data-d="1" aria-label="下一組">›</button>
    </div>
  </section>

  <section class="h-map">
    <div class="band">
      <div class="h-head center">
        <p class="h-kicker">取件據點</p>
        <h2>台北野餐地圖，一眼看懂</h2>
      </div>
      <div class="h-pills">
        ${[['all', '全部'], ['locker', '取件櫃'], ['store', '門市'], ['pet', '寵物友善']].map(f => `<button class="h-pill ${H.mapFilter === f[0] ? 'on' : ''}" data-act="mapFilter" data-v="${f[0]}">${f[1]}</button>`).join('')}
      </div>
      <div class="h-map-box">
        <div class="h-map-canvas">
          ${mapSvg()}
          ${spots.map(s => `<button class="h-pin ${s.type} ${H.pin === s.id ? 'on' : ''}" style="left:${s.x}%;top:${s.y}%" data-act="pin" data-v="${s.id}">${s.name}<i>›</i></button>`).join('')}
        </div>
        <aside class="h-map-info">
          <span class="badge ${sel.type === 'store' ? 'sun' : ''}">${sel.type === 'store' ? '門市' : '取件櫃'}</span>
          <h3>${sel.name}</h3>
          <p>${sel.info}</p>
          ${sel.pet ? `<p class="small muted">寵物友善：${sel.rule}</p>` : '<p class="small muted">可取需冷藏的合作咖啡廳野餐盒</p>'}
          ${sel.type === 'store' ? '' : `<button class="btn block" data-act="spotPlan" data-v="${sel.id}">在這裡野餐</button>`}
          <p class="small muted" style="margin-top:10px">地圖為示意，不代表實際位置。</p>
        </aside>
      </div>
    </div>
  </section>

  <section class="h-how band">
    <div class="h-head center"><p class="h-kicker">三步驟</p><h2>怎麼借？</h2></div>
    <div class="h-steps">
      <div><div class="h-ico">${icon('spark')}</div><h3>告訴 AI 你的野餐</h3><p>人數、時間、地點、有沒有帶毛孩，AI 產生野餐計畫和分工清單。</p></div>
      <div><div class="h-ico">${icon('box')}</div><h3>選擇取得方式</h3><p>公園旁取件櫃、旗艦店或宅配到府，加購餐點也在這一步。</p></div>
      <div><div class="h-ico">${icon('qr')}</div><h3>取件、野餐、歸還</h3><p>出示 QR code 取件，用完直接還，不用清洗。</p></div>
    </div>
  </section>

  <section class="h-bottom band">
    <div class="h-pet" data-go="pets" role="button" tabindex="0">
      <div><p class="h-kicker">毛孩專區</p><h3>帶毛孩一起野餐</h3><p>寵物專用墊、水碗、拾便袋一次備齊，和人用物品分開清潔。</p><span class="link">了解寵物同行模組 →</span></div>
      <svg viewBox="0 0 160 110" aria-hidden="true"><ellipse cx="80" cy="100" rx="70" ry="8" fill="#e5d3b8"/>${dog(70, 96).replace('translate(70 96)', 'translate(70 96) scale(2.2)')}</svg>
    </div>
    <div class="h-board">
      <div class="row between"><h3>公告</h3><button class="link small" data-go="news">全部公告 →</button></div>
      <ul>${NEWS.map(n => `<li data-go="news" role="link" tabindex="0"><span>${n[1]}</span><span class="muted">2026/${n[0]}</span></li>`).join('')}</ul>
      <div class="h-quickmenu">
        <button data-go="orders">${icon('list')}<span>我的訂單</span></button>
        <button data-go="help">${icon('rule')}<span>借還規則</span></button>
        <button data-go="events">${icon('star')}<span>季節活動</span></button>
      </div>
    </div>
  </section>
`;
};

// 主題卡：依狀態用不同卡片樣式（可預約／即將開放・預告／加購）；整張卡可點開看詳細方案
function themeCard(c) {
  const d = info(c.ref);
  const kind = d.kind === 'pack' ? 'open' : d.kind;
  const ribbon = { open: '可預約', soon: d.status, addon: '加購品' }[kind];
  const cta = kind === 'open'
    ? `<button class="btn h-card-cta" data-act="detail" data-id="${d.id}" data-book="1">預約</button>`
    : kind === 'addon'
      ? `<button class="btn ghost h-card-cta" data-act="detail" data-id="${d.id}">加購說明</button>`
      : `<button class="btn quiet h-card-cta" data-act="notify">${icon('bell')}<span>開放時通知我</span></button>`;
  return `
    <article class="h-card is-${kind}" data-act="detail" data-id="${d.id}" role="button" tabindex="0" aria-label="查看${d.name}方案詳情">
      <div class="h-card-img" style="--g:${d.color}">
        ${basketSvg()}
        <span class="h-ribbon">${kind === 'soon' ? icon('clock') : ''}${ribbon}</span>
      </div>
      <div class="h-card-body">
        <h3>${d.name}</h3>
        <p>${c.note}</p>
        ${kind === 'soon' ? `<p class="h-card-meta">${d.opens}</p>` : kind === 'addon' ? `<p class="h-card-meta">需搭配任一野餐包加購</p>` : `<p class="h-card-meta open">${d.items.length} 件用品・附贈 ${d.food.length} 項點心</p>`}
        <div class="h-card-foot">
          <span class="price">${kind === 'addon' ? '+' : ''}${fmt(d.price)} <small>${kind === 'addon' ? '/ 組' : '起'}</small></span>
          ${cta}
        </div>
      </div>
    </article>`;
}

// ---------- 方案詳細資訊（彈出視窗，參考旅遊訂房網站：左側詳情、右側預約框） ----------
function detailModal() {
  if (!H.detail) return '';
  const d = info(H.detail.id);
  const sel = (id, opts, cur, ph) => `<select id="${id}">${ph ? `<option value="">${ph}</option>` : ''}${opts.map(o => `<option value="${o[0]}" ${String(cur) === String(o[0]) ? 'selected' : ''}>${o[1]}</option>`).join('')}</select>`;
  const facts = [
    ['適合', d.people], ['期間', d.period],
    d.items ? ['用品', `${d.items.length} 件`] : null,
    d.kind !== 'addon' && d.food ? ['附贈點心', `${d.food.length} 項`] : null,
    d.kind === 'addon' ? ['價格', `+${fmt(d.price)} / 組`] : null
  ].filter(Boolean);
  let side;
  if (d.kind === 'pack' && H.detail.ctx === 'plan') {
    const on = S.packId === d.id;
    side = `
      <div class="dm-book">
        <div class="dm-price"><b>${fmt(d.price)}</b><span>起 / 4 小時・含附贈點心</span></div>
        <button class="btn block" data-act="choosePackClose" data-id="${d.id}">${on ? '✓ 已選擇，回到計畫' : '選這個方案'}</button>
        <p class="dm-hint">選好後按「下一步」就能加購與選擇取件方式。</p>
      </div>`;
  } else if (d.kind === 'pack') {
    side = `
      <div class="dm-book" id="dmBook">
        <div class="dm-price"><b>${fmt(d.price)}</b><span>起 / 4 小時・含附贈點心</span></div>
        <div class="dm-form">
          <label class="dm-wide"><span>野餐地點</span>${sel('bkPlace', Object.entries(PLACES).map(([k, v]) => [k, v.name]), S.place, '請選擇地點')}</label>
          <label class="dm-wide"><span>日期（顯示該地點剩餘組數）</span><select id="bkDate">${bkDateOptions(S.place, S.date)}</select></label>
          <label><span>人數</span>${sel('bkPeople', [1, 2, 3, 4, 5, 6, 7, 8].map(n => [n, n + ' 人']), S.people)}</label>
          <label><span>開始時間</span>${sel('bkTime', TIMES.map(t => [t, t]), S.time, '請選擇時間')}</label>
        </div>
        <div class="dm-err" id="bkErr" role="alert"></div>
        <button class="btn block" data-act="bookDirect" data-id="${d.id}">預約此方案</button>
        <p class="dm-hint">下一步可加購餐點、選擇取件方式。取件櫃會在開始時間前 10 分鐘開放。</p>
      </div>`;
  } else if (d.kind === 'addon') {
    side = '';
  } else {
    side = `
      <div class="dm-book">
        <div class="dm-price"><b>${fmt(d.price)}</b><span>起（預估價格）</span></div>
        <div class="dm-soon">${icon('clock')}<span>${d.opens}</span></div>
        <button class="btn quiet block" data-act="notify">${icon('bell')}<span>開放時通知我</span></button>
      </div>`;
  }
  return `
  <div class="dm-overlay" data-act="closeDetail"></div>
  <div class="dm ${side ? '' : 'narrow'}" role="dialog" aria-modal="true" aria-labelledby="dmTitle">
    <button class="dm-close" data-act="closeDetail" aria-label="關閉">✕</button>
    <div class="dm-hero" style="--g:${d.color}">${basketSvg()}<span class="h-ribbon dm-ribbon is-${d.kind}">${d.status}</span></div>
    <div class="dm-grid ${side ? '' : 'solo'}">
      <div class="dm-main">
        <h2 id="dmTitle">${d.name}</h2>
        <p class="dm-desc">${d.desc}</p>
        <dl class="dm-facts">${facts.map(f => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
        ${d.highlights ? `<h3>方案亮點</h3><ul class="dm-hl">${d.highlights.map(h => `<li>${h}</li>`).join('')}</ul>` : ''}
        ${d.items ? `<h3>${d.kind === 'addon' ? '內容物' : '包內用品'}</h3><ul class="dm-items">${d.items.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}
        ${d.kind !== 'addon' && d.food && d.food.length ? `<h3>店家附贈點心 <span class="tag-inc">已含在價格內</span></h3><ul class="dm-items inc">${d.food.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}
        ${d.kind === 'pack' ? `<h3>租借價格</h3><table class="dm-table">${DURATIONS.map(x => `<tr><td>${x.label}</td><td>${fmt(d.price + x.add)}</td></tr>`).join('')}</table>` : ''}
        <h3>借還須知</h3>
        <ul class="dm-notes">${d.kind === 'addon' ? '<li>此為加購品，需搭配任一野餐包；預約野餐包時可於「加購」步驟選擇</li>' : ''}<li>用完直接歸還，不用清洗</li><li>押金 ${fmt(DEPOSIT)} 預先授權，完整歸還後自動取消</li><li>取件櫃於預約開始時間前 10 分鐘開放取件</li></ul>
      </div>
      ${side ? `<aside class="dm-side">${side}</aside>` : ''}
    </div>
  </div>`;
}

function bkDateOptions(place, cur) {
  if (!place) return `<option value="">請先選擇地點</option>`;
  return `<option value="">請選擇日期</option>` + DATES.map(d => {
    const n = left(place, d.id);
    return `<option value="${d.id}" ${n === 0 ? 'disabled' : ''} ${cur === d.id && n !== 0 ? 'selected' : ''}>${d.label}｜${availText(n)}</option>`;
  }).join('');
}

function renderModal() {
  let root = $('#modalRoot');
  if (!root) { root = document.createElement('div'); root.id = 'modalRoot'; document.body.appendChild(root); }
  root.innerHTML = detailModal();
  document.body.classList.toggle('modal-open', !!H.detail);
  const bp = $('#bkPlace');
  if (bp) bp.addEventListener('change', () => { const bd = $('#bkDate'); bd.innerHTML = bkDateOptions(bp.value, bd.value); bd.disabled = !bp.value; });
  if (bp && !bp.value) $('#bkDate').disabled = true;
  if (H.detail && H.detail.book) requestAnimationFrame(() => { const b = $('#dmBook'); if (b && !desk.matches) b.scrollIntoView({ block: 'start' }); });
}

function basketSvg() {
  return `<svg viewBox="0 0 120 80" aria-hidden="true"><ellipse cx="60" cy="72" rx="44" ry="6" fill="rgba(0,0,0,.12)"/>
    <path d="M36 34 Q60 4 84 34" stroke="#7d5530" stroke-width="5" fill="none"/>
    <path d="M24 34 H96 L88 70 H32Z" fill="#c08a52"/><path d="M28 46 H92 M30 58 H90" stroke="#9a6a3a" stroke-width="3"/>
    <path d="M24 34 H96 L94 40 H26Z" fill="#e07a5f"/></svg>`;
}

function icon(k) {
  const p = {
    spark: '<path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/>',
    list: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    rule: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.01"/>',
    star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  }[k];
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
}

// 日期選擇：依地點顯示每天剩餘組數，額滿日期無法點選
function dateChips(act, place, cur) {
  if (!place) return `<div class="date-empty">${icon('rule')}<span>請先選擇野餐地點，就能看到每天還剩幾組可預約。</span></div>`;
  return `<div class="date-chips" id="date" role="radiogroup" aria-label="日期">${DATES.map(d => {
    const n = left(place, d.id);
    const cls = n === 0 ? 'full' : n <= 2 ? 'low' : '';
    return `<button type="button" class="date-chip ${cls} ${cur === d.id ? 'on' : ''}" data-act="${act}" data-v="${d.id}" role="radio" aria-checked="${cur === d.id}" ${n === 0 ? 'disabled' : ''}>
      <b>${d.label}</b><span>${availText(n)}</span></button>`;
  }).join('')}</div>`;
}

R.conditions = () => `
  <h1>告訴我們你的野餐</h1>
  <p class="muted small">AI 會依照你的條件，推薦適合的野餐包和準備清單。</p>

  <div class="field">
    <div class="label">人數</div>
    <div class="stepper">
      <button data-act="people" data-d="-1" aria-label="減少">−</button>
      <span id="peopleVal">${S.people} 人</span>
      <button data-act="people" data-d="1" aria-label="增加">＋</button>
    </div>
  </div>

  <div class="field">
    <label for="place">野餐地點</label>
    <select id="place" data-bind="place">
      <option value="">請選擇地點</option>
      ${Object.entries(PLACES).map(([k, v]) => `<option value="${k}" ${S.place === k ? 'selected' : ''}>${v.name}</option>`).join('')}
    </select>
    <div class="error" id="err-place"></div>
  </div>

  <div class="field">
    <div class="label">日期 <span class="muted small">${S.place ? `・${PLACES[S.place].name}各日期剩餘組數` : ''}</span></div>
    ${dateChips('pickDate', S.place, S.date)}
    <div class="error" id="err-date"></div>
  </div>

  <div class="field">
    <label for="time">出發時間</label>
    <select id="time" data-bind="time">
      <option value="">請選擇時間</option>
      ${TIMES.map(t => `<option ${S.time === t ? 'selected' : ''}>${t}</option>`).join('')}
    </select>
    <div class="error" id="err-time"></div>
  </div>

  <div class="field">
    <div class="label">每人預算</div>
    <div class="chips">
      ${['100', '150', '200', '300'].map(b => `<button class="chip ${S.budget === b ? 'on' : ''}" data-act="budget" data-v="${b}">${b} 元以內</button>`).join('')}
      <button class="chip ${S.budget === '' ? 'on' : ''}" data-act="budget" data-v="">不限</button>
    </div>
  </div>

  <div class="field">
    <div class="switch-row">
      <div><strong>有毛孩同行嗎？</strong><div class="small muted">會推薦寵物用品與寵物友善地點</div></div>
      <label class="switch"><input type="checkbox" id="petToggle" ${S.pet ? 'checked' : ''} aria-label="毛孩同行"><span class="track"></span></label>
    </div>
    ${S.pet ? `
      <div class="sub-panel">
        <div class="small" style="margin-bottom:6px">種類</div>
        <div class="chips" style="margin-bottom:10px">
          ${['狗', '貓', '其他'].map(t => `<button class="chip ${S.petType === t ? 'on' : ''}" data-act="petType" data-v="${t}">${t}</button>`).join('')}
        </div>
        <div class="small" style="margin-bottom:6px">體型</div>
        <div class="chips">
          ${['小型', '中型', '大型'].map(t => `<button class="chip ${S.petSize === t ? 'on' : ''}" data-act="petSize" data-v="${t}">${t}</button>`).join('')}
        </div>
      </div>` : ''}
  </div>

  <div class="field">
    <div class="label">飲食偏好 <span class="muted small">（選填）</span></div>
    <div class="chips">
      ${['素食', '不吃辣', '堅果過敏', '乳製品過敏'].map(t => `<button class="chip ${S.diet.includes(t) ? 'on' : ''}" data-act="diet" data-v="${t}">${t}</button>`).join('')}
    </div>
  </div>

  <button class="btn block" data-act="makePlan">產生 AI 野餐計畫</button>
`;

R.plan = () => {
  if (!R.plan.ready) {
    setTimeout(() => { R.plan.ready = true; if (route === 'plan') render(); }, 1400);
    return `<div class="ai-loading"><div class="dots"><i></i><i></i><i></i></div><div><strong>AI 正在規劃你的野餐…</strong></div><div class="small muted">查詢天氣、挑選野餐包、整理食物清單</div></div>`;
  }
  const d = DATES.find(x => x.id === S.date);
  const pl = PLACES[S.place];
  const rec = recommend().slice(0, 3);
  if (!S.packId) S.packId = rec[0].p.id;
  const cur = pack();
  const foodAddons = ADDONS.filter(a => a.group === 'food' && (!a.petOnly || S.pet));
  return `
    <div class="ai-head">
      <div class="ai-avatar">AI</div>
      <div class="bubble">${d.label} ${S.time} 在<strong>${pl.name}</strong>，${S.people} 人${S.pet ? `加一隻${S.petSize || ''}${S.petType}` : ''}。這天${d.weather.sky}、約 ${d.weather.temp}，我幫你準備了下面這份計畫。</div>
    </div>

    <div class="weather">
      <div><b>${d.weather.temp}</b><span>${d.weather.sky}</span></div>
      <div><b>${d.weather.rain}</b><span>降雨機率</span></div>
      <div><b>${d.sunset}</b><span>日落時間</span></div>
    </div>

    <nav class="plan-nav" aria-label="計畫段落">
      <button data-act="planJump" data-v="sec-pack" class="on">推薦方案</button>
      <button data-act="planJump" data-v="sec-food">餐點與自備</button>
      <button data-act="planJump" data-v="sec-tips">天氣與提醒</button>
    </nav>

    <section class="plan-sec" id="sec-pack">
      <div class="plan-sec-head"><h2>推薦方案</h2><p>AI 依人數、天氣和預算挑出 3 個方案，點選卡片即可選擇。</p></div>
      <div class="plan-cards" role="radiogroup" aria-label="選擇野餐包">
        ${rec.map((r, i) => {
          const on = S.packId === r.p.id;
          return `
          <article class="plan-card ${on ? 'on' : ''}" data-act="choosePack" data-id="${r.p.id}" role="radio" aria-checked="${on}" tabindex="0">
            <div class="plan-card-img" style="--g:${r.p.color}">${basketSvg()}${i === 0 ? '<span class="h-ribbon">AI 最推薦</span>' : ''}<span class="plan-radio" aria-hidden="true"></span></div>
            <div class="plan-card-body">
              <div class="plan-card-title"><h3>${r.p.name}</h3>${r.p.tag ? `<span class="badge coral">${r.p.tag}</span>` : ''}</div>
              <p class="plan-why">${icon('spark')}<span>${r.why.join('・')}</span></p>
              <dl class="plan-spec">
                <div><dt>適合</dt><dd>${r.p.min}–${r.p.max} 人</dd></div>
                <div><dt>包內用品（${r.p.items.length} 件）</dt><dd>${r.p.items.join('、')}</dd></div>
                <div><dt>內附點心</dt><dd>${r.p.food.join('、')}</dd></div>
              </dl>
              <div class="plan-card-foot">
                <span class="price">${fmt(r.p.price)} <small>/ 4 小時</small></span>
                <span class="plan-state">${on ? '✓ 已選擇' : '點選此方案'}</span>
              </div>
            </div>
          </article>`;
        }).join('')}
      </div>
      ${S.pet ? `<div class="note green">偵測到毛孩同行：建議在下一步加入「寵物同行模組」（+${fmt(ADDONS.find(a => a.id === 'pet').price)}）。</div>` : ''}
    </section>

    <section class="plan-sec" id="sec-food">
      <div class="plan-sec-head"><h2>餐點與自備清單</h2><p>以你選的「${cur.name}」為準，下面是 PicniGo 會準備的，以及 AI 建議你自己帶的。</p></div>
      <div class="food-info">
        <div class="fi-col">
          <div class="fi-head">
            <span class="fi-ico ours">${icon('box')}</span>
            <div><h3>PicniGo 會準備</h3><p>內附在野餐包裡，不另收費</p></div>
          </div>
          <ul class="fi-list">${cur.food.map(f => `<li>${f}</li>`).join('')}</ul>
        </div>
        <div class="fi-col">
          <div class="fi-head">
            <span class="fi-ico yours">${icon('list')}</span>
            <div><h3>建議你自己帶</h3><p>PicniGo 不提供，也不包含在訂單內</p></div>
          </div>
          <ul class="fi-list">${selfPrepList().map(f => `<li>${f.t}<small>${f.d}</small></li>`).join('')}</ul>
        </div>
        <p class="fi-note">${icon('rule')}<span>想要更多？下一步「加購」可另外付費加點（${foodAddons.map(a => a.name.replace(/（.*）/, '')).join('、')}，${fmt(Math.min(...foodAddons.map(a => a.price)))} 起）。${S.diet.length ? `已依你的飲食偏好避開：${S.diet.join('、')}。` : ''}</span></p>
      </div>
    </section>

    <section class="plan-sec" id="sec-tips">
      <div class="plan-sec-head"><h2>天氣與提醒</h2></div>
      <div class="tips-grid" style="--cols:${S.pet ? 2 : 3}">
        <div class="card"><strong>天氣</strong><p>${d.weather.sky}，${d.weather.temp}。日落後氣溫會下降，建議 ${d.sunset} 前收拾。</p></div>
        ${S.pet ? `<div class="card"><strong>寵物規定</strong><p>${pl.petRule}</p></div>` : ''}
        <div class="card"><strong>垃圾與歸還</strong><p>野餐包附垃圾袋，請把垃圾帶走；物品不用清洗，直接歸還即可。</p></div>
        <div class="card"><strong>也別忘了帶</strong><p>${carryList(d).join('、')}</p></div>
      </div>
    </section>

    <div class="footer-bar">
      <div class="sum">${cur ? `<b>${cur.name}</b><span>${fmt(cur.price)} 起</span>` : ''}</div>
      <button class="btn" data-act="toPack">下一步</button>
    </div>
  `;
};

R.pack = () => {
  const p = pack();
  const { total } = calc();
  const addon = a => {
    if (a.petOnly && !S.pet) return '';
    const on = !!S.addons[a.id];
    return `
      <div class="addon ${on ? 'on' : ''}" data-act="addon" data-id="${a.id}" role="checkbox" aria-checked="${on}" tabindex="0">
        <span class="check"></span>
        <div class="info">
          <div class="title">${a.name} ${a.storage === 'cold' ? '<span class="badge sun">限門市取件</span>' : ''}</div>
          <div class="meta">${a.meta}</div>
        </div>
        <div class="price">+${fmt(a.price)}</div>
      </div>
      ${a.qty && on ? `<div class="row between small" style="padding:6px 4px 0"><span class="muted">份數</span><span class="qty"><button data-act="cafeQty" data-d="-1">−</button><b>${S.cafeQty}</b><button data-act="cafeQty" data-d="1">＋</button></span></div>` : ''}`;
  };
  return `
    <div class="card pack">
      <div class="gingham" style="--g:${p.color}"></div>
      <div>
        <h3>${p.name}</h3>
        <div class="small muted">${p.desc}</div>
        <div class="price" style="margin-top:4px">${fmt(p.price)} <small>/ 4 小時</small></div>
      </div>
    </div>

    <h2>包裡有什麼</h2>
    <div class="card">
      <ul class="list">${p.items.map(i => `<li><span class="k">✓</span><span>${i}</span></li>`).join('')}</ul>
      <div class="small muted" style="margin-top:6px">每個包都附垃圾袋，並經過清潔消毒（消毒日期：12/10）。</div>
    </div>

    <h2>店家附贈點心 <span class="tag-inc">已含在價格內</span></h2>
    <div class="card">
      <ul class="list">${p.food.map(i => `<li><span class="k">✓</span><span>${i}</span></li>`).join('')}</ul>
    </div>

    <h2>租借時間</h2>
    ${DURATIONS.map(d => `<button class="opt ${S.duration === d.id ? 'on' : ''}" data-act="duration" data-id="${d.id}"><div class="row between"><span class="title">${d.label}</span><span class="meta">${d.add ? '+' + fmt(d.add) : '已含'}</span></div></button>`).join('')}

    <h2>毛孩用品</h2>
    ${ADDONS.filter(a => a.group === 'pet').map(addon).join('')}

    <h2>食物加購</h2>
    ${ADDONS.filter(a => a.group === 'food').map(addon).join('')}

    <div class="footer-bar">
      <div class="sum"><b>${fmt(total)}</b><span>每人約 ${fmt(Math.ceil(total / S.people))}</span></div>
      <button class="btn" data-act="toPickup">下一步</button>
    </div>
  `;
};

R.pickup = () => {
  const lockers = LOCKERS[S.place] || [];
  const hasCold = S.addons.cafebox;
  const m = S.method;
  const { total } = calc();
  return `
    <h1>要怎麼拿到野餐包？</h1>
    <p class="muted small page-sub">選擇取得方式後，系統會依你的野餐開始時間自動安排取件時間。</p>
    <div class="opt-grid method-grid">

    <button class="opt ${m === 'locker' ? 'on' : ''} ${hasCold ? 'disabled' : ''}" data-act="method" data-v="locker">
      <div class="row between"><span class="title">自助取件櫃</span><span class="badge">免運費</span></div>
      <div class="meta">野餐開始前 10 分鐘開櫃，掃 QR code 取件</div>
      ${hasCold ? '<div class="small" style="color:var(--danger);margin-top:4px">你的訂單有需冷藏的野餐盒，取件櫃無法存放</div>' : ''}
    </button>
    <button class="opt ${m === 'store' ? 'on' : ''}" data-act="method" data-v="store">
      <div class="row between"><span class="title">門市取件</span><span class="badge">免運費</span></div>
      <div class="meta">${STORE.name}・營業 ${STORE.hours}</div>
    </button>
    <button class="opt ${m === 'delivery' ? 'on' : ''} ${hasCold ? 'disabled' : ''}" data-act="method" data-v="delivery">
      <div class="row between"><span class="title">宅配到府</span><span class="badge sun">+${fmt(DELIVERY_FEE)}</span></div>
      <div class="meta">野餐當天開始前送達，隔天到府收回</div>
    </button>
    </div>

    ${m === 'locker' ? `
      <h2>選擇取件櫃</h2>
      ${lockers.map(l => `
        <button class="opt ${S.lockerId === l.id ? 'on' : ''}" data-act="locker" data-id="${l.id}">
          <div class="title">${l.name}</div>
          <div class="row between meta"><span>${l.dist}</span><span>剩 ${l.left} 組</span></div>
        </button>`).join('')}` : ''}

    ${m === 'store' ? `
      <h2>門市資訊</h2>
      <div class="card"><strong>${STORE.name}</strong><div class="small muted">${STORE.addr}<br>${STORE.dist}・營業 ${STORE.hours}</div></div>` : ''}

    ${m === 'locker' || m === 'store' ? `
      <h2>取件時間</h2>
      <div class="pickup-time">
        <div class="pt-ico">${icon('clock')}</div>
        <div><strong>${pickupWindow()}</strong>
        <p>${m === 'locker' ? '依你的野餐開始時間（' + S.time + '），取件櫃在開始前 10 分鐘自動開放，不需另選時段。' : '門市會在野餐開始前 10 分鐘備好你的野餐包，營業時間內都能取件。'}</p></div>
      </div>` : ''}

    ${m === 'delivery' ? `
      <h2>送達時間</h2>
      <div class="pickup-time">
        <div class="pt-ico">${icon('clock')}</div>
        <div><strong>${deliveryWindow()} 送達</strong>
        <p>依你的野餐開始時間（${S.time}），會在開始前 30 分鐘送到指定地址，出發前就能拿到。野餐隔天會再預約到府收回。</p></div>
      </div>

      <h2>宅配資訊</h2>
      <div class="field">
        <div class="label">收件地址 <span class="muted small">（目前限台北市、新北市）</span></div>
        <div class="addr-grid">
          <select id="city" data-bind="city" aria-label="縣市"><option value="">選擇縣市</option>${Object.keys(CITIES).map(c => `<option ${S.city === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
          <select id="district" data-bind="district" aria-label="行政區" ${S.city ? '' : 'disabled'}><option value="">${S.city ? '選擇行政區' : '請先選縣市'}</option>${(CITIES[S.city] || []).map(d => `<option ${S.district === d ? 'selected' : ''}>${d}</option>`).join('')}</select>
          <input type="text" id="addr" data-bind="address" value="${esc(S.address)}" placeholder="路名、巷弄、號、樓層" aria-label="詳細地址">
        </div>
      </div>
      <div class="field"><label for="phone">聯絡電話</label><input type="tel" id="phone" data-bind="phone" value="${esc(S.phone)}" placeholder="09xx-xxx-xxx"></div>` : ''}

    <div class="error" id="err-pickup" style="color:var(--danger);font-size:13px;margin-top:8px"></div>

    <div class="footer-bar">
      <div class="sum"><b>${fmt(total)}</b><span>每人約 ${fmt(Math.ceil(total / S.people))}</span></div>
      <button class="btn" data-act="toConfirm">下一步</button>
    </div>
  `;
};

R.confirm = () => {
  const { lines, total } = calc();
  const d = DATES.find(x => x.id === S.date);
  const where = S.method === 'locker' ? LOCKERS[S.place].find(l => l.id === S.lockerId).name
    : S.method === 'store' ? STORE.name : '宅配：' + fullAddr();
  return `
    <h1>確認你的訂單</h1>
    <div class="card stack">
      <div class="row between"><span class="muted">野餐日期</span><span>${d.label} ${S.time}</span></div>
      <div class="row between"><span class="muted">取得方式</span><span style="text-align:right;max-width:65%">${esc(where)}</span></div>
      <div class="row between"><span class="muted">${S.method === 'delivery' ? '送達時間' : '取件時間'}</span><span>${S.method === 'delivery' ? deliveryWindow() : pickupWindow()}</span></div>
    </div>

    <h2>費用明細</h2>
    <div class="card">
      <table class="summary-table">
        ${lines.map(l => `<tr><td>${l[0]}</td><td>${fmt(l[1])}</td></tr>`).join('')}
        <tr class="total"><td>合計</td><td>${fmt(total)}</td></tr>
      </table>
      <div class="small muted" style="margin-top:6px">${S.people} 人平分，每人約 ${fmt(Math.ceil(total / S.people))}</div>
    </div>

    <h2>押金</h2>
    <div class="note">付款時會預先授權押金 ${fmt(DEPOSIT)}，物品完整歸還後自動取消，不會實際扣款。逾時每小時加收 NT$50。</div>

    <h2>付款方式</h2>
    <button class="opt ${S.pay === 'card' ? 'on' : ''}" data-act="pay" data-v="card"><span class="title">信用卡</span><div class="meta">原型模擬，不會真的扣款</div></button>
    <button class="opt ${S.pay === 'linepay' ? 'on' : ''}" data-act="pay" data-v="linepay"><span class="title">LINE Pay</span><div class="meta">原型模擬，不會真的扣款</div></button>

    <label class="row small" style="margin-top:16px;align-items:flex-start">
      <input type="checkbox" id="agree" ${S.agree ? 'checked' : ''} style="margin-top:3px">
      <span>我已閱讀並同意<button class="link" data-go="help">借還規則與損壞賠償說明</button></span>
    </label>
    <div class="error" id="err-agree" style="color:var(--danger);font-size:13px;margin-top:6px"></div>

    <div class="footer-bar">
      <div class="sum"><b>${fmt(total)}</b><span>另預授權押金 ${fmt(DEPOSIT)}</span></div>
      <button class="btn" data-act="pay-now">確認付款</button>
    </div>
  `;
};

function qrSvg(seed) {
  const n = 21; let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => (h = (h * 1103515245 + 12345) >>> 0) / 4294967296;
  let cells = '';
  const finder = (x, y) => (x >= 0 && x < 7 && y >= 0 && y < 7) && (x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4));
  const inFinderZone = (x, y) => (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let on;
    if (inFinderZone(x, y)) on = finder(x < 8 ? x : x - 14, y < 8 ? y : y - 14);
    else on = rnd() > .52;
    if (on) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  return `<svg viewBox="-1 -1 23 23" aria-label="取件 QR code（示意）"><rect x="-1" y="-1" width="23" height="23" fill="#fff"/><g fill="#233021">${cells}</g></svg>`;
}

R.done = () => {
  const o = S.order;
  return `
    <div class="done-hero">
      <div class="ok"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg></div>
      <h1>預約完成！</h1>
      <p class="muted small">${o.date} 野餐愉快</p>
    </div>
    <div class="qr-box">
      ${o.method === 'delivery' ? '<div class="small muted" style="margin-bottom:6px">宅配訂單：收件時出示此 QR code</div>' : '<div class="small muted" style="margin-bottom:6px">取件時出示此 QR code</div>'}
      ${qrSvg(o.no)}
      <div class="code">${o.no}</div>
    </div>
    <div class="card stack" style="margin-top:14px">
      <div class="row between"><span class="muted">野餐包</span><span>${o.pack}</span></div>
      <div class="row between"><span class="muted">取得地點</span><span style="text-align:right;max-width:65%">${esc(o.where)}</span></div>
      ${o.slot ? `<div class="row between"><span class="muted">${o.method === 'delivery' ? '送達時間' : '取件時間'}</span><span>${o.slot}</span></div>` : ''}
      ${o.method === 'delivery' ? `<div class="note green">宅配會在野餐開始前送達，司機抵達前 30 分鐘會先傳簡訊通知你。</div>` : ''}
      <div class="row between"><span class="muted">合計</span><span class="price">${fmt(o.total)}</span></div>
    </div>
    <button class="btn ghost block" style="margin-top:14px" data-act="sharePlan">分享野餐準備清單給朋友</button>
    <button class="btn block" style="margin-top:10px" data-go="orders">查看我的訂單</button>
  `;
};

// ---------- 展示頁（不列入測試任務） ----------
R.events = () => `
  <h1>季節活動</h1>
  <p class="muted small">每一季推出不同的主題包和聯名活動，點卡片可以看完整內容。</p>
  <div class="ev-grid">
    ${['winter', 'xmas', 'newyear', 'spring', 'summer', 'autumn'].map(id => {
      const d = info(id);
      const kind = d.kind === 'pack' ? 'open' : d.kind;
      return `
      <article class="ev-card is-${kind}" data-act="detail" data-id="${id}" role="button" tabindex="0" aria-label="查看${d.name}詳情">
        <div class="ev-img" style="--g:${d.color}">${basketSvg()}<span class="h-ribbon">${kind === 'soon' ? icon('clock') : ''}${kind === 'open' ? '進行中' : d.status}</span></div>
        <div class="ev-body">
          <p class="ev-period">${d.period}</p>
          <h3>${d.name}</h3>
          <p class="ev-desc">${d.desc}</p>
          <ul class="ev-hl">${(d.highlights || []).slice(0, 2).map(h => `<li>${h}</li>`).join('')}</ul>
          <div class="ev-foot">
            <span class="price">${kind === 'addon' ? '+' : ''}${fmt(d.price)} <small>${kind === 'addon' ? '/ 組' : '起'}</small></span>
            <span class="link small">查看詳情 →</span>
          </div>
        </div>
      </article>`;
    }).join('')}
  </div>
`;

R.pets = () => `
  <h1>毛孩專區</h1>
  <p class="muted small">帶毛孩一起野餐，用品我們準備。以下加購品可加在任何一個野餐包。</p>
  <div class="pet-addons">
    ${['pet', 'xmas'].map(id => {
      const d = info(id);
      return `
      <div class="card pet-addon" id="addon-${id}" data-act="detail" data-id="${id}" role="button" tabindex="0" aria-label="查看${d.name}詳情">
        <div class="row between"><h3>${d.name}</h3><span class="price">+${fmt(d.price)} <small>/ 組</small></span></div>
        <p class="small muted">${d.period}</p>
        <ul class="list">${d.items.map(i => `<li><span class="k">✓</span>${i}</li>`).join('')}</ul>
      </div>`;
    }).join('')}
  </div>
  <h2>衛生承諾</h2>
  <div class="note green">寵物用品與人用物品分開清潔、分開存放，並標示「寵物專用」。對寵物過敏的使用者可以放心。</div>
  <h2>寵物友善地點（示意）</h2>
  ${petMap()}
`;

function petMap() {
  const spots = SPOTS.filter(s => s.pet);
  const sel = spots.find(s => s.id === H.petPin) || spots[0];
  return `
  <div class="pet-map">
    <div class="h-map-canvas">
      ${mapSvg()}
      ${spots.map(s => `<button class="h-pin pet ${sel.id === s.id ? 'on' : ''}" style="left:${s.x}%;top:${s.y}%" data-act="petPin" data-v="${s.id}" aria-pressed="${sel.id === s.id}">🐾 ${s.name}</button>`).join('')}
    </div>
    <p class="small muted pet-map-note">地圖為示意，不代表實際位置。點地圖或下方卡片看各地點的寵物規範。</p>
    <div class="pet-spots">${spots.map(s => `
      <div class="pet-spot ${sel.id === s.id ? 'on' : ''}" data-act="petPin" data-v="${s.id}" role="button" tabindex="0" aria-pressed="${sel.id === s.id}">
        <span class="pet-spot-dot" aria-hidden="true">🐾</span>
        <span class="pet-spot-text"><strong>${s.name}</strong><span class="small muted">${s.rule.replace('（示意資料）', '')}</span><span class="small pet-spot-meta">${s.info}</span></span>
        <button class="pet-spot-go" data-act="spotPlan" data-v="${s.id}">在這裡野餐 →</button>
      </div>`).join('')}
    </div>
  </div>`;
}

R.orders = () => {
  const o = S.order;
  return `
    <h1>我的訂單</h1>
    ${o ? `
      <div class="card stack">
        <div class="row between"><strong>${o.pack}</strong><span class="badge">待取件</span></div>
        <div class="small muted">${o.date}・${esc(o.where)}</div>
        <div class="row between"><span class="code" style="font-size:14px">${o.no}</span><span class="price">${fmt(o.total)}</span></div>
        <div class="grid2"><button class="btn ghost" data-act="demo">延長租借</button><button class="btn ghost" data-act="demo">歸還說明</button></div>
      </div>` : `<div class="card center muted">目前還沒有訂單</div>`}
    ${myOrdersHtml()}
    <h2>歷史訂單（示意）</h2>
    <div class="card"><div class="row between"><strong>夕陽音樂包</strong><span class="badge gray">已歸還</span></div><div class="small muted">11/22（六）・華山大草原 北側取件櫃</div></div>
  `;
};

R.news = () => `
  <h1>公告</h1>
  <p class="muted small">PicniGo 最新消息與服務異動。</p>
  <div class="news-list">
    ${NEWS.map((n, i) => `
      <article class="news-item">
        <div class="news-meta"><time>2026/${n[0]}</time>${i === 0 ? '<span class="badge">最新</span>' : ''}</div>
        <h3>${n[1]}</h3>
        <p>${NEWS_DETAIL[n[0]] || ''}</p>
      </article>`).join('')}
  </div>
  <p class="small muted news-help">有借還相關問題嗎？<button class="link small" data-go="help">看服務說明 →</button></p>
`;

R.help = () => `
  <h1>服務說明</h1>
  <details open><summary>怎麼取件？</summary><p>取件櫃：在取件時段內掃描 QR code 開櫃。門市：出示 QR code 給店員。宅配：野餐當天、開始前 30 分鐘送達指定地址。</p></details>
  <details><summary>怎麼歸還？</summary><p>取件櫃訂單可在任一 PicniGo 取件櫃歸還；門市訂單請回門市歸還；宅配訂單會預約到府收回。歸還時請拍照上傳物品狀態。</p></details>
  <details><summary>需要清洗嗎？</summary><p>不用。清潔消毒由 PicniGo 負責，請把垃圾帶走即可。</p></details>
  <details><summary>押金怎麼算？</summary><p>付款時預先授權 NT$300，物品完整歸還後自動取消。逾時每小時加收 NT$50；物品遺失或損壞依物品清單價格賠償。</p></details>
  <details><summary>寵物用品衛生嗎？</summary><p>寵物用品與人用物品分開清潔、分開存放，並標示「寵物專用」。</p></details>
  <details><summary>食物怎麼取？</summary><p>常溫包裝食品會直接放進野餐包。需冷藏的合作咖啡廳野餐盒只能在門市取件。</p></details>
`;

// ---------- 渲染 ----------
const desk = window.matchMedia('(min-width: 900px)');
desk.addEventListener('change', () => render());

function sideInfo() {
  const d = DATES.find(x => x.id === S.date);
  const pl = PLACES[S.place];
  const rows = [
    ['日期', d ? d.label + ' ' + S.time : '—'],
    ['地點', pl ? pl.name : '—'],
    ['人數', S.people + ' 人' + (S.pet ? `＋${S.petSize || ''}${S.petType}` : '')],
    ['每人預算', S.budget ? S.budget + ' 元以內' : '不限']
  ];
  const { lines } = calc();
  return `<h3>你的野餐</h3>${rows.map(r => `<div class="row between"><span class="muted">${r[0]}</span><span>${r[1]}</span></div>`).join('')}
    ${route !== 'plan' && lines.length ? `<h3 style="margin-top:12px">目前選擇</h3>${lines.map(l => `<div class="row between"><span>${l[0]}</span><span>${fmt(l[1])}</span></div>`).join('')}` : ''}`;
}

function render() {
  const FLOW = flow();
  const inFlow = FLOW_FULL.includes(route);
  const idx = FLOW.indexOf(route);
  const isDesk = desk.matches;
  $('#app').classList.toggle('in-flow', inFlow);
  $('#backBtn').hidden = route === 'home' || route === 'done' || isDesk; // 桌機改在主要按鈕下方顯示「上一步」
  $('#brand').hidden = inFlow && !isDesk;
  $('#topTitle').textContent = inFlow ? FLOW_TITLES[route] : '';
  $('#topbar').classList.toggle('flow', inFlow);
  $('#stepPill').hidden = !inFlow;
  $('#stepPill').textContent = `${idx + 1} / ${FLOW.length}`;
  $('#progress').hidden = !inFlow;
  $('#progressBar').style.width = ((idx + 1) / FLOW.length * 100) + '%';
  $('#topnav').hidden = inFlow;
  const sb = $('#stepsBar');
  sb.hidden = !inFlow;
  sb.innerHTML = FLOW.map((f, i) => `<li class="${i < idx ? 'done' : i === idx ? 'now' : ''}">${FLOW_LABELS[f]}</li>`).join('');
  document.querySelectorAll('.tab, .topnav button').forEach(t => t.classList.toggle('active', t.dataset.go === route));
  view.innerHTML = R[route]();
  view.classList.toggle('home', route === 'home');
  view.classList.toggle('narrow', ['conditions', 'done', 'orders', 'help', 'pets', 'news'].includes(route));
  const fb = view.querySelector('.footer-bar');
  view.classList.toggle('has-footer', !!fb);
  if (fb) {
    const layout = document.createElement('div'); layout.className = 'flow-layout';
    const main = document.createElement('div'); main.className = 'flow-main';
    const side = document.createElement('aside'); side.className = 'flow-side';
    [...view.childNodes].forEach(n => { if (n !== fb) main.appendChild(n); });
    side.innerHTML = `<div class="side-info">${sideInfo()}</div>`;
    side.appendChild(fb);
    layout.append(main, side);
    view.appendChild(layout);
  }
  // 桌機：頁面最上方顯示路徑（麵包屑），已完成的步驟可以點回去
  if (isDesk && route !== 'home' && route !== 'done') {
    const PAGE = { events: '季節活動', pets: '毛孩專區', orders: '我的訂單', help: '服務說明', news: '公告' };
    const trail = inFlow ? FLOW.slice(0, idx + 1).map(f => [f, FLOW_LABELS[f]]) : [[route, PAGE[route]]];
    const crumbs = [['home', '首頁'], ...trail];
    view.insertAdjacentHTML('afterbegin', `<nav class="crumbs" aria-label="目前位置"><ol>${crumbs.map((c, i) => i === crumbs.length - 1
      ? `<li aria-current="page">${c[1]}</li>`
      : `<li><button data-act="crumb" data-v="${c[0]}">${c[1]}</button></li>`).join('')}</ol></nav>`);
  }
  bindInputs();
  renderModal();
  const rail = $('#rail');
  if (rail) {
    const arrows = view.querySelectorAll('.h-arrow');
    const sync = () => {
      const max = rail.scrollWidth - rail.clientWidth - 2;
      arrows[0].disabled = rail.scrollLeft <= 2;
      arrows[1].disabled = rail.scrollLeft >= max;
      view.querySelector('.h-rail-wrap').classList.toggle('no-scroll', max <= 0);
    };
    rail.addEventListener('scroll', sync, { passive: true });
    requestAnimationFrame(sync);
  }
}

function bindInputs() {
  view.querySelectorAll('[data-bind]').forEach(el => {
    el.addEventListener('change', () => {
      S[el.dataset.bind] = el.value;
      el.classList.remove('invalid');
      const e = $('#err-' + el.dataset.bind); if (e) e.textContent = '';
      T.log('input', el.dataset.bind + '=' + el.value);
      if (el.dataset.bind === 'city') { S.district = ''; render(); }
      if (el.dataset.bind === 'place' && route === 'conditions') { if (left(S.place, S.date) === 0) S.date = ''; render(); }
    });
    if (el.tagName === 'INPUT') el.addEventListener('input', () => { S[el.dataset.bind] = el.value; });
  });
  const pt = $('#petToggle');
  if (pt) pt.addEventListener('change', () => { S.pet = pt.checked; T.log('input', 'pet=' + S.pet); render(); });
  const ag = $('#agree');
  if (ag) ag.addEventListener('change', () => { S.agree = ag.checked; $('#err-agree').textContent = ''; });
}

function fail(id, msg) {
  const e = $('#err-' + id); if (e) e.textContent = msg;
  const f = $('#' + id); if (f) f.classList.add('invalid');
  T.log('error', id + '：' + msg);
}

// ---------- 事件 ----------
document.addEventListener('click', e => {
  const goEl = e.target.closest('[data-go]');
  if (goEl) { e.preventDefault(); go(goEl.dataset.go); return; }
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const a = el.dataset.act;
  const v = el.dataset.v;

  switch (a) {
    case 'start':
      T.autoStart(); S.direct = false;
      go('conditions'); break;
    case 'scene':
      T.autoStart();
      S.prefer = el.dataset.id; S.direct = false; go('conditions'); break;
    case 'people':
      S.people = Math.min(10, Math.max(1, S.people + Number(el.dataset.d)));
      $('#peopleVal').textContent = S.people + ' 人'; break;
    case 'budget': S.budget = v; render(); break;
    case 'petType': S.petType = v; render(); break;
    case 'petSize': S.petSize = v; render(); break;
    case 'diet':
      S.diet = S.diet.includes(v) ? S.diet.filter(x => x !== v) : [...S.diet, v]; render(); break;
    case 'makePlan': {
      let ok = true;
      if (!S.place) { fail('place', '請選擇野餐地點'); ok = false; }
      if (!S.date) { fail('date', S.place ? '請選擇日期' : '請先選擇地點，再選日期'); ok = false; }
      if (!S.time) { fail('time', '請選擇出發時間'); ok = false; }
      if (!ok) { toast('還有欄位沒填喔'); return; }
      R.plan.ready = false; S.packId = ''; S.direct = false;
      go('plan'); break;
    }
    case 'choosePack': S.packId = el.dataset.id; T.log('choose', S.packId); render(); break;
    case 'sharePlan': {
      const p = pack();
      const txt = `PicniGo 野餐準備清單\n【PicniGo 提供】${p ? p.name + '：' + p.food.join('、') : ''}\n【請自行準備】` + selfPrepList().map(x => x.t).join('、');
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('已複製準備清單'), () => toast('已複製準備清單（示意）'));
      T.log('share', 'plan'); break;
    }
    case 'toPack': go('pack'); break;
    case 'duration': S.duration = el.dataset.id; render(); break;
    case 'addon': {
      const id = el.dataset.id;
      S.addons[id] = !S.addons[id];
      T.log('addon', id + '=' + S.addons[id]);
      if (id === 'cafebox' && S.addons[id] && (S.method === 'locker' || S.method === 'delivery')) { S.method = ''; S.lockerId = ''; }
      render(); break;
    }
    case 'cafeQty': e.stopPropagation(); S.cafeQty = Math.min(10, Math.max(1, S.cafeQty + Number(el.dataset.d))); render(); break;
    case 'toPickup': go('pickup'); break;
    case 'method':
      if (el.classList.contains('disabled')) { toast('需冷藏的野餐盒只能門市取件'); T.log('error', 'method-disabled'); return; }
      S.method = v; S.slot = ''; S.lockerId = ''; T.log('method', v); render(); break;
    case 'locker': S.lockerId = el.dataset.id; render(); break;
    case 'toConfirm': {
      const err = $('#err-pickup');
      let msg = '';
      if (!S.method) msg = '請選擇取得方式';
      else if (S.method === 'locker' && !S.lockerId) msg = '請選擇取件櫃';
      else if (S.method === 'delivery' && (!S.city || !S.district || !S.address.trim() || !S.phone.trim())) msg = !S.city || !S.district ? '請選擇縣市與行政區' : '請填寫詳細地址與電話';
      if (msg) { err.textContent = msg; toast(msg); T.log('error', 'pickup：' + msg); return; }
      go('confirm'); break;
    }
    case 'pay': S.pay = v; render(); break;
    case 'pay-now': {
      if (!S.agree) { $('#err-agree').textContent = '請先勾選同意借還規則'; toast('請先勾選同意借還規則'); T.log('error', 'agree'); return; }
      if (el.disabled) return;
      placeOrder(el);
      break;
    }
    case 'demo': toast('展示功能，V1 尚未開放'); break;
    case 'quickPlan':
      S.people = Number($('#qbPeople').value); S.date = $('#qbDate').value; S.place = $('#qbPlace').value;
      T.autoStart(); S.direct = false; T.log('quick', `people=${S.people} date=${S.date} place=${S.place}`);
      go('conditions'); break;
    case 'quickSearch':
      S.people = Number($('#qbPeople').value); S.date = $('#qbDate').value; S.place = $('#qbPlace').value;
      H.search = { people: S.people, date: S.date, place: S.place };
      T.log('search', `people=${S.people} date=${S.date} place=${S.place}`);
      render();
      requestAnimationFrame(() => { const r = $('#results'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      break;
    case 'clearSearch': H.search = null; render(); break;
    case 'notify': toast('開放預約時會通知你（展示功能）'); break;
    case 'petPin': H.petPin = v; render(); break;
    case 'season': H.season = v; render(); break;
    case 'mapFilter': H.mapFilter = v; render(); break;
    case 'pin': H.pin = v; render(); break;
    case 'spotPlan': T.autoStart(); S.place = v; S.direct = false; if (route === 'pets') S.pet = true; go('conditions'); break;
    case 'detail':
      H.detail = { id: el.dataset.id, book: !!el.dataset.book, ctx: el.dataset.ctx || '' };
      T.log('detail', el.dataset.id); renderModal(); break;
    case 'goBack': back(); break;
    case 'crumb':
      if (v === 'home') { navStack.length = 0; go('home', { back: true }); break; }
      while (navStack.length && navStack[navStack.length - 1] !== v) navStack.pop();
      navStack.pop(); go(v, { back: true }); break;
    case 'searchDate': S.date = v; H.search.date = v; render(); requestAnimationFrame(() => { const r = $('#results'); if (r) r.scrollIntoView({ block: 'start' }); }); break;
    case 'pickDate': S.date = v; T.log('input', 'date=' + v); render(); break;
    case 'closeDetail': H.detail = null; renderModal(); break;
    case 'choosePackClose': S.packId = el.dataset.id; H.detail = null; T.log('choose', S.packId); render(); break;
    case 'seeAllPacks':
      H.detail = null; H.season = 'all';
      if (route !== 'home') go('home'); else render();
      requestAnimationFrame(() => { const r = $('.h-themes'); if (r) r.scrollIntoView({ behavior: 'smooth' }); });
      break;
    case 'bookDirect': {
      const f = { people: $('#bkPeople').value, date: $('#bkDate').value, time: $('#bkTime').value, place: $('#bkPlace').value };
      const miss = [!f.date && '日期', !f.time && '開始時間', !f.place && '野餐地點'].filter(Boolean);
      ['bkDate', 'bkTime', 'bkPlace'].forEach(id => $('#' + id).classList.toggle('invalid', !$('#' + id).value));
      if (miss.length) { $('#bkErr').textContent = '請選擇' + miss.join('、'); T.log('error', 'book：' + miss.join('、')); return; }
      if (left(f.place, f.date) === 0) { $('#bkErr').textContent = '這天這個地點已額滿，請改選其他日期'; return; }
      Object.assign(S, { people: Number(f.people), date: f.date, time: f.time, place: f.place, packId: el.dataset.id, direct: true, method: '', lockerId: '' });
      T.autoStart(); T.log('book', el.dataset.id);
      navStack.length = 0; navStack.push('home');
      go('pack', { back: true }); break;
    }
    case 'planJump': {
      const t = $('#' + v); if (!t) break;
      const off = (desk.matches ? 72 : 56) + 56;
      window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - off, behavior: 'smooth' });
      break;
    }
    case 'rail': { const r = $('#rail'); r.scrollBy({ left: Number(el.dataset.d) * r.clientWidth * 0.8, behavior: 'smooth' }); break; }
  }
});

$('#backBtn').addEventListener('click', back);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && H.detail) { H.detail = null; renderModal(); return; }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"][data-act], [role="radio"][data-act], [role="link"][data-go]')) { e.preventDefault(); e.target.click(); }
});
// 計畫頁：捲動時同步高亮段落導覽
window.addEventListener('scroll', () => {
  if (route !== 'plan') return;
  const nav = view.querySelectorAll('.plan-nav button'); if (!nav.length) return;
  const off = (desk.matches ? 72 : 56) + 80;
  let cur = nav[0].dataset.v;
  nav.forEach(b => { const t = document.getElementById(b.dataset.v); if (t && t.getBoundingClientRect().top - off <= 0) cur = b.dataset.v; });
  nav.forEach(b => b.classList.toggle('on', b.dataset.v === cur));
}, { passive: true });

// ---------- 測試面板（研究者用，網址加 ?test=1） ----------
const T = {
  on: /[?&]test=1/.test(location.search) || location.hash.includes('test'),
  t0: null, tEnd: null, events: [], timer: null,
  now() { return this.t0 ? ((this.tEnd || performance.now()) - this.t0) / 1000 : 0; },
  log(type, detail) {
    if (!this.on || !this.t0 || this.tEnd) return;
    const ev = { t: this.now().toFixed(1), type, detail: detail || '' };
    this.events.push(ev);
    const li = document.createElement('li');
    li.textContent = `${ev.t}s ${type} ${ev.detail}`;
    $('#tpLog').appendChild(li); $('#tpLog').scrollTop = 1e6;
  },
  start() {
    this.saved = false;
    this.t0 = performance.now(); this.tEnd = null; this.events = []; $('#tpLog').innerHTML = '';
    $('#tpStatus').textContent = '計時中…';
    this.log('start', route);
    clearInterval(this.timer);
    this.timer = setInterval(() => this.tick(), 100);
  },
  autoStart() { if (this.on && !this.t0) this.start(); },
  finish() {
    if (!this.on || !this.t0 || this.tEnd) return;
    this.log('done', 'QR code');
    this.tEnd = performance.now(); clearInterval(this.timer); this.tick();
    $('#tpStatus').textContent = '任務完成 ✓';
    this.saveSession(true);
  },
  // 把這位受測者的紀錄存進資料庫 test_sessions 表
  saveSession(completed) {
    if (!db || !this.t0 || this.saved) return;
    this.saved = true;
    const id = (($('#tpId').value || '').trim() || 'P??').slice(0, 20);
    db.from('test_sessions').insert({
      participant: id, version: APP_VERSION, completed,
      duration_s: Number(this.now().toFixed(1)),
      path: S.direct ? 'direct' : 'ai',
      pack_id: S.packId || null, method: S.method || null,
      total: calc().total || null,
      events: this.events.slice(0, 2000)
    }).then(({ error }) => toast(error ? '測試紀錄未存入資料庫：' + error.message : `${id} 的測試紀錄已存入資料庫`));
  },
  tick() {
    const s = this.now(); const m = Math.floor(s / 60);
    const t = String(m).padStart(2, '0') + ':' + (s % 60).toFixed(1).padStart(4, '0');
    $('#tpTimer').textContent = t; $('#tpMini').textContent = t;
  },
  reset() {
    if (this.t0 && !this.tEnd) this.saveSession(false);
    clearInterval(this.timer); this.t0 = null; this.tEnd = null; this.events = []; this.saved = false;
    resetDemoAvailability();
    $('#tpLog').innerHTML = ''; $('#tpTimer').textContent = '00:00.0'; $('#tpMini').textContent = '00:00.0'; $('#tpStatus').textContent = '尚未開始';
    S = initialState(); R.plan.ready = false; navStack.length = 0; go('home', { back: true });
  },
  csvText() {
    const id = $('#tpId').value || 'P??';
    const rows = [['participant', 'time_s', 'type', 'detail']].concat(this.events.map(e => [id, e.t, e.type, e.detail]));
    rows.push([id, this.now().toFixed(1), 'summary', (this.tEnd ? '完成' : '未完成') + `｜包=${S.packId}｜寵物模組=${!!S.addons.pet}｜取得=${S.method}｜合計=${calc().total}`]);
    return rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  },
  csv() {
    const id = $('#tpId').value || 'P??';
    const csv = '﻿' + this.csvText();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = `picnigo_v1_${id}.csv`; a.click();
  }
};

// ---------- 資料庫（Supabase） ----------
// 公開金鑰：只能讀取方案、剩餘組數、訂單，並呼叫已開放的預約函式；無法修改或刪除資料。
const APP_VERSION = 'V1';
const SB_URL = 'https://swnaqhjhhaiaaharakxl.supabase.co';
const SB_KEY = 'sb_publishable_A8_Q-xhWQvgYoB2mwRuBNQ_wGd-6gxb';
const db = (window.supabase && window.supabase.createClient) ? window.supabase.createClient(SB_URL, SB_KEY) : null;
let dbReady = false;
const MY_ORDERS_KEY = 'picnigo_my_orders';

function setDbStatus(t) { const el = $('#tpDb'); if (el) el.textContent = '資料庫：' + t; }
function myOrderNos() { try { return JSON.parse(localStorage.getItem(MY_ORDERS_KEY) || '[]'); } catch (e) { return []; } }
function saveOrderNo(no) { try { localStorage.setItem(MY_ORDERS_KEY, JSON.stringify([no, ...myOrderNos().filter(x => x !== no)].slice(0, 20))); } catch (e) { /* 無痕模式等情況存不了，略過 */ } }

async function loadAvailability() {
  if (!db) return false;
  const { data, error } = await db.from('availability').select('place_id,date_id,remaining');
  if (error || !data) return false;
  data.forEach(r => { (AVAIL[r.place_id] = AVAIL[r.place_id] || {})[r.date_id] = r.remaining; });
  return true;
}

// 開啟網站時：從資料庫讀方案與剩餘組數；讀不到就沿用程式內的示意資料
async function loadFromDb() {
  if (!db) { setDbStatus('未連線（使用示意資料）'); return; }
  try {
    const [packs, availOk] = await Promise.all([db.from('packs').select('*').order('sort'), loadAvailability()]);
    (packs.data || []).forEach(r => {
      const p = PACKS.find(x => x.id === r.id);
      if (p) Object.assign(p, { name: r.name, price: r.price, min: r.min_people, max: r.max_people, desc: r.description, items: r.items, food: r.food });
    });
    dbReady = availOk && !packs.error;
    setDbStatus(dbReady ? '已連線' : '連線失敗（使用示意資料）');
    if (!H.detail) render();
  } catch (e) { setDbStatus('連線失敗（使用示意資料）'); }
}

async function resetDemoAvailability() {
  if (!db) return;
  const { error } = await db.rpc('reset_demo_availability');
  if (!error) { await loadAvailability(); toast('剩餘組數已恢復成起始值'); }
}

// 確認付款：在資料庫扣 1 組並建立訂單（同一筆交易，額滿會被拒絕）
async function placeOrder(btn) {
  const d = DATES.find(x => x.id === S.date);
  const where = S.method === 'locker' ? LOCKERS[S.place].find(l => l.id === S.lockerId).name
    : S.method === 'store' ? STORE.name : '宅配：' + fullAddr();
  const total = calc().total;
  let no = null;
  if (db) {
    const label = btn.textContent;
    btn.disabled = true; btn.textContent = '處理中…';
    const { data, error } = await db.rpc('book_order', {
      p_pack: S.packId, p_people: S.people, p_date: S.date, p_time: S.time, p_place: S.place,
      p_method: S.method, p_locker: S.method === 'locker' ? S.lockerId : '', p_duration: S.duration,
      p_addons: S.addons, p_total: total, p_version: APP_VERSION,
      p_participant: T.on ? (($('#tpId').value || '').trim() || null) : null
    });
    btn.disabled = false; btn.textContent = label;
    if (error && /sold_out/.test(error.message)) {
      (AVAIL[S.place] = AVAIL[S.place] || {})[S.date] = 0;
      const msg = '這一天剛好被訂完了，請回到上一步改選其他日期';
      const e = $('#err-agree'); if (e) e.textContent = msg;
      toast(msg); T.log('error', 'sold_out'); return;
    }
    if (error) { T.log('error', 'db：' + error.message); toast('資料庫暫時連不上，先以示意訂單完成'); }
    else {
      no = data; saveOrderNo(no); H.dbOrders = null;
      if (AVAIL[S.place] && AVAIL[S.place][S.date] > 0) AVAIL[S.place][S.date] -= 1;
    }
  }
  if (!no) no = 'PG' + S.date + '-' + String(Math.floor(1000 + Math.random() * 9000));
  S.order = { no, pack: pack().name, date: d.label + ' ' + S.time, where, slot: S.method === 'delivery' ? deliveryWindow() : pickupWindow(), method: S.method, total };
  navStack.length = 0;
  go('done');
  T.finish();
}

// 我的訂單：讀這台裝置下過的訂單（依訂單編號）
async function loadMyOrders() {
  const nos = myOrderNos();
  if (!db || !nos.length) return;
  const { data, error } = await db.from('orders').select('order_no,pack_id,date_id,start_time,place_id,method,locker_id,total,created_at').in('order_no', nos).order('created_at', { ascending: false });
  if (error) return;
  H.dbOrders = data || [];
  if (route === 'orders') render();
}

function myOrdersHtml() {
  const list = (H.dbOrders || []).filter(o => !S.order || o.order_no !== S.order.no);
  if (!list.length) return '';
  const methodName = { locker: '取件櫃', store: '門市', delivery: '宅配' };
  return `<h2>這台裝置的訂單（資料庫）</h2>${list.map(o => {
    const p = PACKS.find(x => x.id === o.pack_id);
    const d = DATES.find(x => x.id === o.date_id);
    const where = o.method === 'locker' ? ((LOCKERS[o.place_id] || []).find(l => l.id === o.locker_id) || {}).name || '' : methodName[o.method];
    return `<div class="card stack" style="margin-bottom:10px">
      <div class="row between"><strong>${esc(p ? p.name : o.pack_id)}</strong><span class="badge">待取件</span></div>
      <div class="small muted">${esc((d ? d.label : o.date_id) + ' ' + o.start_time)}・${esc(where)}</div>
      <div class="row between"><span class="code" style="font-size:14px">${esc(o.order_no)}</span><span class="price">${fmt(o.total)}</span></div>
    </div>`;
  }).join('')}`;
}

if (T.on) {
  $('#testPanel').hidden = false;
  $('#tpStart').onclick = () => T.start();
  $('#tpReset').onclick = () => T.reset();
  $('#tpExport').onclick = () => { try { T.csv(); } catch (e) { toast('此環境無法下載，請改用「複製 CSV」'); } };
  $('#tpCopy').onclick = () => navigator.clipboard.writeText(T.csvText()).then(() => toast('已複製 CSV，可貼到試算表'), () => toast('複製失敗，請改用下載'));
  // 收合後只剩一條小標籤（含計時），放在左下角，不擋導覽列；收合狀態會記住
  const setCollapsed = c => {
    $('#tpBody').hidden = c; $('#tpMini').hidden = !c;
    $('#testPanel').classList.toggle('collapsed', c);
    $('#tpToggle').textContent = c ? '展開' : '收合';
    $('#tpToggle').setAttribute('aria-expanded', String(!c));
    try { localStorage.setItem('picnigo_tp_collapsed', c ? '1' : ''); } catch (e) { /* 略過 */ }
  };
  $('#tpToggle').onclick = () => setCollapsed(!$('#tpBody').hidden);
  try { if (localStorage.getItem('picnigo_tp_collapsed')) setCollapsed(true); } catch (e) { /* 略過 */ }
}

$('#treeStrip').innerHTML = treeStrip();
render();
loadFromDb();
