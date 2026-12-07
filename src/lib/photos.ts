export interface Photo {
	/** Path under /public, e.g. /photos/berlin-01.jpg */
	src: string;
	alt: string;
	width: number;
	height: number;
	place?: string;
}

export const photos: readonly Photo[] = [];
