<script>
  import { onMount } from 'svelte';

  // Initialised from the DOM on mount so it matches the no-flash inline script
  // in the layout <head> (which already set the class before paint).
  let isLight = $state(false);

  onMount(() => {
    isLight = document.documentElement.classList.contains('light');
  });

  function toggle() {
    isLight = !isLight;
    document.documentElement.classList.toggle('light', isLight);
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  }
</script>

<button
  type="button"
  onclick={toggle}
  aria-pressed={isLight}
  aria-label="Toggle light or dark theme"
  title="Toggle theme"
>
  {#if isLight}
    <!-- moon: click to go dark -->
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  {:else}
    <!-- sun: click to go light -->
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
      />
    </svg>
  {/if}
</button>

<style>
  button {
    position: fixed;
    top: 1.25rem;
    right: 1.25rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    height: 2.5rem;
    color: var(--color-muted);
    background: transparent;
    border: 1px solid color-mix(in srgb, var(--color-muted) 35%, transparent);
    border-radius: 0.5rem;
    cursor: pointer;
    transition:
      color 0.15s ease,
      border-color 0.15s ease;
  }

  button:hover {
    color: var(--color-primary);
    border-color: color-mix(in srgb, var(--color-primary) 55%, transparent);
  }

  button:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
</style>
