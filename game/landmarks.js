// Landmarks, shrines and the east road: the named places that pull the player
// across Aetheria, shared by the world map, the minimap and fast travel.
const LANDMARKS = [
  { name: 'Emberfall Village', x: 650, y: 1500, kind: 'village' },
  { name: 'Sunscar Oasis', x: 1800, y: 1500, kind: 'oasis' },
  { name: 'Frostveil Gate', x: 2775, y: 1500, kind: 'gate' },
  { name: 'Ember Dragon Lair', x: 3850, y: 1500, kind: 'lair' },
];
const SHRINES = [
  { name: 'Village Shrine', x: 650, y: 1500 },
  { name: 'Oasis Shrine', x: 1800, y: 1500 },
  { name: 'Frostveil Shrine', x: 2775, y: 1500 },
  { name: 'Ember Shrine', x: 3550, y: 1500 },
];
// The east road every landmark sits on: village -> oasis -> gate -> lair.
const EAST_ROAD = LANDMARKS.map((l) => ({ x: l.x, y: l.y }));
function nearestLandmark(x, y) {
  let best = LANDMARKS[0], bestD = Infinity;
  for (const l of LANDMARKS) {
    const d = (l.x - x) * (l.x - x) + (l.y - y) * (l.y - y);
    if (d < bestD) { bestD = d; best = l; }
  }
  return best;
}
