<script lang="ts">
  import { site } from '$lib/site';
</script>

{#if site.openToWork.enabled}
  <a class="open-chip" href="#open-to-work" title="See details">
    <span class="open-dot" aria-hidden="true"></span>Open to work
  </a>
{/if}
