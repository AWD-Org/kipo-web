/** Datos del sitio en un solo lugar. Lo que dice "SUPUESTO" falta confirmarlo. */
export const site = {
  name: "Kipo",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kipo-web.netlify.app", // SUPUESTO: dominio final
  company: "AMOXTLI",
  /** SUPUESTO: correo de contacto y privacidad. Confirmar antes de publicar. */
  email: "hola@amoxtli.tech",
  /** `null` mientras la app no esté publicada: el botón dice "Muy pronto". */
  appStoreUrl: null as string | null,
  updated: "28 de noviembre de 2026",
};
