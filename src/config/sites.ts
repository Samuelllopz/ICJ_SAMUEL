// URLs predeterminadas de los sitios desplegados en Vercel
// (Se pueden sobrescribir con variables de entorno en .env si cambian de dominio)

export const ALABANZAS_SITE_URL =
  (import.meta.env.VITE_ALABANZAS_URL as string | undefined) ||
  'https://icj-samuel-alabanzas.vercel.app';
