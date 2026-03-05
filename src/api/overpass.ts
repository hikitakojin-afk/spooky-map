import type { Location } from '../data/locations';

const OVERPASS_API_URL = 'https://overpass-api.de/api/interpreter';

// Generate an Overpass QL query to find historic=ruins or abandoned=yes in Japan
const buildQuery = () => `
[out:json][timeout:25];
// Bounding box for Japan (approximate)
(
  node["historic"="ruins"](31.0, 129.5, 45.5, 145.6);
  way["historic"="ruins"](31.0, 129.5, 45.5, 145.6);
  node["abandoned"="yes"](31.0, 129.5, 45.5, 145.6);
  way["abandoned"="yes"](31.0, 129.5, 45.5, 145.6);
);
out center 500; // Limit to 500 results for performance
`;

export const fetchOverpassRuins = async (): Promise<Location[]> => {
    try {
        const response = await fetch(OVERPASS_API_URL, {
            method: 'POST',
            body: buildQuery()
        });

        if (!response.ok) {
            throw new Error('Overpass API network response was not ok');
        }

        const data = await response.json();

        return data.elements
            .filter((element: any) => element.lat || (element.center && element.center.lat))
            .map((element: any) => {
                const lat = element.lat || element.center.lat;
                const lng = element.lon || element.center.lon;
                const name = element.tags?.name || element.tags?.['name:ja'] || '名称不明の廃墟・遺構';
                const type = element.tags?.historic === 'ruins' ? '史跡・遺構' : '放棄された施設';

                return {
                    id: `overpass-${element.id}`,
                    name: `[API取得] ${name}`,
                    description: `OpenStreetMap上の「${type}」として登録されている実際の座標データです。安全には十分注意してください。`,
                    lat,
                    lng,
                    category: 'ruins',
                    intensity: 3, // Default medium intensity for API ruins
                    sourceUrl: `https://www.openstreetmap.org/${element.type}/${element.id}`,
                    sourceName: 'OpenStreetMap'
                } as Location;
            });
    } catch (error) {
        console.error("Failed to fetch locations from Overpass API:", error);
        return [];
    }
};
