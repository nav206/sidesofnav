export interface Fundraiser {
	title: string;
	cause: string;
	action: string;
	proof: string;
	href?: string;
}

export const fundraisers: readonly Fundraiser[] = [];
