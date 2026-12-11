import { languageIndex, type Lang } from './nearby';

type Translation = [string, string, string, string];
interface Guide {
  highlights: Translation;
  transport: Translation;
  visit: Translation;
  photo: Translation;
  question: Translation;
  answer: Translation;
}

const guides: Record<string, Guide> = {
  'hwajinpo-lake': {
    highlights: [
      '화진포호는 바다 쪽 모래 지형이 물길을 가로막아 형성된 석호다. 화포리 호안에서는 바다가 바로 보이는 해변과 달리 물가가 잔잔하고 갈대가 수면을 가린다. 호수 주변에 옛 별장이 자리 잡은 데에는 동해와 석호를 함께 볼 수 있는 지형이 한몫했다.',
      'A sandy barrier formed Hwajinpo Lagoon by separating the water from the East Sea. At the Hwapo-ri shoreline, calm water and reed beds create a different landscape from the exposed beach. The setting between lagoon and sea also drew the people who built summer villas around the lake.',
      '花津浦湖是沙洲隔开东海后形成的潟湖。花浦里一侧的湖水平缓，芦苇从岸边延伸到水面，与面向外海的沙滩风景不同。湖与海相邻的地形，也吸引了过去在此修建别墅的人。',
      '花津浦湖は砂州が東海を隔ててできた潟湖です。花浦里の湖岸は外海に面した浜辺と異なり、水面が穏やかでヨシが岸から広がります。湖と海を望む地形にひかれ、かつて湖の周辺には別荘が建てられました。',
    ],
    transport: [
      '호수 산책이 목적이면 화포리 호안을 출발점으로 잡으세요. 간성에서 버스를 탄다면 죽정1리 정류장이 안내되는 노선의 당일 시간표와 하차 후 도보 구간을 확인하세요.',
      'Set your arrival point on the Hwapo-ri shore for a lake walk. If coming by bus from Ganseong, check the current service to Jukjeong 1-ri and the walking route from the stop.',
      '以湖畔散步为主时，从花浦里湖岸出发。从杆城搭公交，可查停靠竹亭一里的当天班次，并把下车后的步行段算进去。',
      '湖畔散策なら花浦里の湖岸を起点に。杆城からバスで行く場合は、竹亭1里停留所への当日の便と、下車後の徒歩ルートを調べておきましょう。',
    ],
    visit: [
      '호안의 공개 길에서 물새를 살피고 해변도 갈 계획이라면 산책 시간을 두 구간으로 나누세요.',
      'Watch waterbirds from the public lakeside path. If you are also visiting the beach, allow time for each shoreline.',
      '在公共湖畔步道观察水鸟。如果还想去海滩，给两段岸线分别留出散步时间。',
      '湖岸の公開歩道から水鳥を探しましょう。海水浴場へも行くなら、湖岸と海岸にそれぞれ散策時間を取ります。',
    ],
    photo: [
      '화포리 호안에서 갈대를 가까운 전경에, 건너편 산줄기를 원경에 넣으세요. 철새는 물가로 따라가지 않고 멀리서 촬영합니다.',
      'On the Hwapo-ri shore, frame reeds in the foreground and the hills across the lake behind them. Photograph birds from a distance without following them into the reeds.',
      '从花浦里湖岸取景，近处放芦苇，远处留出对岸山线。拍候鸟时留在步道上，用长焦拉近。',
      '花浦里の湖岸で手前にヨシ、奥に対岸の山並みを入れます。渡り鳥は歩道から離れず、望遠で撮りましょう。',
    ],
    question: ['호수와 해변은 같은 곳인가요?', 'Are the lake and beach the same stop?', '湖和海滩是同一个游览点吗？', '湖と海水浴場は同じ場所ですか？'],
    answer: ['호수는 석호 안쪽 물가, 해수욕장은 동해 쪽 모래사장입니다. 지도에 두 목적지를 저장해 각각 찾아가세요.', 'The lake walk follows the inner lagoon. Hwajinpo Beach is on the East Sea side. Save both stops separately.', '湖畔步道在潟湖内侧，花津浦海滩在东海一侧。导航时分别保存两个地点。', '湖畔は潟湖の内側、海水浴場は東海側の砂浜です。地図には二つの目的地を別々に保存してください。'],
  },
  'songjiho-observatory': {
    highlights: [
      '2007년 개관한 4층 관망타워는 호수 가까이에서 보기 어려운 석호의 윤곽을 위에서 보여 준다. 전시 공간에서는 물새의 형태를 살펴보고, 전망층에서는 호수 가장자리의 얕은 물을 훑어 보세요.',
      'The four-storey tower opened in 2007 and gives an elevated view of the lagoon’s outline. See how waterbirds differ in the exhibits, then scan the shallows from the viewing floor.',
      '四层观鸟塔于 2007 年开放。从高处能看清在湖边难以辨认的潟湖轮廓。先在展区辨认水鸟形态，再到观景层观察近岸浅水。',
      '2007年に開館した4階建ての観望タワーからは、湖畔では分かりにくい潟湖の輪郭が見えます。展示で水鳥の形を見比べ、展望階から岸辺の浅瀬を探しましょう。',
    ],
    transport: ['죽왕면 동해대로 6021이 타워 입구입니다. 간성에서 버스로 갈 때는 송지호공원 정류장 이후 도보 구간을 확인하세요.', 'Use 6021 Donghae-daero in Jugwang-myeon for the tower entrance. From Ganseong by bus, check the walk from the Songjiho Park stop.', '观鸟塔入口在竹旺面东海大路 6021 号。从杆城搭公交时，查松池湖公园站到塔入口的步行路线。', 'タワー入口は竹旺面東海大路6021です。杆城からバスを利用する場合は、松池湖公園停留所からの徒歩ルートを確認してください。'],
    visit: ['전망 위주라면 입장 마감 전에 올라가세요. 호숫가 산책은 타워 관람 뒤에 배치하면 동선이 단순합니다.', 'Visit the tower before last admission, then leave the lakeside walk for afterwards.', '先在停止入场前参观观鸟塔，再安排湖边散步，行程更顺。', '最終入場までにタワーを訪ね、湖畔の散歩はその後に回すと巡りやすくなります。'],
    photo: ['전망층에서 석호 굽이와 맞은편 산줄기를 함께 담으세요. 창가에서는 렌즈를 유리 가까이 대면 반사가 줄어듭니다.', 'From the viewing floor, frame a bend in the lagoon with the hills opposite. At the window, bring your lens close to the glass to reduce reflections.', '在观景层把潟湖弯岸和对岸山线放在同一画面。隔窗拍摄时，镜头靠近玻璃可以减少反光。', '展望階から潟湖の湾曲と対岸の山並みを一緒に収めます。窓越しならレンズをガラスに近づけると映り込みを抑えられます。'],
    question: ['겨울에는 몇 시까지 입장할 수 있나요?', 'What is the winter last-admission time?', '冬季最晚几点入场？', '冬季の最終入場は何時ですか？'],
    answer: ['겨울에는 16:40에 입장을 마감하고 17:30에 문을 닫습니다. 여름에는 각각 17:20, 18:00입니다.', 'Winter last admission is 16:40 and closing is 17:30. In summer the respective times are 17:20 and 18:00.', '冬季 16:40 停止入场，17:30 闭馆。夏季分别为 17:20 和 18:00。', '冬季は16:40が最終入場で、17:30に閉館です。夏季はそれぞれ17:20と18:00です。'],
  },
  'geonbongsa-temple': {
    highlights: ['문헌에는 6세기 무렵 창건된 것으로 전해진다. 조선 후기 능파교는 계곡을 건너 대웅전과 극락전 쪽 영역을 잇는 돌다리다. 다리 옆에서 아치 아래 물길과 양쪽 전각의 배치를 함께 살펴보세요.', 'Written records trace the temple to around the sixth century. The late-Joseon stone arch of Neungpagyo connects the areas of the Daeungjeon and Geungnakjeon halls. From beside the bridge, look at the stream below and how the halls sit on either side.', '文献记载乾凤寺约建于 6 世纪。朝鲜王朝后期修筑的凌波桥横跨溪谷，连通大雄殿与极乐殿所在区域。站在桥边可一并观察拱下水流和两侧殿阁的布局。', '文献では6世紀ごろの創建とされます。朝鮮王朝後期の石造アーチ橋・凌波橋は、大雄殿と極楽殿の一帯を結びます。橋の脇から、アーチの下の流れと両側の伽藍の配置を眺めましょう。'],
    transport: ['거진읍 건봉사로 723을 목적지로 지정하세요. 대중교통을 이용한다면 간성이나 거진에서 사찰까지의 연결편과 돌아오는 교통편을 함께 정하세요.', 'Navigate to 723 Geonbongsa-ro in Geojin-eup. If relying on public transport, plan the last connection from Ganseong or Geojin and the return before setting off.', '导航到巨津邑乾凤寺路 723 号。搭公共交通时，先安排从杆城或巨津进寺的最后一段车程和返程。', '巨津邑の乾鳳寺路723へ。公共交通なら、杆城か巨津から寺までの接続と帰りの便を先に決めておきましょう。'],
    visit: ['능파교에서 잠시 멈춰 경내 배치를 본 뒤 전각을 둘러보세요. 예불 중에는 법당 출입구와 통로를 비워 둡니다.', 'Pause at Neungpagyo to get your bearings before visiting the halls. Leave entrances and passageways clear during worship.', '先在凌波桥附近看清寺院布局，再逐一参观殿阁。遇到礼佛时给佛堂出入口和通道留出空间。', 'まず凌波橋で境内の配置をつかんでから伽藍へ。礼拝中は堂の出入口と通路を空けておきます。'],
    photo: ['다리 옆 공개 통행로의 넓은 쪽에서 돌 아치와 뒤편 전각을 함께 담으세요.', 'From a wider part of the public path beside the bridge, frame the stone arch with the hall behind it.', '从桥旁较宽的公共通道取景，把石拱和后方殿阁一起拍进去。', '橋の脇の広い通路から、石のアーチと奥の伽藍を一緒に収めます。'],
    question: ['능파교만 보고 돌아갈 수 있나요?', 'Can I visit just Neungpagyo Bridge?', '可以只参观凌波桥吗？', '凌波橋だけ見学できますか？'],
    answer: ['입구에서 능파교를 첫 목적지로 잡으면 전각 관람을 이어가거나 같은 길로 돌아오기 쉽습니다.', 'Make the bridge your first stop. From there, continue to the temple halls or return by the entrance path.', '从入口先走到凌波桥。看完可继续进殿阁区，也可沿来路返回。', '入口から凌波橋を最初の目的地にすると、伽藍まで進むことも、来た道を戻ることもできます。'],
  },
  'namdaecheon-salmon-park': {
    highlights: ['남대천은 동해로 흘러드는 연어 회귀 하천이다. 조산리 하류의 목재 데크와 전망대는 갈대밭 사이로 이어져, 물가에 내려가지 않고도 하구의 지형을 관찰할 수 있다.', 'Namdaecheon flows into the East Sea and is a river where salmon return. On the lower banks at Josan-ri, wooden boardwalks and lookouts let you see how the estuary meets the reeds without leaving the trail.', '南大川流向东海，是鲑鱼洄游的河流。造山里下游的木栈道和观景台穿过芦苇区，沿步道就能观察河口地形。', '南大川は東海へ流れ込むサケの回帰河川です。造山里の下流には木のデッキと展望台があり、歩道上から河口とヨシ原の境目を観察できます。'],
    transport: ['양양읍 조산리 86-7의 생태공원 입구를 지정하세요. 양양읍에서 이동할 때는 강의 반대편이 아닌 조산리 강변으로 접근합니다.', 'Navigate to the park entrance at 86-7 Josan-ri. From Yangyang town, approach along the Josan-ri bank of the river.', '导航设置为襄阳邑造山里 86-7 的生态公园入口。从襄阳邑出发，沿造山里一侧河岸进入。', '襄陽邑造山里86-7の生態公園入口へ。襄陽邑からは造山里側の川岸を目指します。'],
    visit: ['짧게 걷고 싶다면 조산리 입구에서 첫 전망대까지 갔다 돌아오세요. 데크가 젖은 날은 추월할 때 여유를 두세요.', 'For a short walk, go as far as the first lookout from the Josan-ri entrance and turn back. Allow room when passing others on wet boards.', '想轻松走一段，可从造山里入口走到第一个观景台后折返。栈道湿滑时，超越前方游客要留足空间。', '短い散歩なら造山里の入口から最初の展望台までを往復します。デッキがぬれている日は、すれ違う時に間隔を取りましょう。'],
    photo: ['전망대에서 데크 난간을 화면 아래에 두고 갈대 너머 강줄기를 담으세요.', 'From a lookout, place the boardwalk railing low in the frame and photograph the river beyond the reeds.', '站在观景台，把栈道栏杆放在画面下缘，拍芦苇外的河道。', '展望台からデッキの手すりを画面下に置き、ヨシ原の向こうの流れを撮りましょう。'],
    question: ['산책하면 연어를 볼 수 있나요?', 'Will I see salmon from the boardwalk?', '散步时一定能看到鲑鱼吗？', 'デッキからサケが見られますか？'],
    answer: ['연어 회귀는 계절에 따라 달라집니다. 평소에는 하구 풍경과 갈대를 관찰하고, 연어에 초점을 둔 방문이라면 양양군의 계절 행사 일정을 확인하세요.', 'Salmon returns are seasonal. For an ordinary visit, enjoy the estuary and reeds. For a salmon-focused trip, check the county’s seasonal programmes.', '鲑鱼按季节洄游。日常到访以河口和芦苇景观为主。专程看鲑鱼时，先查襄阳郡当季活动。', 'サケの遡上には季節があります。普段は河口とヨシ原の散策を楽しみ、サケが目的なら郡の季節行事を確認してください。'],
  },
  'jukdo-pavilion-trail': {
    highlights: ['예전 섬이었던 죽도는 지금은 육지와 연결된다. 죽도정은 숲속 정자이고, 2017년 들어선 철골 전망대는 대나무의 인상을 살린 격자 구조가 특징이다. 숲길에서 벗어나면 인구와 죽도 쪽 해안이 차례로 열린다.', 'Jukdo was once an island and is now linked to the mainland. The pavilion sits among trees. The steel observatory opened in 2017, with a lattice inspired by bamboo. As you emerge from the woods, look for Ingu Beach and the coast toward Jukdo Beach.', '竹岛过去是岛，如今与陆地相连。竹岛亭藏在树林间，2017 年建成的钢结构展望台则以竹子为灵感做成格栅。走出林间，可分辨仁邱与竹岛两侧的海岸。', 'かつて島だった竹島は現在、陸続きです。竹島亭は林の中にあり、2017年に開いた鉄骨の展望台は竹をイメージした格子が特徴です。林を抜けたら、仁邱側と竹島海岸側の浜を見比べましょう。'],
    transport: ['현남면 인구리의 죽도정 등산로 입구로 가세요. 해변과 묶어 걸을 때는 인구리 바닷가에서 오르막 시작점을 찾아 정상까지 걸어갑니다.', 'Head for the Jukdojeong trail entrance in Ingu-ri. If combining it with a beach visit, find the uphill path from the Ingu-ri waterfront and continue on foot.', '先到县南面仁邱里的竹岛亭步道入口。与海滩同游时，从仁邱里海边找上坡起点，再步行登高。', '県南面仁邱里にある竹島亭の登り口へ。海岸と一緒に巡るなら、仁邱里の海辺から登り始める場所を探して歩きます。'],
    visit: ['모래사장 산책 시간과 정상까지 오르는 시간을 따로 잡으세요. 데크나 계단이 젖은 날에는 속도를 줄입니다.', 'Budget separately for the beach walk and the climb. Slow down on wet decking or steps.', '海滩散步和登高分开安排时间。遇到潮湿的木板或台阶时放慢脚步。', '浜辺の散歩と展望台までの登りには別々に時間を取りましょう。デッキや階段がぬれている時はゆっくり進みます。'],
    photo: ['죽도정 가까이에서는 처마와 소나무를, 전망대에서는 반대편으로 펼쳐지는 두 해변의 굴곡을 담으세요.', 'At the pavilion, frame the eaves with the pines. From the lookout, photograph the curves of the beaches on either side.', '在竹岛亭附近拍檐角与松树，登上展望台后再拍两侧海滩的弧线。', '竹島亭のそばでは軒と松を、展望台からは左右に広がる浜の曲線を撮ります。'],
    question: ['인구해변에서 걸어서 갈 수 있나요?', 'Can I walk there from Ingu Beach?', '可以从仁邱海滩步行过去吗？', '仁邱海岸から歩けますか？'],
    answer: ['인구리 해안에서 죽도정 방향으로 이어 걸을 수 있습니다. 숲길 오르막과 계단이 있어 해변 산책보다 시간을 더 잡으세요.', 'Yes. Continue from the Ingu-ri shore toward Jukdojeong. Leave extra time for the uphill forest path and steps.', '可以从仁邱里海边接着走往竹岛亭。林间有上坡和台阶，要比单纯散步多留一些时间。', '仁邱里の海岸から竹島亭へ歩けます。林の上り坂と階段があるので、浜辺を散歩する時より余裕を見てください。'],
  },
  'sottongnyeong-village': {
    highlights: ['진부령 계곡과 북천 사이의 마을이다. 마을길과 산림, 경작지가 맞닿아 있어 바닷가의 고성과 다른 풍경을 보여 준다. 농촌체험휴양마을에서는 농산물 수확, 음식 만들기, 숲 체험 등이 계절과 운영 일정에 맞춰 마련된다.', 'This village sits between the Jinburyeong valley and Bukcheon. Lanes, cultivated fields and forest meet here, far from Goseong’s seafront scenery. The rural experience village schedules activities such as harvesting, food making and forest visits by season.', '村子位于真富岭溪谷与北川之间，村路、农田与山林彼此相接，展现高城内陆的山村景观。农事体验村会按季节安排采收、食物制作和森林体验等活动。', '陳富嶺の渓谷と北川の間の集落です。集落道、畑、山林が接し、高城の海岸とは異なる山里の風景が広がります。農村体験村では季節ごとに収穫や食作り、森林体験などを開催します。'],
    transport: ['간성읍 소똥령마을길 82를 산책 출발점으로 삼으세요. 체험을 예약했다면 안내받은 집결지를 지도에 따로 저장합니다.', 'Use 82 Sottongnyeongmaeul-gil in Ganseong-eup as the walking start. If you book a programme, save its meeting point separately.', '以杆城邑小东岭村路 82 号为散步起点。预约了体验活动时，把通知中的集合点单独保存。', '杆城邑ソットンニョン村道82を散策の起点に。体験を予約したら、案内された集合場所も別に地図へ保存しましょう。'],
    visit: ['안내판에서 골목 방향을 잡고 공개 마을길을 걸으세요. 주민의 마당이나 밭에 들어가기 전에는 먼저 물어봅니다.', 'Get your bearings at the village map and stay on public lanes. Ask first before entering a resident’s yard or field.', '先看村口导览图，沿公共村路散步。进入民宅院落或田地前先征得同意。', '集落案内図で方向を確認し、公開の道を歩きます。民家の庭や畑に入る場合は先に許可を得てください。'],
    photo: ['안내판 부근의 공개 길에서 마을길과 뒤쪽 산줄기가 이어지는 구도를 잡으세요.', 'From the public lane by the village map, frame the road leading toward the wooded hills.', '在导览图旁的公共村路上，把村道和背后的山线一起拍进去。', '案内図のそばの公開道から、集落道が奥の山並みへ続く構図を探します。'],
    question: ['농사 체험은 산책과 함께 바로 할 수 있나요?', 'Can I join a farm activity during a walk?', '散步时可以直接参加农事体验吗？', '散策の途中で農村体験に参加できますか？'],
    answer: ['산책과 체험은 따로 계획하세요. 참가하려면 체험 운영 일정과 집결지를 마을 운영처에 먼저 확인하세요.', 'Plan the walk and the activity separately. Contact the village operator first to confirm the programme date and meeting point.', '村路散步与农事体验分开安排。想参加活动，先向村方确认时间和集合点。', '散策と体験は別々に計画し、体験の日程と集合場所を村の運営先に確認してから訪ねましょう。'],
  },
};

export function guideFor(slug: string, lang: Lang) {
  const guide = guides[slug];
  if (!guide) return undefined;
  const i = languageIndex[lang];
  return {
    highlights: guide.highlights[i],
    transport: guide.transport[i],
    visit: guide.visit[i],
    photo: guide.photo[i],
    question: guide.question[i],
    answer: guide.answer[i],
  };
}
