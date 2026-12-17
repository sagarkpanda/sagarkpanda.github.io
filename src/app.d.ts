/// <reference types="vite/client" />

// SvelteKit application type declarations.

declare global {
  namespace App {
    // Shallow-routing state: lets Back / the back gesture close the search box and the
    // image lightbox instead of leaving the page.
    interface PageState {
      search?: boolean;
      lightbox?: { src: string; alt: string };
    }
  }
}

export {};
