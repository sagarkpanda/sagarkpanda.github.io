<script lang="ts">
  import { site } from '$lib/site';

  const work = site.openToWork;
  const link = (label: string) => site.social.find(([name]) => name === label)?.[1];
  const email = link('Email');
  const linkedin = link('LinkedIn');
</script>

{#if work.enabled}
  <div class="open-card" id="open-to-work">
    <div class="open-card-head">
      <span class="open-dot" aria-hidden="true"></span>
      <h2 class="open-card-title">Open to work</h2>
    </div>

    <p class="open-card-lead">
      I'm looking for my next role in DevOps and cloud infrastructure. If you're building or scaling
      cloud-native platforms, I'd love to hear about it.
    </p>

    <dl class="open-card-grid">
      <div><dt>Roles</dt><dd>{work.roles.join(' · ')}</dd></div>
      <div><dt>Work mode</dt><dd>{work.workMode}</dd></div>
      <div><dt>Employment</dt><dd>{work.employment.join(' · ')}</dd></div>
      <div>
        <dt>Focus</dt>
        <dd class="open-tags">{#each work.focus as item}<span class="open-tag">{item}</span>{/each}</dd>
      </div>
    </dl>

    <div class="open-card-actions">
      {#if email}<a class="button primary" href={email}>Email me</a>{/if}
      {#if linkedin}<a class="button" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>{/if}
    </div>
  </div>
{/if}
