// © 2026 Kio (kiotechnology.com.br). Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização.
// Logo em traço único (rosa que vira perfil de rosto + folhas), redesenhado em SVG para poder ser "desenhado".
import { animate, stagger, EASE_BREATH } from "./motion-lib.js";

// Ordem importa: o desenho segue rosa → rosto → caule → folhas.
const LOGO_PATHS = [
  "M95 70 C105 60 118 70 110 80 C100 92 80 82 85 65 C92 45 125 45 128 72 C131 100 95 112 75 98 C55 82 62 45 90 35 C108 29 122 33 128 40",
  "M128 40 C150 46 163 68 161 92 C160 104 165 110 172 120 L165 124 C166 129 168 133 163 136 C167 139 166 144 160 146 C160 156 152 162 140 162 C134 174 134 190 138 205",
  "M100 106 C100 140 95 172 82 205",
  "M98 142 C82 126 62 132 57 150 C74 157 90 154 98 142 Z",
  "M95 165 C112 152 131 159 134 174 C119 181 103 177 95 165 Z",
];

// O "apagado" inicial vai em atributo, não em CSS: o Motion anima SVG via atributo
// e uma regra CSS de stroke-dashoffset sobrescreveria a animação.
function pathsMarkup(hidden) {
  const dash = hidden ? ' stroke-dasharray="1" stroke-dashoffset="1"' : "";
  return LOGO_PATHS.map((d) => `<path d="${d}" pathLength="1"${dash} />`).join("");
}

/** Preenche o <symbol> da nav (já desenhado) e cada [data-logo] (apagado, se for animar).
 *  Ex.: mountLogos({ animated: true }) */
export function mountLogos({ animated }) {
  document.querySelector("[data-logo-paths]").innerHTML = pathsMarkup(false);
  document.querySelectorAll("[data-logo]").forEach((el) => {
    el.innerHTML = `<svg class="logo-svg" viewBox="0 0 200 220" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${pathsMarkup(animated)}</g></svg>`;
  });
}

/** Desenha o logo de um container traço a traço. Retorna a animação (await-ável).
 *  Ex.: await drawLogo(document.querySelector('[data-logo="hero"]'), 2.2) */
export function drawLogo(container, duration = 2) {
  const paths = container.querySelectorAll("path");
  return animate(paths, { strokeDashoffset: [1, 0] }, { duration: duration / 2, ease: EASE_BREATH, delay: stagger(duration / 2 / paths.length) });
}
