import editorial from './nearby-editorial.txt?raw';
import { languageIndex, type Region, type Kind, type Lang } from './nearby';

type Text = [string, string, string, string];
type Place = {
  slug: string;
  kind: Kind;
  area: Region;
  hours: string;
  fee: string;
  source: string;
};

const entries = new Map(editorial.trim().split('\n').map((line) => {
  const [slug, ...fields] = line.split('|');
  return [slug, fields];
}));

const hours: Record<string, Text | '24'> = {
  'sokcho-lighthouse': ['전망대 09:00–17:00 · 야외 09:00–18:00', 'Observatory 09:00–17:00 · outdoor area 09:00–18:00', '展望台 09:00–17:00 · 室外 09:00–18:00', '展望台 09:00–17:00・屋外 09:00–18:00'],
  'sokcho-museum': ['3–10월 09:00–18:00 · 11–2월 09:00–17:00 · 매표 종료 1시간 전', 'Mar–Oct 09:00–18:00 · Nov–Feb 09:00–17:00 · last ticket one hour before closing', '3–10 月 09:00–18:00 · 11–2 月 09:00–17:00 · 闭馆前一小时停止售票', '3〜10月 09:00–18:00・11〜2月 09:00–17:00・閉館1時間前に発券終了'],
  'sokcho-beach': ['해변 24시간 · 물놀이는 개장기 운영 시간에', 'Beach access 24 hours · swimming during posted bathing hours', '沙滩全天开放 · 下水遵照泳季公告', '砂浜は終日・海水浴は開設期間の掲示時間内'],
  'cheongchoho-lake': '24',
  'seorak-sunrise-park': '24',
  'sokcho-expo-tower': ['09:00–22:00 · 마지막 입장 21:30', '09:00–22:00 · last entry 21:30', '09:00–22:00 · 最晚入场 21:30', '09:00–22:00・最終入場21:30'],
  'daepo-port': '24',
  'museum-x': ['10:00–18:00 · 마지막 입장 17:00', '10:00–18:00 · last entry 17:00', '10:00–18:00 · 最晚入场 17:00', '10:00–18:00・最終入場17:00'],
  'cheoksan-spa': ['온천욕 이용 시간은 당일 시설 안내', 'See the bathhouse schedule for your visit', '浴场当日营业时间见场馆公告', '浴場の当日の営業時間は施設案内を参照'],
  'songjiho-beach': ['해수욕장 안내 06:00–24:00 · 입수 09:00–18:00', 'Beach notice 06:00–24:00 · bathing 09:00–18:00', '浴场公告 06:00–24:00 · 下水 09:00–18:00', '海水浴場の案内 06:00–24:00・遊泳09:00–18:00'],
  'goseong-unification-observatory': ['3월 1일–7월 14일·8월 21일–10월 31일 09:00–16:50 · 7월 15일–8월 20일 09:00–17:50 · 11–2월 09:00–15:50', 'Mar 1–Jul 14 and Aug 21–Oct 31 09:00–16:50 · Jul 15–Aug 20 09:00–17:50 · Nov–Feb 09:00–15:50', '3 月 1 日至 7 月 14 日、8 月 21 日至 10 月 31 日 09:00–16:50 · 7 月 15 日至 8 月 20 日 09:00–17:50 · 11–2 月 09:00–15:50', '3月1日〜7月14日・8月21日〜10月31日 09:00–16:50、7月15日〜8月20日 09:00–17:50、11〜2月 09:00–15:50'],
  'ulsanbawi-rock': ['탐방로 입산 안내에 따라 출발', 'Follow the national park’s posted trail entry times', '按国家公园步道入山时段出发', '国立公園の入山時間に合わせて出発'],
  'jangsa-port': ['공개 보행로 · 식당은 점포별 영업시간', 'Public harbor walkways · restaurants keep their own hours', '公共港边步道 · 餐馆营业时间各异', '公開歩道・飲食店の営業時間は店舗ごとに異なります'],
  'sinheungsa-temple': '24',
  'wanggok-village': ['마을길 상시 · 체험과 숙박은 별도 일정', 'Village lanes open at all times · activities and stays follow separate schedules', '村路全天开放 · 体验和住宿另有安排', '集落道は終日・体験と宿泊は別日程'],
  'surfyy-beach': ['강습과 장비 대여는 예약 일정에 따름', 'Lessons and equipment hire follow their booking schedules', '课程及装备租借按预约时段', 'レッスンと用具レンタルは予約時刻に従います'],
  'sokcho-fishery-market': ['시장 안내 08:00–24:00 · 점포별 영업시간 상이', 'Market guide 08:00–24:00 · individual shop hours vary', '市场公告 08:00–24:00 · 各店营业时间不同', '市場案内 08:00–24:00・営業時間は店舗ごとに異なります'],
  hajodae: ['경승지 상시 · 주변 산책로는 계절별 시간 적용', 'Scenic site open at all times · nearby trails have seasonal hours', '景胜地全天开放 · 周边步道按季节开放', '景勝地は終日・周辺遊歩道は季節別の時間設定'],
  'gonghyeonjin-beach': ['7–8월 일반 구간 06:00–24:00 · 마을 구간 06:00–22:00', 'Jul–Aug general beach 06:00–24:00 · village section 06:00–22:00', '7–8 月普通区域 06:00–24:00 · 村管区域 06:00–22:00', '7〜8月 一般区域06:00–24:00・集落管理区域06:00–22:00'],
  'ingu-beach': ['모래사장 상시 · 개장기 물놀이 09:00–18:00', 'Sand open at all times · seasonal swimming 09:00–18:00', '沙滩全天开放 · 泳季下水 09:00–18:00', '砂浜は終日・開設期間の遊泳09:00–18:00'],
  'ayajin-beach': '24',
  'osan-ri-prehistory-museum': ['09:00–18:00 · 마지막 입장 17:30', '09:00–18:00 · last entry 17:30', '09:00–18:00 · 最晚入场 17:30', '09:00–18:00・最終入館17:30'],
  'naksan-beach': ['모래사장 상시 · 개장기 물놀이 09:00–18:00', 'Sand open at all times · seasonal swimming 09:00–18:00', '沙滩全天开放 · 泳季下水 09:00–18:00', '砂浜は終日・開設期間の遊泳09:00–18:00'],
  'namae-port': '24',
  'oeongchi-coastal-trail': ['4–9월 06:00–20:00 · 10–3월 07:00–18:00', 'Apr–Sep 06:00–20:00 · Oct–Mar 07:00–18:00', '4–9 月 06:00–20:00 · 10–3 月 07:00–18:00', '4〜9月 06:00–20:00・10〜3月 07:00–18:00'],
  'hwajinpo-beach': ['7–8월 해수욕장 안내 06:00–24:00', 'Jul–Aug beach notice 06:00–24:00', '7–8 月海水浴场公告 06:00–24:00', '7〜8月の海水浴場案内 06:00–24:00'],
  'abai-village': ['마을길 상시 · 갯배 운항 시간 별도', 'Village lanes open at all times · ferry has separate operating hours', '村路全天开放 · 渡船另有运行时段', '集落道は終日・渡し船の運航時間は別'],
  'seorak-beach': ['해변 상시 · 해수욕장 운영 06:00–22:00', 'Beach open at all times · bathing facility hours 06:00–22:00', '海滩全天开放 · 海水浴场运行 06:00–22:00', '海岸は終日・海水浴場の運営時間06:00–22:00'],
  'seoraksan-cable-car': ['당일 운행 시간표 적용', 'Daily operating schedule', '按当天运行时刻表', '当日の運行時刻表を参照'],
  'hwajinpo-lake': ['호안 산책과 주변 전시시설의 운영 시간은 별도', 'Lakeside paths and the surrounding museums follow separate access arrangements', '湖岸步行与周边展馆的开放安排分开查看', '湖畔散策と周辺展示施設は別の利用案内'],
  'geonbongsa-temple': ['경내 상시 개방 · 법당은 현장 안내', 'Grounds open at all times · follow hall notices', '寺院范围全天开放 · 殿内按现场指引', '境内は終日・堂内は現地案内に従います'],
  'namdaecheon-salmon-park': '24',
  'songjiho-observatory': ['하절기 09:00–18:00 · 동절기 09:00–17:30', 'Summer 09:00–18:00 · winter 09:00–17:30', '夏季 09:00–18:00 · 冬季 09:00–17:30', '夏季09:00–18:00・冬季09:00–17:30'],
  'jukdo-pavilion-trail': ['정자와 전망대의 개방 시간이 달라 입구 안내를 확인하세요.', 'Check the entrance notice for separate pavilion and lookout hours.', '亭子与展望台的开放时段分别查看入口公告。', '東屋と展望台の開放時間は入口の案内を確認してください。'],
  'sottongnyeong-village': ['마을길 상시 · 농촌 체험은 예약 일정', 'Village lanes open at all times · farm activities by programme schedule', '村路全天开放 · 农事体验按活动安排', '集落道は終日・体験は開催日程に従います'],
};

