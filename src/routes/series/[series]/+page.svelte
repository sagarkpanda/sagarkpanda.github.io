<script lang="ts">
  import JsonLd from '$lib/JsonLd.svelte';
  import { breadcrumbList } from '$lib/seo';
import type { PageData } from './$types'; import PostCard from '$lib/PostCard.svelte'; let { data }: { data: PageData } = $props();</script>
<svelte:head><title>{data.series} | Series | Sagar Panda</title><meta name="description" content={'Articles in the ' + data.series + ' series.'}/><link rel="canonical" href={'https://sagarpanda.com/series/' + data.slug + '/'}/></svelte:head>

<JsonLd data={breadcrumbList([['Home', '/'], ['Blogs', '/blogs/'], [data.series, `/series/${data.slug}/`]])} />
<main id="main-content" class="shell page-shell"><section class="section"><div class="command">$ cd /series/{data.slug} &amp;&amp; ls</div><h1>{data.series}</h1><p class="section-lead">Articles in this series.</p><div class="post-list">{#each data.posts as post}<div class="series-article"><span class="post-date">{post.data.series_order ? `Part ${post.data.series_order}` : 'Article'}</span><PostCard {post}/></div>{/each}</div><a class="text-link" href="/series/">← all series</a></section></main>
