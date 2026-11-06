import type { CaseId } from "@/content/routes";
import aboutGaleria01 from "./assets/about/about-galeria-01.jpg";
import aboutGaleria02 from "./assets/about/about-galeria-02.jpg";
import aboutGaleria03 from "./assets/about/about-galeria-03.jpg";
import aboutGaleria04 from "./assets/about/about-galeria-04.jpg";
import aboutGaleria05 from "./assets/about/about-galeria-05.jpg";
import aboutGaleria06 from "./assets/about/about-galeria-06.jpg";
import aboutGaleria07 from "./assets/about/about-galeria-07.jpg";
import aboutGaleria08 from "./assets/about/about-galeria-08.jpg";
import aboutMapaTotalWar from "./assets/about/about-mapa-total-war.jpg";
import aboutTurinDarkSouls from "./assets/about/about-turin-dark-souls.jpg";
import c1PortadaPoster from "./assets/case-1/c1-portada-poster.png";
import c1PortadaDarkPoster from "./assets/case-1/c1-portada-dark-poster.png";
import c1PortadaStill from "./assets/case-1/c1-portada-still.png";
import c1PortadaDarkStill from "./assets/case-1/c1-portada-dark-still.png";
import c1ComponentesDeFigma from "./assets/case-1/c1-componentes-de-figma.png";
import c1ComponentesDeFigmaMobile from "./assets/case-1/c1-componentes-de-figma-mobile.png";
import c1DiagramaDeLaReunion from "./assets/case-1/c1-diagrama-de-la-reunion.svg";
import c1EstilosVsLogicaPoster from "./assets/case-1/c1-estilos-vs-logica-poster.png";
import c1EstilosVsLogicaMobilePoster from "./assets/case-1/c1-estilos-vs-logica-mobile-poster.png";
import c1PlugAndPlayPoster from "./assets/case-1/c1-plug-and-play-poster.png";
import c1PlugAndPlayMobilePoster from "./assets/case-1/c1-plug-and-play-mobile-poster.png";
import c1VariablesDeJavascript from "./assets/case-1/c1-variables-de-javascript.svg";
import c1VariablesDeJavascriptMobile from "./assets/case-1/c1-variables-de-javascript-mobile.svg";
import c1InstanciarYCambiarBancoPoster from "./assets/case-1/c1-instanciar-y-cambiar-banco-poster.png";
import c1FlujoEnFleetUiPoster from "./assets/case-1/c1-flujo-en-fleet-ui-poster.png";
import c1ArbolEspejoDeLayersPoster from "./assets/case-1/c1-arbol-espejo-de-layers-poster.png";
import c1OtpComoNodoPoster from "./assets/case-1/c1-otp-como-nodo-poster.png";
import c1ModalInstanciarPoster from "./assets/case-1/c1-modal-instanciar-poster.png";
import c1DosVersionesPlantilla from "./assets/case-1/c1-dos-versiones-plantilla.png";
import c2PortadaPoster from "./assets/case-2/c2-portada-poster.png";
import c2PortadaStill from "./assets/case-2/c2-portada-still.png";
import c2CadenaDePublicacionPoster from "./assets/case-2/c2-cadena-de-publicacion-poster.png";
import c2CadenaDePublicacionMobilePoster from "./assets/case-2/c2-cadena-de-publicacion-mobile-poster.png";
import c2ContextoDeLaSkillPoster from "./assets/case-2/c2-contexto-de-la-skill-poster.png";
import c2ContextoDeLaSkillMobilePoster from "./assets/case-2/c2-contexto-de-la-skill-mobile-poster.png";
import c2Restricciones from "./assets/case-2/c2-restricciones.svg";
import c2RestriccionesMobile from "./assets/case-2/c2-restricciones-mobile.svg";
import c3PortadaPoster from "./assets/case-3/c3-portada-poster.png";
import c3PortadaDarkPoster from "./assets/case-3/c3-portada-dark-poster.png";
import c3PortadaStill from "./assets/case-3/c3-portada-still.png";
import c3PortadaDarkStill from "./assets/case-3/c3-portada-dark-still.png";
import c3BackofficeChile from "./assets/case-3/c3-backoffice-chile.png";
import c3EtapasYEstadosPoster from "./assets/case-3/c3-etapas-y-estados-poster.png";
import c3EtapasYEstadosMobilePoster from "./assets/case-3/c3-etapas-y-estados-mobile-poster.png";
import c3EstilosDeEtapaPoster from "./assets/case-3/c3-estilos-de-etapa-poster.png";
import c3PanelDeColumnaPoster from "./assets/case-3/c3-panel-de-columna-poster.png";
import c3PestanasDelDetallePoster from "./assets/case-3/c3-pestanas-del-detalle-poster.png";
import c3TresPanelesPoster from "./assets/case-3/c3-tres-paneles-poster.png";
import c3OrigenDeLosDatos from "./assets/case-3/c3-origen-de-los-datos.svg";
import c3OrigenDeLosDatosMobile from "./assets/case-3/c3-origen-de-los-datos-mobile.svg";
import type { CoverEntry, VisualEntry } from "./types";