const prices: Record<string, Text | number> = {
  'sokcho-expo-tower': 2500,
  'daepo-port': ['공개 보행로 무료 · 식사와 쇼핑 별도', 'Public walkways free · food and shopping separate', '公共步道免费 · 餐饮购物另计', '公開歩道は無料・飲食や買い物は別'],
  'surfyy-beach': ['해변 진입 무료 · 강습과 일부 시설 유료', 'Beach entry free · lessons and some facilities cost extra', '海滩免费进入 · 课程及部分设施收费', '浜への立ち入りは無料・レッスンや一部施設は有料'],
  'sokcho-fishery-market': ['시장 방문 무료 · 구매와 주차 별도', 'Market entry free · purchases and parking separate', '进市场免费 · 购物与停车另计', '市場への入場は無料・買い物と駐車は別'],
  'abai-village': ['마을길 무료 · 갯배 탑승 별도', 'Village lanes free · ferry fare separate', '村路免费 · 渡船另购票', '集落道は無料・渡し船は別料金'],
  'seoraksan-cable-car': ['왕복 중학생 이상 ₩16,000 · 37개월~초등학생 ₩12,000', 'Round trip ₩16,000 from middle-school age · ₩12,000 for ages 37 months through elementary school', '往返票中学生及以上 ₩16,000 · 满 37 个月至小学生 ₩12,000', '往復 中学生以上₩16,000・37か月から小学生まで₩12,000'],
  'namdaecheon-salmon-park': 0,
  'songjiho-observatory': 0,
  'osan-ri-prehistory-museum': ['성인 ₩700–1,000 · 할인·체험은 별도 안내', 'Adults ₩700–1,000 · see separate discounts and activity prices', '成人 ₩700–1,000 · 优惠及体验另见馆方说明', '大人₩700–1,000・割引と体験は別途案内'],
  'geonbongsa-temple': 0,
  'sottongnyeong-village': ['마을길 산책 무료 · 체험은 프로그램별 요금', 'Village walk free · activity prices depend on the programme', '村路散步免费 · 体验按活动收费', '集落道の散策は無料・体験はプログラム別料金'],
};

