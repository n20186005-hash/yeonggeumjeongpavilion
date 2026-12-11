import { languageIndex, type Lang, type Kind } from './nearby';

const labels = {
  directory: ['영금정 주변 여행지', 'Places to visit near Yeonggeumjeong', '灵琴亭周边景点', '霊琴亭周辺の見どころ'],
  directoryIntro: ['속초의 항구와 석호, 설악산, 고성과 양양의 동해안 명소를 둘러보세요.', 'Explore Sokcho’s harbors and lagoons, Seoraksan, and the East Sea coast in Goseong and Yangyang.', '游览束草的港口、潟湖和雪岳山，再沿东海岸前往高城与襄阳。', '束草の港と潟湖、雪岳山、高城と襄陽の東海岸を巡りましょう。'],
  directoryLink: ['주변 여행지 모두 보기', 'See all nearby attractions', '查看全部周边景点', '周辺の見どころ一覧'],
  pavilion: ['영금정 일출정', 'Yeonggeumjeong Sunrise Pavilion', '灵琴亭日出亭', '霊琴亭日の出東屋'],
  about: ['소개', 'About', '景点介绍', '見どころ'],
  operator: ['관리·운영', 'Management and operation', '管理与运营', '管理・運営'],
  facts: ['기본 정보', 'Practical information', '基础信息', '基本情報'],
  area: ['지역', 'Area', '地区', 'エリア'],
  address: ['한국어 주소', 'Address in Korean', '韩文地址', '韓国語住所'],
  hours: ['이용 시간', 'Opening hours', '开放时间', '利用時間'],
  fees: ['입장료', 'Admission', '门票价格', '入場料'],
  free: ['무료 입장', 'Free entry', '免费入场', '入場無料'],
  adult: ['성인', 'Adult', '成人', '大人'],
  details: ['방문 안내 보기', 'See visitor information', '查看到访公告', '利用案内を見る'],
  transport: ['가는 방법', 'Getting there', '交通方式', 'アクセス'],
  route: ['추천 동선', 'Suggested route', '游览路线', 'おすすめの順路'],
  advice: ['관람 팁', 'Visiting tips', '游览建议与须知', '見学のヒント'],
  photos: ['사진 촬영', 'Photo tips', '拍照机位', '撮影のヒント'],
  reviewCount: ['리뷰', 'reviews', '条评价', '件の口コミ'],
  ratingChecked: ['확인일', 'Checked on', '查询日期', '確認日'],
  managementSource: ['관리 출처', 'Management source', '管理方来源', '管理の出典'],
  highlights: ['역사와 볼거리', 'History and highlights', '历史与看点', '歴史と見どころ'],
  directions: ['주소와 지도', 'Address and map', '地址与地图', '住所と地図'],
  explore: ['둘러보기', 'Explore', '探索', '散策の概要'],
  features: ['주요 볼거리', 'What to see', '景区特色', '主な見どころ'],
  story: ['역사와 현장 관찰', 'History and details to look for', '历史与现场观察', '歴史と現地で見るポイント'],
  type: ['장소 유형', 'Type of place', '景点类型', 'スポットの種類'],
  duration: ['추천 체류 시간', 'Suggested visit length', '建议停留时间', '滞在時間の目安'],
  conditions: ['방문 전 알아둘 점', 'Before you go', '游览须知', '訪問前に知っておきたいこと'],
  lodging: ['숙소 위치 고르기', 'Where to stay', '住宿建议', '宿泊エリア'],
  qDuration: ['얼마나 시간을 잡으면 되나요?', 'How much time should I set aside?', '建议留多少游览时间？', '滞在時間の目安は？'],
  qPlan: ['이곳은 어떤 순서로 둘러보면 좋나요?', 'How should I plan this stop?', '这一站怎么安排更合适？', 'どういう順序で巡るとよいですか？'],
  photoPoint: ['촬영을 시작할 위치', 'Start at this photo point', '拍摄起点', '撮影の起点'],
  arrivalPoint: ['첫 도착 지점', 'First stop on arrival', '抵达后的起点', '到着後の起点'],
  options: ['당일 운영 안내', 'Current visitor information', '当日游览公告', '当日の利用案内'],
  reviews: ['여행자 평가', 'Visitor reviews', '游客评价', '旅行者の口コミ'],
  reviewLink: ['Google 지도에서 평점과 리뷰 보기', 'See ratings and reviews on Google Maps', '在 Google 地图查看本景点评分与评价', 'Google マップで評価と口コミを見る'],
  map: ['Google 지도에서 위치 보기', 'Find this place on Google Maps', '在 Google 地图查看景点位置', 'Google マップで場所を確認'],
  faq: ['자주 묻는 질문', 'Frequently asked questions', '常见问题', 'よくある質問'],
  source: ['여행 안내 출처', 'Visitor information source', '景点资料来源', '観光情報の出典'],
  photoSource: ['사진 출처', 'Photo source', '照片来源', '写真の出典'],
  sameArea: ['같은 지역의 여행지', 'More in this area', '同地区景点', '同じエリアの見どころ'],
  bus: ['버스를 이용할 때는 아래 주소와 지도 위치를 기준으로 하차 정류장과 귀가편을 함께 확인하세요.', 'If taking a bus, use the address and map below to check both the nearest stop and the return service.', '搭公交时，可用下方地址和地图核对下车站与返程班次。', 'バスの場合は、下の住所と地図を使って最寄りの停留所と帰りの便を確認しましょう。'],
  qRoute: ['어디에서 관람을 시작하면 좋나요?', 'Where should I start my visit?', '从哪里开始游览？', 'どこから見学を始めるとよいですか？'],
  qPhoto: ['어디에서 사진을 찍기 좋나요?', 'Where can I take photos?', '在哪里拍照比较合适？', 'どこで写真を撮るとよいですか？'],
  qFee: ['입장료가 있나요?', 'Is there an admission fee?', '需要买门票吗？', '入場料はかかりますか？'],
  qHours: ['이용 시간은 어디에서 확인하나요?', 'Where can I check opening hours?', '在哪里查开放时间？', '利用時間をどこで確認できますか？'],
  qMap: ['택시에 어떤 주소를 보여주면 되나요?', 'What address should I show a taxi driver?', '打车时该出示哪个地址？', 'タクシーでどの住所を見せればよいですか？'],
} as const;

