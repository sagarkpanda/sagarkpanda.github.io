<script lang="ts">
  import JsonLd from '$lib/JsonLd.svelte';
  import { breadcrumbList } from '$lib/seo';
import type { PageData } from './$types'; import PostCard from '$lib/PostCard.svelte'; let { data }: { data: PageData } = $props();</script>
<svelte:head><title>{data.category} | Categories | Sagar Panda</title><meta name="description" content={'Posts in the ' + data.category + ' category.'}/><link rel="canonical" href={'https://sagarpanda.com/categories/' + data.slug + '/'}/></svelte:head>

<JsonLd data={breadcrumbList([['Home', '/'], ['Blogs', '/blogs/'], [data.category, `/categories/${data.slug}/`]])} />
<main id="main-content" class="shell page-shell"><section class="section"><div class="command">$ cd /categories/{data.slug} &amp;&amp; ls</div><h1>{data.category}</h1><p class="section-lead">Posts in this category.</p><div class="post-list">{#each data.posts as post}<PostCard {post}/>{/each}</div><a class="text-link" href="/categories/">← all categories</a></section></main>