// Every <Visual> in the MDX has one entry here, in the order the pages use
// them. Ids stay in Spanish like the content they name (see DECISIONS.md).
// No source yet means pending: each kind and ratio is set when the piece is
// produced, or by DESIGN.md.

/** The cover of each case. With a source, CoverFields become required. */
// One 19:9 file per case, for two uses, whole in both: the home's index,
// and on its case page the cover's box, from the title to the section
// index (CaseCover; docs/ARCHITECTURE.md, Portadas). The ratio sets the
// box: it never crops.
//
// QA files: the three covers are exported at 1x (1520 × 720) from Figma
// Motion to review them on the site. They are replaced by the 2x export
// (3040 × 1440, encoded down to 2560 × 1212; docs/ARCHITECTURE.md,
// Exportación de la portada) in the month of Figma Pro, with the same
// names: re-take the posters and stills at the same frames and check the
// placeholders (DECISIONS.md, 2026-11-05 and 2026-11-06).
const covers = {
  // A video per theme (c1 and c3): each opens and closes on its theme's
  // paper so it looks transparent, hence the paper token as placeholder,
  // not a fixed hex. The poster is frame 0, the empty paper, and the stills
  // are a frame with the piece, one per theme: the light one is also the
  // base of the Open Graph image.
  //
  // c1: the still is at 1.2 s (frame 36): Default, before the first
  // repaint.
  "c1-portada": {
    kind: "video",
    ratio: "19/9",
    source: {
      mp4: "/media/case-1/c1-portada.mp4",
      poster: c1PortadaPoster,
      posterTime: 0,
      dark: {
        mp4: "/media/case-1/c1-portada-dark.mp4",
        poster: c1PortadaDarkPoster,
      },
    },
    placeholder: "paper",
    still: c1PortadaStill,
    stillDark: c1PortadaDarkStill,
  },
  // One file for both themes: it opens and closes on ochre, not on the
  // paper, so its placeholder is that ochre. The story starts with the
  // chat, so the poster is frame 0, the empty ochre background: the chat
  // rises 150 ms in. The still is the finished Figma piece at 6.03 s
  // (frame 181, in the still stretch before the exit).
  "c2-portada": {
    kind: "video",
    ratio: "19/9",
    source: {
      mp4: "/media/case-2/c2-portada.mp4",
      poster: c2PortadaPoster,
      posterTime: 0,
    },
    placeholder: "#b0632c",
    still: c2PortadaStill,
  },
  // c3: the still is at 4.0 s (frame 120): the whole table.
  "c3-portada": {
    kind: "video",
    ratio: "19/9",
    source: {
      mp4: "/media/case-3/c3-portada.mp4",
      poster: c3PortadaPoster,
      posterTime: 0,
      dark: {
        mp4: "/media/case-3/c3-portada-dark.mp4",
        poster: c3PortadaDarkPoster,
      },
    },
    placeholder: "paper",
    still: c3PortadaStill,
    stillDark: c3PortadaDarkStill,
  },
} as const satisfies Record<`${string}-portada`, CoverEntry>;