const operators: Record<string, string[]> = {
  E: ['건봉사 (사찰 경내)', 'Geonbongsa (temple grounds)', '乾凤寺（寺院范围）', '乾鳳寺（境内）'],
  L: ['동해지방해양수산청', 'Donghae Regional Office of Oceans and Fisheries', '东海地方海洋水产厅', '東海地方海洋水産庁'],
  S: ['속초시', 'Sokcho City', '束草市政府', '束草市'],
  G: ['고성군 (해수욕장 운영)', 'Goseong County (beach operations)', '高城郡（海水浴场运营）', '高城郡（海水浴場の運営）'],
  Y: ['양양군', 'Yangyang County', '襄阳郡', '襄陽郡'],
  X: ['뮤지엄엑스', 'Museum X', 'Museum X 馆方', 'ミュージアムX'],
  C: ['칠성조선소', 'Chilsung Boatyard', '七星造船所', '七星造船所'],
  A: ['척산온천장', 'Cheoksan Spa', '尺山温泉场', '尺山温泉場'],
  K: ['국립공원공단 (탐방로 관리)', 'Korea National Park Service (trail management)', '韩国国立公园公团（步道管理）', '国立公園公団（登山道管理）'],
  I: ['신흥사 (사찰 경내)', 'Sinheungsa (temple grounds)', '神兴寺（寺院范围）', '神興寺（境内）'],
  F: ['서피비치 (시설·강습 운영)', 'Surfyy Beach (venue and lessons)', 'Surfyy Beach（设施与课程运营）', 'サーフィービーチ（施設・レッスンの運営）'],
  N: ['낙산사 (사찰 경내)', 'Naksansa (temple grounds)', '洛山寺（寺院范围）', '洛山寺（境内）'],
  B: ['설악케이블카', 'Seoraksan Cable Car', '雪岳缆车运营方', '雪岳ケーブルカー'],
};

