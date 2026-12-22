import { site } from '$lib/site';

export interface Recipe {
	/** URL segment: /recipes/<slug>. */
	slug: string;
	name: string;
	description: string;
	yield: string;
	/** ISO 8601 durations, e.g. "PT1H30M". */
	prepTime: string;
	cookTime: string;
	totalTime: string;
	/**
	 * One plain string per ingredient, amount first. List at least three: HomeView
	 * didn't offer its cooking view for a recipe with two.
	 */
	ingredients: string[];
	/**
	 * HomeView shows one step at a time, so repeat amounts in the text. Write
	 * times plainly ("15 minutes"), because it turns them into timers.
	 */
	steps: { name: string; text: string }[];
	notes: string[];
	source: { name: string; url: string };
	image: { src: string; alt: string; width: number; height: number };
}

export const recipes: Recipe[] = [
	{
		slug: 'v60-drip-coffee',
		name: 'V60 Drip Coffee',
		description: 'Two mugs of pour-over in about four minutes of brewing.',
		yield: '2 mugs',
		prepTime: 'PT5M',
		cookTime: 'PT4M',
		totalTime: 'PT9M',
		ingredients: [
			'30 g coffee beans',
			'500 g (500 ml) water, just off the boil, plus extra to rinse',
			'1 V60 paper filter'
		],
		steps: [
			{
				name: 'Grind',
				text: 'Grind 30 g of coffee medium-fine. Boil the kettle.'
			},
			{
				name: 'Rinse',
				text: 'Fold the filter along its seam and set it in the V60. Rinse it with hot water, then tip the rinse water out of the server.'
			},
			{
				name: 'Set up',
				text: 'Add the 30 g of coffee and make a small well in the middle. Put everything on the scale and set it to zero.'
			},
			{
				name: 'Bloom',
				text: 'Pour in 60 g of water and swirl until all the grounds are wet. Let it bloom for 45 seconds.'
			},
			{
				name: 'First pour',
				text: 'Pour in steady circles until the scale reads 300 g. Take about 30 seconds.'
			},
			{
				name: 'Second pour',
				text: 'Pour more gently until the scale reads 500 g. Take about 30 seconds.'
			},
			{
				name: 'Stir and swirl',
				text: 'Stir once clockwise and once anticlockwise with a spoon. Let it drain a little, then give the V60 one gentle swirl.'
			},
			{
				name: 'Drain',
				text: 'Let it drain for about 1 minute 30 seconds, until the bed of coffee looks flat and dry.'
			},
			{
				name: 'Serve',
				text: 'Lift off the V60, swirl the server and pour into 2 mugs.'
			}
		],
		notes: [
			'Too bitter, or slow to drain? Grind coarser next time. Sour or thin? Grind finer.',
			'For one mug, start with 15 g of coffee and 250 g of water: bloom with 30 g, pour to 150 g, then to 250 g. It will drain faster.'
		],
		source: {
			name: 'James Hoffmann’s V60 technique, via Hario USA',
			url: 'https://www.hario-usa.com/blogs/recipes-and-more-from-friends/james-hoffmann-uitimate-v60-technique'
		},
		image: {
			src: '/recipes/v60-drip-coffee.jpg',
			alt: 'Illustration of a white V60 dripper on a glass coffee server',
			width: 1200,
			height: 900
		}
	},
	{
		slug: 'hario-rice',
		name: 'Rice in a Hario Rice Cooker',
		description: 'White rice in the stovetop donabe with the whistling glass lid.',
		yield: '2 rice-cooker cups (about 4 bowls)',
		prepTime: 'PT35M',
		cookTime: 'PT25M',
		totalTime: 'PT1H',
		ingredients: [
			'2 rice-cooker cups (300 g) short-grain white rice',
			'400 ml water, to cook',
			'Extra water, to rinse and soak'
		],
		steps: [
			{
				name: 'Rinse',
				text: 'Rinse 300 g of rice in a bowl, not in the pot, until the water is mostly clear. Drain in a strainer.'
			},
			{
				name: 'Soak',
				text: 'Cover the rice with fresh water and soak for 30 minutes. In winter, give it longer.'
			},
			{
				name: 'Fill the pot',
				text: 'Drain off the soaking water. Put the rice in the pot, add 400 ml of fresh water and level the rice. Put the lid on.'
			},
			{
				name: 'Cook',
				text: 'Cook over high heat for 8 to 10 minutes, until the lid whistles. Keep the flame under the flat base of the pot. Turn it down a little if the lid wobbles.'
			},
			{
				name: 'After the whistle',
				text: 'Keep the heat on for 1 minute after the whistle, then turn it off.'
			},
			{
				name: 'Steam',
				text: 'Leave the lid on and let the rice steam for 15 minutes.'
			},
			{
				name: 'Fluff',
				text: 'Lift the lid with oven gloves, fluff the rice from the bottom and serve straight away.'
			}
		],
		notes: [
			'For 3 cups (450 g) of rice, use 600 ml of water. That is the most the 3-cup pot takes.',
			'For a crisp bottom, keep the heat on for about 3 more minutes before turning it off.',
			'Set the hot pot on a stand or a dry cloth, never on a wet surface.'
		],
		source: {
			name: 'Hario GNN-200B manual',
			url: 'https://www.hario.com/manual_pdf/GNN-200B.pdf'
		},
		image: {
			src: '/recipes/hario-rice.jpg',
			alt: 'Illustration of a black Hario rice pot with a domed glass lid',
			width: 1200,
			height: 900
		}
	}
];

/** "PT1H30M" → "1 hr 30 min". */
export function formatDuration(iso: string): string {
	const [, hours, minutes] = iso.match(/^PT(?:(\d+)H)?(?:(\d+)M)?$/) ?? [];
	return [hours && `${hours} hr`, minutes && `${minutes} min`].filter(Boolean).join(' ');
}

/** Script tag with schema.org Recipe data, which Safari on HomeView reads for its cooking view. */
export function recipeJsonLd(recipe: Recipe): string {
	const data = {
		'@context': 'https://schema.org',
		'@type': 'Recipe',
		name: recipe.name,
		description: recipe.description,
		url: new URL(`/recipes/${recipe.slug}`, site.url).href,
		image: [new URL(recipe.image.src, site.url).href],
		recipeYield: recipe.yield,
		prepTime: recipe.prepTime,
		cookTime: recipe.cookTime,
		totalTime: recipe.totalTime,
		recipeIngredient: recipe.ingredients,
		recipeInstructions: recipe.steps.map((step) => ({ '@type': 'HowToStep', ...step }))
	};
	// Escaping "<" stops recipe text from closing the script element early.
	const json = JSON.stringify(data).replace(/</g, '\\u003c');
	return `<script type="application/ld+json">${json}</script>`;
}