const pieces = {
  // Case 1
  "c1-instanciar-y-cambiar-banco": {
    kind: "video",
    ratio: "20/13",
    source: {
      mp4: "/media/case-1/c1-instanciar-y-cambiar-banco.mp4",
      poster: c1InstanciarYCambiarBancoPoster,
    },
  },
  "c1-flujo-en-fleet-ui": {
    kind: "video",
    ratio: "20/13",
    source: {
      mp4: "/media/case-1/c1-flujo-en-fleet-ui.mp4",
      poster: c1FlujoEnFleetUiPoster,
    },
  },
  "c1-auditoria-de-layers": {},
  "c1-arbol-espejo-de-layers": {
    kind: "video",
    ratio: "20/13",
    source: {
      mp4: "/media/case-1/c1-arbol-espejo-de-layers.mp4",
      poster: c1ArbolEspejoDeLayersPoster,
    },
  },
  "c1-estilos-vs-logica": {
    kind: "video",
    ratio: "383/224",
    source: {
      mp4: "/media/case-1/c1-estilos-vs-logica.mp4",
      poster: c1EstilosVsLogicaPoster,
    },
    mobile: {
      ratio: "1/1",
      source: {
        mp4: "/media/case-1/c1-estilos-vs-logica-mobile.mp4",
        poster: c1EstilosVsLogicaMobilePoster,
      },
    },
  },
  "c1-componentes-de-figma": {
    kind: "image",
    source: c1ComponentesDeFigma,
    mobile: { ratio: "1/1", source: c1ComponentesDeFigmaMobile },
  },
  "c1-variables-de-javascript": {
    kind: "image",
    source: c1VariablesDeJavascript,
    mobile: { ratio: "1/1", source: c1VariablesDeJavascriptMobile },
  },
  "c1-diagrama-de-la-reunion": { kind: "image", source: c1DiagramaDeLaReunion },
  "c1-otp-como-nodo": {
    kind: "video",
    ratio: "20/13",
    source: {
      mp4: "/media/case-1/c1-otp-como-nodo.mp4",
      poster: c1OtpComoNodoPoster,
    },
  },
  "c1-modal-instanciar": {
    kind: "video",
    ratio: "20/13",
    source: {
      mp4: "/media/case-1/c1-modal-instanciar.mp4",
      poster: c1ModalInstanciarPoster,
    },
  },
  "c1-espejo-de-variables": {},
  "c1-plug-and-play": {
    kind: "video",
    ratio: "383/256",
    source: {
      mp4: "/media/case-1/c1-plug-and-play.mp4",
      poster: c1PlugAndPlayPoster,
    },
    mobile: {
      ratio: "45/64",
      source: {
        mp4: "/media/case-1/c1-plug-and-play-mobile.mp4",
        poster: c1PlugAndPlayMobilePoster,
      },
    },
  },
  "c1-dos-versiones-plantilla": {
    kind: "image",
    source: c1DosVersionesPlantilla,
  },
  // Case 2
  "c2-skill-a-modo-figma": {},
  "c2-contexto-de-la-skill": {
    kind: "video",
    ratio: "383/210",
    source: {
      mp4: "/media/case-2/c2-contexto-de-la-skill.mp4",
      poster: c2ContextoDeLaSkillPoster,
    },
    mobile: {
      ratio: "360/683",
      source: {
        mp4: "/media/case-2/c2-contexto-de-la-skill-mobile.mp4",
        poster: c2ContextoDeLaSkillMobilePoster,
      },
    },
  },
  "c2-restricciones": {
    kind: "image",
    source: c2Restricciones,
    mobile: { ratio: "180/203", source: c2RestriccionesMobile },
  },
  "c2-cadena-de-publicacion": {
    kind: "video",
    ratio: "383/210",
    source: {
      mp4: "/media/case-2/c2-cadena-de-publicacion.mp4",
      poster: c2CadenaDePublicacionPoster,
    },
    mobile: {
      ratio: "45/53",
      source: {
        mp4: "/media/case-2/c2-cadena-de-publicacion-mobile.mp4",
        poster: c2CadenaDePublicacionMobilePoster,
      },
    },
  },
  // Case 3
  "c3-tres-paneles": {
    kind: "video",
    ratio: "800/517",
    source: {
      mp4: "/media/case-3/c3-tres-paneles.mp4",
      poster: c3TresPanelesPoster,
    },
  },
  "c3-origen-de-los-datos": {
    kind: "image",
    source: c3OrigenDeLosDatos,
    mobile: { ratio: "180/353", source: c3OrigenDeLosDatosMobile },
  },
  "c3-backoffice-chile": { kind: "image", source: c3BackofficeChile },
  "c3-panel-de-columna": {
    kind: "video",
    ratio: "1040/728",
    source: {
      mp4: "/media/case-3/c3-panel-de-columna.mp4",
      poster: c3PanelDeColumnaPoster,
    },
  },
  "c3-pestanas-del-detalle": {
    kind: "video",
    ratio: "40/21",
    source: {
      mp4: "/media/case-3/c3-pestanas-del-detalle.mp4",
      poster: c3PestanasDelDetallePoster,
    },
  },
  "c3-estilos-de-etapa": {
    kind: "video",
    ratio: "80/43",
    source: {
      mp4: "/media/case-3/c3-estilos-de-etapa.mp4",
      poster: c3EstilosDeEtapaPoster,
    },
  },
  "c3-etapas-y-estados": {
    kind: "video",
    ratio: "383/150",
    source: {
      mp4: "/media/case-3/c3-etapas-y-estados.mp4",
      poster: c3EtapasYEstadosPoster,
    },
    mobile: {
      ratio: "45/59",
      source: {
        mp4: "/media/case-3/c3-etapas-y-estados-mobile.mp4",
        poster: c3EtapasYEstadosMobilePoster,
      },
    },
  },
  // About: the portrait beside the first paragraph, 4:5 and cropped from the
  // centre (object-fit: cover). Provisional: the gallery's first photo, until
  // the final one arrives.
  "about-retrato": { kind: "image", ratio: "4/5", source: aboutGaleria01 },
  // About: the two screenshots side by side, with their own ratio (no
  // ratio here: it comes from the file).
  "about-mapa-total-war": { kind: "image", source: aboutMapaTotalWar },
  "about-turin-dark-souls": { kind: "image", source: aboutTurinDarkSouls },
  // The gallery: one key per photo, in the order they are shown. Each alt
  // goes in the MDX of every language, under the same key.
  "about-galeria-amigos": {
    kind: "gallery",
    source: [
      { key: "02", image: aboutGaleria02 },
      { key: "03", image: aboutGaleria03 },
      { key: "04", image: aboutGaleria04 },
      { key: "05", image: aboutGaleria05 },
      { key: "06", image: aboutGaleria06 },
      { key: "07", image: aboutGaleria07 },
      { key: "08", image: aboutGaleria08 },
    ],
  },
} as const satisfies Record<string, VisualEntry>;

export const registry = { ...covers, ...pieces };

export type VisualId = keyof typeof registry;
export type CoverId = keyof typeof covers;

/** The registry entry for a piece. A misspelled id does not compile. */
export function getVisual(id: VisualId): VisualEntry | CoverEntry {
  return registry[id];
}

/** A cover's entry. */
export function getCover(id: CoverId): CoverEntry {
  return covers[id];
}

/** Each case's cover. A case without one does not compile. */
export const caseCovers: Record<CaseId, CoverId> = {
  "case-1": "c1-portada",
  "case-2": "c2-portada",
  "case-3": "c3-portada",
};

/** Narrows an id from an MDX file, which TypeScript cannot check. */
export function isVisualId(id: string): id is VisualId {
  return Object.hasOwn(registry, id);
}

export function isCoverId(id: VisualId): id is CoverId {
  return Object.hasOwn(covers, id);
}
