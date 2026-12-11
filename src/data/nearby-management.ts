import { languageIndex, type Lang } from './nearby';

const records: Record<string, { summary: string[]; sources: string[] }> = {
  'hwajinpo-lake': {
    summary: [
      '고성군이 화진포 관광지의 공공 편의시설을 정비하고 관광지 조성 사업을 맡습니다.',
      'Goseong County maintains public visitor facilities and leads development within the Hwajinpo tourism area.',
      '高城郡负责花津浦旅游区的公共游览设施维护和旅游区建设。',
      '高城郡が花津浦観光地の公共利用施設の整備と観光地の造成事業を担当します。',
    ],
    sources: [
      'https://gwcouncil.gwgs.go.kr/user_assembly/user_minutes_iframe?ccm_idx=1097',
      'https://state.gwd.go.kr/forest/announce?articleSeq=273016',
    ],
  },
  'songjiho-observatory': {
    summary: [
      '고성군이 송지호관망타워의 시설 정비와 관리를 담당합니다.',
      'Goseong County maintains and manages the observation tower facilities.',
      '高城郡负责松池湖观鸟塔设施的维护与管理。',
      '高城郡が松池湖観望タワーの施設整備と管理を担当します。',
    ],
    sources: ['https://gwcouncil.gwgs.go.kr/user_assembly/user_minutes_iframe?ccm_idx=1097'],
  },
  'geonbongsa-temple': {
    summary: [
      '사찰 경내는 건봉사가 운영하며, 국가유산청은 사적 고성 건봉사지의 관리단체로 고성군을, 보물 능파교의 관리단체로 건봉사를 지정하고 있습니다.',
      'Geonbongsa operates the temple grounds. Korea Heritage Service lists Goseong County as manager of the designated historic site and Geonbongsa as manager of Neungpagyo Bridge.',
      '乾凤寺负责寺院运营。韩国国家遗产厅登记的乾凤寺址保护管理方为高城郡，凌波桥的管理方为乾凤寺。',
      '境内は乾鳳寺が運営します。韓国国家遺産庁は、史跡の乾鳳寺址の管理団体を高城郡、宝物の凌波橋の管理団体を乾鳳寺としています。',
    ],
    sources: [
      'https://digital.khs.go.kr/heri/heriDetail.do?ctptNo=1333205690000&ctptUid=13923032581807000011',
      'https://heritage.go.kr/heri/cul/culSelectRegionList.do?ccbaLcto=42&s_ctcd=32',
    ],
  },
  'namdaecheon-salmon-park': {
    summary: [
      '양양군 산림녹지과 공원녹지팀이 남대천 녹지 조성과 유지관리를 담당합니다.',
      'Yangyang County’s Parks and Green Spaces Team maintains the Namdaecheon green spaces.',
      '襄阳郡山林绿地科公园绿地组负责南大川绿地建设与养护。',
      '襄陽郡の山林緑地課公園緑地チームが南大川の緑地整備と維持管理を担当します。',
    ],
    sources: ['https://yyatc.yangyang.go.kr/gw/portal/yyc_yyintro_cguide_business?curPage=2&mode=listForm&searchGroup=43510620000'],
  },
  'jukdo-pavilion-trail': {
    summary: [
      '양양군이 죽도 전망대를 조성하고 죽도정 연결 산책로를 정비했습니다. 방문 안내는 양양군 관광 포털에서 제공합니다.',
      'Yangyang County built the lookout and refurbished the path connecting it to Jukdojeong. The county tourism portal provides visitor information.',
      '襄阳郡建设了竹岛展望台，并整修了连接竹岛亭的步道。游览信息由襄阳郡旅游门户发布。',
      '襄陽郡が竹島展望台を整備し、竹島亭につながる遊歩道を改修しました。見学案内は郡の観光サイトで確認できます。',
    ],
    sources: [
      'https://tour.yangyang.go.kr/pub/yy10view.do?mode=v&seq=167',
      'https://www.khan.co.kr/article/201704061145001',
    ],
  },
  'sottongnyeong-village': {
    summary: [
      '고성군은 장신리 소똥령 숨터 시설 운영·관리를 소똥령농촌체험휴양마을 영농조합법인에 위탁했습니다.',
      'Goseong County entrusted operation and maintenance of the Sottongnyeong visitor facilities to the Sottongnyeong Rural Experience Village Farming Cooperative.',
      '高城郡将长新里小东岭休憩设施的运营与维护委托给小东岭农事体验休闲村营农合作法人。',
      '高城郡は長新里のソットンニョン休憩施設の運営・管理を、ソットンニョン農村体験休養村営農組合法人に委託しています。',
    ],
    sources: [
      'https://gwcouncil.gwgs.go.kr/user_assembly/user_minutes_iframe?ccm_idx=2560',
      'https://www.data.go.kr/data/15013113/fileData.do',
    ],
  },
};

export function managementFor(slug: string, lang: Lang) {
  const record = records[slug];
  return record && { summary: record.summary[languageIndex[lang]], sources: record.sources };
}
