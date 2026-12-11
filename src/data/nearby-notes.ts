import { languageIndex, type Lang } from './nearby';

const notes: Record<string, string[]> = {
  'hwajinpo-lake': [
    '갈대가 보이는 호숫가에서 잠시 멈추고 물새를 찾는다. 겨울에는 철새가 찾아오므로 망원경이 있으면 유용하다. 해변 일정과 묶을 때는 화포리 호안과 바다 쪽 입구를 따로 지도에 저장한다.',
    'Pause on the lakeshore where you can see the reeds. Binoculars are useful for winter migrants. If you are visiting the beach too, save the Hwapo-ri lakeshore and the seafront entrance as separate stops.',
    '在看得见芦苇的湖岸停留片刻。冬季候鸟来访时，带望远镜更便于观察。若同游海滩，可分别保存花浦里湖岸和海滩入口两个导航点。',
    'ヨシが見える湖畔で足を止めよう。冬の渡り鳥の観察には双眼鏡が便利。海水浴場も訪れるなら、花浦里の湖岸と海側入口を別々に地図に保存しておこう。',
  ],
  'songjiho-observatory': [
    '2007년에 문을 연 관망타워다. 하절기에는 09:00–18:00(입장 17:20까지), 동절기에는 09:00–17:30(입장 16:40까지)이다. 물새를 볼 때는 먼저 호숫가 얕은 물과 수면의 경계를 살펴본다.',
    'The tower opened in 2007. Summer hours are 09:00–18:00 with last entry at 17:20. Winter hours are 09:00–17:30 with last entry at 16:40. Start scanning for birds in the shallows along the shore.',
    '观鸟塔于 2007 年开放。夏季 09:00–18:00，17:20 停止入场。冬季 09:00–17:30，16:40 停止入场。可先观察靠岸的浅水区，寻找停歇的水鸟。',
    '2007年に開館。夏季は09:00〜18:00（最終入場17:20）、冬季は09:00〜17:30（最終入場16:40）。水鳥を探すなら、まず岸辺の浅瀬に目を向けよう。',
  ],
  'geonbongsa-temple': [
    '능파교는 조선 후기 숙종 때 만든 돌다리다. 보행 동선을 막지 않는 곳에서 아치와 계곡을 함께 보고, 전각 쪽으로 이동할 때는 경내 안내를 따른다.',
    'The stone bridge dates to the late Joseon reign of King Sukjong. Look for a spot clear of the walkway where the arch and stream fit in the same view, then follow the temple signs to the halls.',
    '凌波桥是朝鲜王朝后期肃宗年间修筑的石桥。在不挡路的位置观察桥拱和溪流，再按寺内标识走向殿阁。',
    '凌波橋は朝鮮王朝後期、粛宗の時代に造られた石橋。通路を空けてアーチと渓流が一緒に見える場所を探し、伽藍へは境内の案内に従って進もう。',
  ],
  'namdaecheon-salmon-park': [
    '연어가 돌아오는 강이지만 데크에서는 갈대와 하구 풍경을 중심으로 일정을 잡는 편이 좋다. 물가에 내려가지 않고 전망대에서 갈대 사이로 펼쳐진 수면을 촬영한다.',
    'Salmon return to this river, but the boardwalk is best planned around the reed beds and estuary views. Use the viewing deck to photograph the water between the reeds.',
    '南大川是鲑鱼洄游的河流，栈道行程可重点安排芦苇地和河口景观。从观景台拍芦苇之间的水面即可。',
    'サケが遡上する川だが、デッキ散策ではヨシ原と河口の景観を中心に予定を立てよう。展望台からヨシの間に見える水面を撮影できる。',
  ],
  'jukdo-pavilion-trail': [
    '죽도는 예전에는 섬이었고 지금은 육지와 연결된다. 인구 해변에서 이어 걷는다면 솔숲과 대숲 구간을 거쳐 바다가 열리는 전망대까지 오르는 시간을 따로 잡는다.',
    'Jukdo was once an island and is now connected to the mainland. If you are coming from Ingu Beach, allow extra time for the climb through pines and bamboo before the sea opens up at the lookout.',
    '竹岛原是一座岛，如今已与陆地相连。从仁邱海滩接着走的话，记得为穿过松林、竹林和登观景台留出时间。',
    '竹島はかつて島だったが、現在は陸続き。仁邱海岸から続けて歩くなら、松林と竹林を抜けて展望台まで上る時間を見込もう。',
  ],
  'sottongnyeong-village': [
    '마을 안내판에서 걸을 길을 먼저 정하고 민가 마당과 경작지에는 들어가지 않는다. 농촌 체험을 계획한다면 일반 산책과 별도로 운영 일정과 접수 장소를 확인한다.',
    'Use the village map to choose a walk and stay out of residential yards and fields. For a farm activity, check its schedule and meeting point separately.',
    '先在村口导览图前选好散步路线，请勿进入民宅院落或耕地。想参加农事体验时，另查活动时间和签到地点。',
    '集落案内図で散策路を決め、民家の庭や耕作地には入らない。農村体験に参加する場合は、開催日時と受付場所を別途確認しよう。',
  ],
};

export function placeNote(slug: string, lang: Lang) {
  return notes[slug]?.[languageIndex[lang]];
}
