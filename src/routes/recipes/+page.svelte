<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { formatDuration, recipes } from '$lib/recipes';
</script>

<Seo
	title="Recipes — chienleng"
	description="Recipes that open in the cooking view on Apple HomeView."
	path="/recipes"
/>

<section class="recipes container">
	<h1>Recipes</h1>
	<ul>
		{#each recipes as recipe (recipe.slug)}
			<li>
				<a href="/recipes/{recipe.slug}">
					<img
						src={recipe.image.src}
						alt=""
						width={recipe.image.width}
						height={recipe.image.height}
					/>
					<span class="name">{recipe.name}</span>
					<span class="time">{formatDuration(recipe.totalTime)}</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<style>
	h1 {
		margin: 0 0 var(--su-space-5);
		font-size: clamp(1.75rem, 1.2rem + 2.4vw, 2.5rem);
		font-weight: var(--su-font-weight-semibold);
		line-height: var(--su-leading-tight);
	}

	ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
		gap: var(--su-space-5);
		max-width: 40rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	img {
		width: 100%;
		height: auto;
		border-radius: var(--su-radius-sm);
	}

	.name {
		display: block;
		margin-top: var(--su-space-3);
		font-weight: var(--su-font-weight-medium);
		line-height: var(--su-leading-snug);
	}

	a:hover .name {
		color: var(--su-accent);
	}

	.time {
		font-family: var(--su-font-mono);
		font-size: var(--su-font-size-xs);
		color: var(--su-text-muted);
	}
</style>
