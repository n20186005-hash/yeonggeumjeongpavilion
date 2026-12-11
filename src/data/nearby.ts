import routeData from './routes.txt?raw';
import raw from './places.txt?raw';
import photoSources from './photos.json';
import { languagesList } from '../i18n/ui';

export type Lang = typeof languagesList[number];
export const languageIndex = { ko: 0, en: 1, zh: 2, ja: 3 };
export const regions = {
  S: ['속초시', 'Sokcho', '束草市', '束草市'],
  G: ['고성군', 'Goseong County', '高城郡', '高城郡'],
  Y: ['양양군', 'Yangyang County', '襄阳郡', '襄陽郡'],
};
export type Region = keyof typeof regions;
export type Kind = 'v' | 'm' | 'b' | 'w' | 'p' | 'c' | 'h' | 't' | 'r';
export const areas = Object.keys(regions) as Region[];

const namedSources: Record<string, string> = {
  'songjiho-observatory': 'https://access.visitkorea.or.kr/ms/detail.do?cotId=c1a081a3-74d6-4d53-bccd-1f43597cd66e',
  'geonbongsa-temple': 'https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaAsno=0005690000000&ccbaCpno=1333205690000&ccbaCtcd=32&ccbaKdcd=13&pageNo=1_1_1_0',
  'namdaecheon-salmon-park': 'https://tour.yangyang.go.kr/pub/yy10view.do?mode=v&seq=15',
  'sottongnyeong-village': 'https://ontrip.kr/travel-guides/details/128412',
  'osan-ri-prehistory-museum': 'https://yangyang.go.kr/gw/osm',
  'sokcho-lighthouse': 'https://www.gangwon.to/gwtour/only/attraction?articleSeq=310',
};

const routes = new Map(routeData.trim().split('\n').map((line) => {
  const [slug, ...translations] = line.split('|');
  return [slug, translations.map((translation) => translation.split(' → '))];
}));

export const places = raw.trim().split('\n').map((line) => {
  const [slug, id, region, ko, en, zh, ja, street, kind, fee, operator, hours, ...intro] = line.split('|');
  const area = region as Region;
  const town = regions[area][0];
  const address = `강원특별자치도 ${town} ${street}`;
  const mapName = slug === 'sottongnyeong-village' ? '소똥령농촌체험휴양마을' : ko;
  const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${mapName} ${address}`);
  const photoSource = (photoSources as Record<string, string>)[slug];
  return {
    slug, names: [ko, en, zh, ja], area, address, map, kind: kind as Kind, fee, operator, hours, intro, routes: routes.get(slug)!,
    source: namedSources[slug] ?? `https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=${id}`,
    photoSource, photo: photoSource ? `/nearby/${slug}.webp` : undefined,
  };
});
export const pathFor = (lang: Lang, slug?: string) => `/${lang}/nearby/${slug ? slug + '/' : ''}`;