const tips: Record<Kind, [string[], string[]]> = {
  v: [
    ['전망 시설의 최종 입장 시간과 현장 출입 공지를 확인하세요.', 'Check the last entry time and any access notices for the viewing facility.', '出发前查观景设施的最晚入场时间及通行公告。', '展望施設の最終入場時刻と立ち入り情報を確認しましょう。'],
    ['공개 전망 공간의 난간 안에서 가까운 지형과 먼 풍경을 한 화면에 담으세요.', 'From behind the railing, frame nearby terrain against the distant view.', '站在观景区栏杆内侧，把近处地形和远景同时取入画面。', '展望場所の柵の内側から手前の地形と遠景を一緒に収めます。'],
  ],
  m: [
    ['휴관일과 마지막 입장 시간을 먼저 확인하세요.', 'Check closing days and last admission before setting out.', '先查闭馆日和最晚入场时间。', '休館日と最終入館時刻を事前に確認しましょう。'],
    ['전시실의 촬영 표시를 보고, 촬영할 수 있는 곳에서는 플래시를 끄세요.', 'Read the gallery signs and turn off the flash where photography is allowed.', '先看展厅拍摄标识，允许拍摄时关掉闪光灯。', '展示室の撮影表示を確認し、撮影できる場所ではフラッシュを切ります。'],
  ],
  b: [
    ['물에 들어가기 전 해수욕장 개장 기간과 당일 안내를 확인하세요.', 'Check the swimming season and the day’s beach notices before entering the water.', '下水前查看泳季安排和当天公告。', '入水前に遊泳期間と当日の海岸の案内を確認しましょう。'],
    ['마른 모래에서 해안선을 비스듬히 찍으면 파도와 해변의 굴곡이 드러납니다.', 'Shoot diagonally along the shore from dry sand to show the surf and the curve of the beach.', '从干沙区斜拍海岸，把浪线和沙滩的弧度一起收入画面。', '乾いた砂浜から海岸線を斜めに撮ると、波と浜の曲線が入ります。'],
  ],
  w: [
    ['갈림길에서 돌아갈 방향을 확인하고 왕복할 시간을 남겨 두세요.', 'Allow time for the return and check your way back at junctions.', '预留回程时间，遇到岔路时记一下返回方向。', '往復の時間を見込み、分岐で戻る方向を確認しましょう。'],
    ['보행로를 막지 않는 공개 공간에서 주요 풍경과 주변을 함께 담으세요.', 'Stop at a public spot with room to pass and frame the subject with its surroundings.', '选不挡路的公共位置，把主体和周围环境一起拍进去。', '通路を妨げない場所から被写体と周囲の風景を一緒に撮ります。'],
  ],
  p: [
    ['작업 부두 주변에서는 어선과 차량의 작업 동선을 비워 주세요.', 'Leave room for working boats and vehicles near the quay.', '在作业码头附近给渔船和作业车辆留出通道。', '作業岸壁の周辺では漁船や車両の動線を空けてください。'],
    ['공개 보행로에서 어선과 방파제를 한 화면에 담으세요.', 'From the public walkway, frame boats against the breakwater.', '在公共步道找渔船与防波堤重叠的角度。', '公共の歩道から漁船と防波堤を一緒に撮ります。'],
  ],
  c: [
    ['이용할 시설과 프로그램을 정한 뒤 당일 예약과 접수 방식을 확인하세요.', 'Choose your activity and check how to book or check in that day.', '先确定要体验的项目，再查当天的预约和登记方式。', '利用したい体験を決め、当日の予約方法や受付を確認しましょう。'],
    ['입구나 공개 구역에서 장소의 특징을 담고 실내는 촬영 안내를 따르세요.', 'Photograph distinctive details from public areas and follow the venue’s signs indoors.', '在开放区域拍下场地特征，室内按现场标识拍摄。', '公開区画から特徴を撮り、屋内では撮影案内に従ってください。'],
  ],
  h: [
    ['국립공원 탐방로 통제 공지를 확인하고 계단을 내려오는 시간까지 고려하세요.', 'Check national park trail notices and allow time to descend the stairs.', '先查国家公园步道公告，并留足下台阶的时间。', '国立公園の登山道情報を確認し、階段を下る時間も見込みましょう。'],
    ['지정 전망 지점에서 암봉의 능선을 촬영하세요.', 'Photograph the rocky ridgeline from a designated lookout.', '在指定观景点拍摄岩峰连成的山脊。', '指定の展望地点から岩峰の稜線を撮りましょう。'],
  ],
  t: [
    ['법회가 열리면 조용히 이동하고 전각 입구의 안내를 따르세요.', 'Keep quiet near services and follow the signs at hall entrances.', '经过法会场所时保持安静，并遵循殿阁入口标识。', '法要の近くでは静かに歩き、建物入口の案内に従いましょう。'],
    ['공개 마당에서 전각과 주변 지형을 함께 담으세요.', 'Frame the temple halls and surrounding landscape from a public courtyard.', '在开放院落取景，把殿阁和周围地形一起拍下。', '公開の境内から伽藍と周囲の地形を一緒に撮ります。'],
  ],
  r: [
    ['가게마다 운영 시간이 다르므로 찾아갈 점포의 시간을 확인하세요.', 'Check the hours of the stall you want to visit. They vary by shop.', '营业时间因摊位而异，请先查想去的店。', '営業時間は店ごとに異なるので、目当ての店の時間を確認しましょう。'],
    ['이동 통로를 비워 두고 시장 간판이나 골목 전체를 담으세요.', 'Keep the aisle clear while photographing market signs or a view down a lane.', '在不挡通道的位置拍市场招牌或巷道全景。', '通路を空け、看板や市場の通りを撮りましょう。'],
  ],
};

export function copy(lang: Lang) {
  const i = languageIndex[lang];
  return {
    label: (key: keyof typeof labels) => labels[key][i],
    operator: (key: string) => operators[key]?.[i],
    tips: (kind: Kind) => tips[kind].map((line) => line[i]),
  };
}
