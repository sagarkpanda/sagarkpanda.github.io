<script lang="ts">
  import JsonLd from '$lib/JsonLd.svelte';
  import { breadcrumbList } from '$lib/seo';
import type { PageData } from './$types'; import ProjectCard from '$lib/ProjectCard.svelte'; let { data }: { data: PageData } = $props();</script>
<svelte:head><title>Projects | Sagar Panda</title><meta name="description" content="Infrastructure, observability, Kubernetes, GitOps, and DevSecOps projects by Sagar Panda."/><link rel="canonical" href="https://sagarpanda.com/projects/"/><meta property="og:title" content="Projects | Sagar Panda"/><meta property="og:image" content="https://sagarpanda.com/images/og-image.png"/></svelte:head>

<JsonLd data={breadcrumbList([['Home', '/'], ['Projects', '/projects/']])} />
<main id="main-content" class="shell page-shell"><section class="section"><div class="command">$ ls ~/projects</div><h1>Projects</h1><p class="section-lead">Infrastructure, observability, Kubernetes, GitOps, and DevSecOps projects.</p><div class="project-grid">{#each data.projects as project}<ProjectCard {project}/>{/each}</div></section></main>
