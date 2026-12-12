// Approximate geography for Chennai. Centres are APPROXIMATE (± a few hundred metres,
// good enough to name the neighbourhood) and must never be presented as precise places.
// Everything here is pure math + a static table, so it needs no database and is trivially testable.

// ~50 labelled Chennai area centres: [name, lat, lng].
export const AREA_CENTRES = [
  ['Anna Nagar', 13.0878, 80.2160], ['T Nagar', 13.0418, 80.2341], ['Adyar', 13.0067, 80.2570],
  ['Velachery', 12.9791, 80.2210], ['Mylapore', 13.0339, 80.2698], ['Tambaram', 12.9249, 80.1000],
  ['Guindy', 13.0067, 80.2206], ['Kodambakkam', 13.0524, 80.2246], ['Perambur', 13.1180, 80.2330],
  ['Besant Nagar', 13.0002, 80.2668], ['Porur', 13.0360, 80.1560], ['Saidapet', 13.0212, 80.2230],
  ['Egmore', 13.0732, 80.2609], ['Nungambakkam', 13.0569, 80.2425], ['Royapettah', 13.0557, 80.2629],
  ['Thiruvanmiyur', 12.9830, 80.2594], ['Sholinganallur', 12.9010, 80.2279], ['Vadapalani', 13.0480, 80.2120],
  ['Virugampakkam', 13.0430, 80.1980], ['Valasaravakkam', 13.0400, 80.1770], ['Ambattur', 13.1143, 80.1548],
  ['Avadi', 13.1147, 80.1098], ['Ayanavaram', 13.1080, 80.2310], ['Choolaimedu', 13.0560, 80.2290],
  ['Chromepet', 12.9516, 80.1462], ['Purasaiwakkam', 13.1040, 80.2390], ['Washermanpet', 13.1130, 80.2850],
  ['Tondiarpet', 13.1270, 80.2910], ['Thiruvottiyur', 13.1350, 80.3000], ['Pallikaranai', 12.9330, 80.2090],
  ['Medavakkam', 12.9180, 80.1940], ['Madipakkam', 12.9550, 80.1980], ['Mogappair', 13.1140, 80.1930],
  ['Kilpauk', 13.0830, 80.2430], ['Pursawalkam', 13.0900, 80.2320], ['Sembiam', 13.1070, 80.2290],
  ['Siruseri', 12.8230, 80.2300], ['Pallavaram', 12.9670, 80.1490], ['Ashok Nagar', 13.0370, 80.2110],
  ['K K Nagar', 13.0420, 80.2030], ['Sowcarpet', 13.1120, 80.2750], ['George Town', 13.0920, 80.2870],
  ['Triplicane', 13.0530, 80.2730], ['Thousand Lights', 13.0500, 80.2530], ['Nandambakkam', 13.0130, 80.1900],
  ['Manapakkam', 13.0210, 80.1800], ['Mount Road', 13.0600, 80.2600], ['OMR', 12.9610, 80.2430],
  ['Marina Beach', 13.0500, 80.2820], ['Central Railway Station', 13.0820, 80.2750], ['Koyambedu', 13.0700, 80.1940],
  ['Arumbakkam', 13.0750, 80.2000], ['Anna Salai', 13.0600, 80.2620], ['Poonamallee', 13.0470, 80.0960],
  ['Nesapakkam', 13.0350, 80.1980], ['Alwarpet', 13.0340, 80.2550], ['R A Puram', 13.0230, 80.2590],
  ['CIT Nagar', 13.0300, 80.2200], ['Ullagaram', 12.9450, 80.1880], ['Adambakkam', 12.9420, 80.1940],
  ['Pazhavanthangal', 12.9600, 80.1700], ['Meenambakkam', 12.9830, 80.1710], ['Nanganallur', 12.9900, 80.1930],
  ['St Thomas Mount', 13.0070, 80.1970], ['Thorasapakkam', 12.9430, 80.2390], ['Semmancheri', 12.8860, 80.2290],
  ['Navalur', 12.8460, 80.2280], ['Perungudi', 12.9700, 80.2470], ['Karapakkam', 12.9460, 80.2410],
  ['Tharamani', 12.9430, 80.2350], ['Kotturpuram', 13.0160, 80.2470], ['Kottur', 13.0120, 80.2440],
  ['Abhiramapuram', 13.0300, 80.2630], ['Mandaveli', 13.0230, 80.2650], ['Santhome', 13.0330, 80.2780],
  ['Foreshore Estate', 13.0300, 80.2870], ['Sastri Nagar', 13.0000, 80.2620], ['Indira Nagar', 12.9930, 80.2650],
  ['Jawahar Nagar', 13.0830, 80.2200], ['ECR', 12.9900, 80.2700],
];

const R = 6371000; // Earth's mean radius, metres
const rad = (d) => (d * Math.PI) / 180;

// Great-circle distance in metres.
export function haversineM(aLat, aLng, bLat, bLng) {
  const dLat = rad(bLat - aLat);
  const dLng = rad(bLng - aLng);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(rad(aLat)) * Math.cos(rad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

// Nearest labelled centre within maxKm, or null (treated as "not in Chennai").
// Returns { name, distanceM, approximate: true } with distance rounded to 10 m.
export function nearestArea(lat, lng, maxKm = 4) {
  const aLat = Number(lat);
  const aLng = Number(lng);
  if (!Number.isFinite(aLat) || !Number.isFinite(aLng)) return null;
  let best = null;
  let bestM = Infinity;
  for (const [name, cLat, cLng] of AREA_CENTRES) {
    const d = haversineM(aLat, aLng, cLat, cLng);
    if (d < bestM) { bestM = d; best = { name, distanceM: Math.round(d / 10) * 10, approximate: true }; }
  }
  return bestM <= maxKm * 1000 ? best : null;
}
