<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { formatDuration, recipeJsonLd } from '$lib/recipes';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const recipe = $derived(data.recipe);
</script>

<Seo
	title="{recipe.name} — chienleng"
	description={recipe.description}
	path="/recipes/{recipe.slug}"
	type="article"
/>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own data, escaped in recipeJsonLd -->
	{@html recipeJsonLd(recipe)}
</svelte:head>

<article class="recipe container">
	<a class="back" href="/recipes">All recipes</a>

	<header>
		<div>
			<h1>{recipe.name}</h1>
			<p>{recipe.description}</p>
			<p class="meta">{recipe.yield}<br />{formatDuration(recipe.totalTime)} in total</p>
		</div>
		<img
			src={recipe.image.src}
			alt={recipe.image.alt}
			width={recipe.image.width}
			height={recipe.image.height}
		/>
	</header>

	<h2>Ingredients</h2>
	<ul>
		{#each recipe.ingredients as ingredient (ingredient)}
			<li>{ingredient}</li>
		{/each}
	</ul>

	<h2>Steps</h2>
	<ol>
		{#each recipe.steps as step (step.name)}
			<li>
				<h3>{step.name}</h3>
				<p>{step.text}</p>
			</li>
		{/each}
	</ol>

	<h2>Notes</h2>
	<ul>
		{#each recipe.notes as note (note)}
			<li>{note}</li>
		{/each}
	</ul>

	<p class="meta">
		Based on
		<a class="source" href={recipe.source.url} target="_blank" rel="noopener noreferrer">
			{recipe.source.name}</a
		>.
	</p>
</article>

<style>
	/* Read from across a kitchen bench, so larger than the rest of the site. */
	.recipe {
		max-width: 48rem;
		font-size: var(--su-font-size-lg);
	}

	.back {
		display: inline-flex;
		align-items: center;
		min-height: 2.75rem;
		font-size: var(--su-font-size-md);
		color: var(--su-text-muted);
		text-decoration: underline;
	}

	header {
		display: grid;
		grid-template-columns: 1.25fr 1fr;
		gap: var(--su-space-5);
		align-items: center;
	}

	h1 {
		margin: 0;
		font-size: clamp(1.75rem, 1.2rem + 2.4vw, 2.5rem);
		font-weight: var(--su-font-weight-semibold);
		line-height: var(--su-leading-tight);
		text-wrap: balance;
	}

	h2 {
		margin: var(--su-space-8) 0 var(--su-space-2);
		font-size: 1.5rem;
		font-weight: var(--su-font-weight-semibold);
	}

	h3 {
		margin: 0;
		font-size: inherit;
		font-weight: var(--su-font-weight-semibold);
	}

	p {
		margin: var(--su-space-2) 0 0;
	}

	img {
		width: 100%;
		height: auto;
		border-radius: var(--su-radius-sm);
	}

	ul,
	ol {
		margin: 0 0 var(--su-space-6);
		padding: 0;
		list-style: none;
	}

	li {
		padding-block: var(--su-space-3);
		border-top: 1px solid var(--su-border);
	}

	ol {
		counter-reset: step;
	}

	ol li {
		position: relative;
		padding-left: 2.25rem;
		counter-increment: step;
	}

	ol li::before {
		content: counter(step);
		position: absolute;
		left: 0;
		font-weight: var(--su-font-weight-semibold);
		color: var(--su-text-muted);
	}

	li p {
		margin: 0;
	}

	.meta {
		font-size: var(--su-font-size-md);
		color: var(--su-text-muted);
	}

	.source {
		text-decoration: underline;
	}
</style>
