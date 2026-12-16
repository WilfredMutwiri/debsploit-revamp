/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** POST endpoint for enquiry form submissions (e.g. Formspree). Falls back to mailto when unset. */
  readonly VITE_ENQUIRY_ENDPOINT?: string;
  /** Google Analytics 4 measurement ID, e.g. G-XXXXXXXXXX. */
  readonly VITE_GA_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
