export interface City {
	id: string;
	name: string;
	country: string;
	lat: number;
	lon: number;
	/** Which side of the dot the map label sits on. */
	labelSide: 'left' | 'right';
	current?: boolean;
}

export const cities: readonly City[] = [
	{ id: 'sf', name: 'San Francisco', country: 'US', lat: 37.77, lon: -122.42, labelSide: 'right', current: true },
	{ id: 'seoul', name: 'Seoul', country: 'KR', lat: 37.57, lon: 126.98, labelSide: 'right' },
	{ id: 'berlin', name: 'Berlin', country: 'DE', lat: 52.52, lon: 13.4, labelSide: 'left' },
	{ id: 'ba', name: 'Buenos Aires', country: 'AR', lat: -34.6, lon: -58.38, labelSide: 'right' },
	{ id: 'taipei', name: 'Taipei', country: 'TW', lat: 25.03, lon: 121.57, labelSide: 'right' },
	{ id: 'hyd', name: 'Hyderabad', country: 'IN', lat: 17.39, lon: 78.49, labelSide: 'left' },
] as const;
