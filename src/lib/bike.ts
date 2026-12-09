import type { Lang } from './i18n';
import bikeData from '../data/bike.json';

export type BikeCat = 'pla' | 'mola';
export type Diff = 'easy' | 'mid' | 'hard';
export interface BikeRoute {
  cat: BikeCat; n: number; name: string; slug: string; diff: Diff; km: number; gain: number;
  start: string; via: string; note: string | null; loop: string | null; oneway?: boolean;
  gpx: string | null;
  src?: Record<Lang, string>; desc?: Record<Lang, string>; family?: boolean;
  links: { rwgps: string | null; wikiloc: string | null; outdooractive: string | null; komoot: string | null };
  poly: [number, number][] | null; prof: [number, number][] | null;
}
export const routes = bikeData as unknown as BikeRoute[];
export const CATS: BikeCat[] = ['pla', 'mola'];

export const CAT: Record<BikeCat, { label: Record<Lang, string>; claim: Record<Lang, string>; intro: Record<Lang, string>; map: string }> = {
  pla: { label: {"it": "L'isola piana", "de": "Die flache Insel", "en": "The flat island", "es": "La isla llana"}, claim: {"it": "Tra saline, spiagge e fari", "de": "Zwischen Salinen, Stränden und Leuchttürmen", "en": "Among salt pans, beaches and lighthouses", "es": "Entre salinas, playas y faros"}, intro: {"it": "Le strade e le vie verdi della parte occidentale, quasi tutte in piano: dal porto della Savina a Es Pujols e da Sant Francesc al Cap de Barbaria.", "de": "Straßen und grüne Wege im flachen Westen: vom Hafen La Savina nach Es Pujols und von Sant Francesc zum Cap de Barbaria.", "en": "The roads and green routes of the flat western side: from La Savina harbour to Es Pujols and from Sant Francesc to Cap de Barbaria.", "es": "Las carreteras y rutas verdes del oeste, casi todo llano: del puerto de La Savina a Es Pujols y de Sant Francesc al Cap de Barbaria."}, map: '' },
  mola: { label: {"it": "La Mola", "de": "La Mola", "en": "La Mola", "es": "La Mola"}, claim: {"it": "L'altopiano sopra il mare", "de": "Das Hochplateau über dem Meer", "en": "The plateau above the sea", "es": "La meseta sobre el mar"}, intro: {"it": "L'unica vera salita dell'isola, da Es Caló al Pilar de la Mola, e il rettilineo fino al faro sulla scogliera.", "de": "Der einzige echte Anstieg der Insel, von Es Caló nach El Pilar de la Mola, und die Gerade bis zum Leuchtturm an der Klippe.", "en": "The island’s only real climb, from Es Caló to El Pilar de la Mola, and the straight road to the lighthouse on the cliff.", "es": "La única subida de verdad de la isla, de Es Caló al Pilar de la Mola, y la recta hasta el faro sobre el acantilado."}, map: '' },
};

export const DIFF: Record<Diff, Record<Lang, string>> = {
  easy: { it: 'Facile', de: 'Leicht', en: 'Easy', es: 'Fácil' },
  mid: { it: 'Intermedio', de: 'Mittel', en: 'Intermediate', es: 'Intermedia' },
  hard: { it: 'Difficile', de: 'Schwer', en: 'Hard', es: 'Difícil' },
};

export const NOTES: Record<string, Record<Lang, string>> = {
  pujols: {"it": "Tutto in piano, adatto a tutti. Sola andata; si torna sulla stessa strada.", "de": "Ganz flach, für alle geeignet. Einfache Strecke; zurück auf demselben Weg.", "en": "Completely flat, suitable for everyone. One way; return the same way.", "es": "Todo llano, apto para todos. Solo ida; se vuelve por el mismo camino."},
  barbaria: {"it": "Leggera salita nel tratto finale. Al tramonto c'è molta gente: luci accese. Sola andata.", "de": "Leichter Anstieg am Ende. Bei Sonnenuntergang viel Betrieb: Licht an. Einfache Strecke.", "en": "A gentle climb at the end. Busy at sunset: lights on. One way.", "es": "Ligera subida al final. Al atardecer hay mucha gente: luces encendidas. Solo ida."},
  pujada: {"it": "La salita più impegnativa dell'isola, circa 140 metri. Sola andata, adatta all'e-bike.", "de": "Der anspruchsvollste Anstieg der Insel, etwa 140 Höhenmeter. Einfache Strecke, gut mit E-Bike.", "en": "The island’s hardest climb, about 140 metres. One way, suited to e-bikes.", "es": "La subida más exigente de la isla, unos 140 metros. Solo ida, apta para e-bike."},
  farmola: {"it": "In piano, breve. Al faro non sporgerti oltre i muretti. Sola andata.", "de": "Flach und kurz. Am Leuchtturm nicht über die Mauern lehnen. Einfache Strecke.", "en": "Flat and short. At the lighthouse, stay behind the walls. One way.", "es": "Llano y corto. En el faro no pases de los muretes. Solo ida."},
};

export const fmtKm = (km: number, lang: Lang) => (lang === 'en' ? String(km) : String(km).replace('.', ','));

export const oneWay = (r: BikeRoute) => !!r.oneway;

/** Percorso SVG dalla traccia, in un riquadro w×h */
export function routePath(poly: [number, number][] | null, w = 400, h = 300, pad = 16) {
  if (!poly || poly.length < 2) return { d: '', start: null as null | [number, number] };
  const lat0 = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  const k = Math.cos((lat0 * Math.PI) / 180);
  const xs = poly.map((p) => p[0] * k), ys = poly.map((p) => -p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const s = Math.min((w - 2 * pad) / (maxx - minx || 1), (h - 2 * pad) / (maxy - miny || 1));
  const ox = (w - (maxx - minx) * s) / 2, oy = (h - (maxy - miny) * s) / 2;
  const pts = xs.map((x, i) => [ox + (x - minx) * s, oy + (ys[i] - miny) * s] as [number, number]);
  return { d: 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), start: pts[0] };
}

/** Profilo altimetrico SVG */
export function profilePath(prof: [number, number][] | null, w = 800, h = 160, pad = 6) {
  if (!prof || prof.length < 2) return { line: '', area: '', min: 0, max: 0 };
  const maxd = prof[prof.length - 1][0] || 1;
  const es = prof.map((p) => p[1]);
  const min = Math.min(...es), max = Math.max(...es);
  const sy = (h - 2 * pad) / (max - min || 1);
  const pts = prof.map((p) => [(p[0] / maxd) * w, h - pad - (p[1] - min) * sy]);
  const line = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  return { line, area: line + `L${w} ${h}L0 ${h}Z`, min: Math.round(min), max: Math.round(max) };
}
