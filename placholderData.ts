type Category = {
	name: string;
	id: number;
};

export const categories: Category[] = [
	{
		id: 1,
		name: "Portraits",
	},
	{
		id: 2,
		name: "Street",
	},
	{
		id: 3,
		name: "Commercial",
	},
	{
		id: 4,
		name: "Nature",
	},
	{
		id: 5,
		name: "Creative",
	},
	{
		id: 6,
		name: "Action",
	},
	{
		id: 7,
		name: "Travel",
	},
];

export const frameworks = [
	{
		value: "next.js",
		label: "Next.js",
	},
	{
		value: "sveltekit",
		label: "SvelteKit",
	},
	{
		value: "nuxt.js",
		label: "Nuxt.js",
	},
	{
		value: "remix",
		label: "Remix",
	},
	{
		value: "astro",
		label: "Astro",
	},
];
