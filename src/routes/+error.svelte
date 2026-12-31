<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/state';

  type Entry = { title: string; route: string; kind: string; date: string };

  const status = $derived(page.status);
  const isNotFound = $derived(status === 404);
  // Show the address the way it was typed (%20 -> space); Svelte escapes it, so it is shown as plain text.
  const decode = (value: string) => {
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  };
  const path = $derived(decode(page.url.pathname));

  let entries = $state<Entry[]>([]);

  // Only a 404 needs the small title/route index (about 8 KB); other errors skip it.
  onMount(async () => {
    if (page.status !== 404) return;
    try {
      const response = await fetch('/not-found-index.json');
      if (response.ok) entries = (await response.json()) as Entry[];
    } catch {
      // suggestions are optional
    }
  });

  const GENERIC = new Set(['blogs', 'projects', 'tags', 'categories', 'series', 'page', 'index', 'html', 'xml']);
  const tokens = (value: string) =>
    value.toLowerCase().split(/[^a-z0-9]+/).filter((token) => token.length > 1 && !GENERIC.has(token));

  function distance(a: string, b: string) {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let previous = row[0];
      row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const current = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
        previous = current;
      }
    }
    return row[b.length];
  }

  const lastSegment = (route: string) => route.replace(/\/+$/, '').split('/').pop() ?? '';

  // Posts and projects whose words or slug resemble the address that was typed.
  const suggestions = $derived.by(() => {
    if (!isNotFound || !entries.length) return [];
    const wanted = new Set(tokens(path));
    const last = lastSegment(path);
    return entries
      .map((entry) => {
        const have = new Set([...tokens(entry.route), ...tokens(entry.title)]);
        let score = 0;
        for (const token of wanted) {
          if (have.has(token)) score += 2;
          else if ([...have].some((word) => word.length > 3 && token.length > 3 && (word.startsWith(token) || token.startsWith(word)))) score += 1;
        }
        const slug = lastSegment(entry.route);
        if (last && slug && distance(last, slug) <= 3) score += 4;
        return { entry, score };
      })
      .filter((item) => item.score >= 2)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((item) => item.entry);
  });

  const recent = $derived(
    entries
      .filter((entry) => entry.kind === 'Blog' && entry.date)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 3)
  );

  const openSearch = () => window.dispatchEvent(new Event('open-site-search'));
</script>

<svelte:head>
  <title>{isNotFound ? '404 | Sagar Panda' : 'Error | Sagar Panda'}</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<main id="main-content" class="shell page-shell">
  <section class="section">
    {#if isNotFound}
      <div class="command">$ cat {path}</div>
      <h1>404</h1>
      <p class="section-lead">cat: {path}: No such file or directory</p>

      {#if suggestions.length}
        <div class="not-found-block">
          <div class="command">$ did you mean</div>
          <ul class="not-found-list">
            {#each suggestions as item (item.route)}
              <li><a class="text-link" href={item.route}>{item.title}</a><span>{item.route}</span></li>
            {/each}
          </ul>
        </div>
      {/if}

      <div class="not-found-block">
        <div class="command">$ ls ~</div>
        <div class="not-found-links">
          <a class="button" href="/">home</a>
          <a class="button" href="/blogs/">blogs</a>
          <a class="button" href="/projects/">projects</a>
          <a class="button" href="/about/">about</a>
          <button class="button" type="button" onclick={openSearch}>search</button>
        </div>
      </div>

      {#if recent.length}
        <div class="not-found-block">
          <div class="command">$ tail -n 3 ~/blog</div>
          <ul class="not-found-list">
            {#each recent as item (item.route)}
              <li><a class="text-link" href={item.route}>{item.title}</a><span>{item.date}</span></li>
            {/each}
          </ul>
        </div>
      {/if}
    {:else}
      <div class="command">$ cat /etc/error</div>
      <h1>Something went wrong</h1>
      <p class="section-lead">The page could not be loaded. Please try again or return to the homepage.</p>
      <a class="text-link" href="/">cd ~</a>
    {/if}
  </section>
</main>
