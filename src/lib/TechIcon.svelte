<script lang="ts">
  import { CodeXml } from '@lucide/svelte';
  import iconKeys from './tech-icons.json';

  let { name, size = 17 }: { name: string; size?: number } = $props();

  // Brands simple-icons no longer ships are masked from standalone SVG files instead.
  const customIcons: Record<string, string> = {
  AWS: '/icons/aws.svg',
  Azure: '/icons/azure.svg',
  'Microsoft Azure': '/icons/azure.svg'
  };

  // Everything else is drawn from one cached sprite (static/icons/tech.svg, built by
  // generate-icon-sprite.mjs), so the icon paths are not repeated inside every page's HTML.
  const symbol = $derived((iconKeys as Record<string, string>)[name]);
</script>

{#if customIcons[name]}
  <span
    class="custom-brand-icon"
    style={`--icon-url: url("${customIcons[name]}"); width: ${size}px; height: ${size}px;`}
    aria-hidden="true"
  ></span>
{:else if symbol}
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    class="brand-icon"
  >
    <use href={`/icons/tech.svg#${symbol}`} />
  </svg>
{:else}
  <CodeXml size={size} aria-hidden="true"/>
{/if}

<style>
  .custom-brand-icon {
    display: inline-block;
    flex-shrink: 0;
    background-color: var(--accent);
    mask-image: var(--icon-url);
    mask-repeat: no-repeat;
    mask-position: center;
    mask-size: contain;
    -webkit-mask-image: var(--icon-url);
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-position: center;
    -webkit-mask-size: contain;
  }
</style>