const sources: Record<string, string> = {
  'sokcho-lighthouse': 'https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=105487',
  'geonbongsa-temple': 'https://daamkit.kr/places/kto-127228',
  'sokcho-museum': 'https://sokcho.go.kr/ct/museum/intro/guide',
  'sokcho-expo-tower': 'https://access.visitkorea.or.kr/ms/detail_print.do?cotId=de7cf5ab-29d9-4e13-b3c1-6cfd17fbe544',
  'daepo-port': 'https://access.visitkorea.or.kr/ms/detail.do?cotId=b07c6b58-c4e4-426d-aab0-8f2e943b2324',
  'oeongchi-coastal-trail': 'https://www.sokcho.go.kr/ct/tour/attraction/nature?contentSeq=70',
  'seoraksan-cable-car': 'https://www.sorakcablecar.co.kr/guide',
  'jukdo-pavilion-trail': 'https://korean.visitkorea.or.kr/detail/ms_detail.do?cotid=9861e1e9-8b1d-4b9f-a81b-2e534cdc5644',
};

const categories: Record<Kind, Text> = {
  v: ['전망 시설', 'Viewpoint', '观景设施', '展望施設'],
  m: ['박물관·전시', 'Museum or exhibition', '博物馆与展览', '博物館・展示'],
  b: ['해변', 'Beach', '海滩', '海岸'],
  w: ['야외 산책', 'Outdoor walk', '户外步行', '屋外散策'],
  p: ['어항', 'Fishing port', '渔港', '漁港'],
  c: ['체험 시설', 'Visitor experience', '体验场地', '体験施設'],
  h: ['등산로', 'Mountain hike', '山地徒步', '登山道'],
  t: ['사찰', 'Buddhist temple', '佛教寺院', '仏教寺院'],
  r: ['시장', 'Market', '市场', '市場'],
};
const lodging: Record<string, Text> = {
  sokcho: ['속초 시내에서 여러 곳을 둘러볼 때에는 중앙시장이나 시외버스터미널 주변에 묵으면 항구와 도심 사이를 오가기 쉽습니다.', 'For several city stops, stay near Sokcho’s central market or intercity bus terminal for access to downtown and the ports.', '同一天走多个束草市区景点，可住中央市场或市外巴士客运站一带，方便往返港口和城区。', '束草市内を何か所か巡るなら、中央市場または市外バスターミナル周辺に泊まると港と市街を行き来しやすくなります。'],
  mountain: ['이른 설악산 일정이라면 설악동 쪽 숙소를, 산행 뒤 시내에서 식사할 계획이라면 속초 시내 숙소를 고르세요.', 'For an early Seoraksan start, stay in Seorak-dong. Choose central Sokcho if your plans include a meal in town after the mountain.', '清早上雪岳山可住雪岳洞。下山后还要到市区吃饭，则可选束草市中心。', '早朝から雪岳山を訪ねるなら雪岳洞へ。下山後に市街で食事をする予定なら束草中心部が便利です。'],
  goseong: ['고성에 하루 더 머문다면 방문지와 같은 읍·면의 숙소를 기준으로 검색하세요. 여러 해변을 잇는 일정은 국도 7호선 진입이 쉬운 곳이 편합니다.', 'For an overnight visit in Goseong, look in the same township as your main stop. If you are visiting several beaches, choose somewhere with easy access to Route 7.', '在高城过夜时，先找与主要景点同一邑或面的住宿。要串访几处海滩，可选进出 7 号国道方便的位置。', '高城で泊まるなら主な訪問先と同じ邑・面から探します。海岸を数か所巡るなら国道7号に出やすい場所が便利です。'],
  yangyang: ['낙산사와 남대천이 중심이면 양양읍이나 낙산 주변, 인구·죽도·남애항이 중심이면 현남면 쪽 숙소가 동선을 줄여 줍니다.', 'Stay near Yangyang town or Naksan for the temple and river. For Ingu, Jukdo and Namae Port, look in Hyeonnam-myeon to shorten the drive.', '以洛山寺和南大川为主，可住襄阳邑或洛山一带。以仁邱、竹岛和南涯港为主，住县南面能少走回头路。', '洛山寺と南大川が中心なら襄陽邑か洛山周辺、仁邱・竹島・南涯港が中心なら県南面の宿にすると移動を短くできます。'],
};
const duration: Record<Kind, [number, number]> = {
  v: [30, 60], m: [60, 90], b: [30, 60], w: [30, 60], p: [30, 60],
  c: [60, 120], h: [300, 360], t: [45, 90], r: [45, 90],
};

export function practicalFor(place: Place, lang: Lang) {
  const i = languageIndex[lang];
  const entry = entries.get(place.slug);
  const schedule = hours[place.slug];
  const price = prices[place.slug] ?? (place.fee ? Number(place.fee) : undefined);
  const zone = place.area === 'G' ? 'goseong' : place.area === 'Y' ? 'yangyang' :
    ['ulsanbawi-rock', 'sinheungsa-temple', 'seoraksan-cable-car', 'cheoksan-spa'].includes(place.slug) ? 'mountain' : 'sokcho';
  const time = duration[place.kind];
  const minutes: Text = [`${time.join('–')}분`, `${time.join('–')} min`, `${time.join('–')} 分钟`, `${time.join('–')}分`];
  const open: Text = ['상시 개방', 'Open at all times', '全天开放', '終日開放'];
  return {
    highlights: entry?.[i],
    visit: entry?.[i + 4],
    hours: schedule === '24' ? open[i] : schedule?.[i] ?? place.hours,
    admission: Array.isArray(price) ? price[i] : price,
    source: sources[place.slug] ?? place.source,
    category: categories[place.kind][i],
    duration: minutes[i],
    lodging: lodging[zone][i],
  };
}
