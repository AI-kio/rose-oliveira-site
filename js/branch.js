// © 2026 Kio (kiotechnology.com.br). Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização.
// Ramo de eucalipto no vaso, em SVG (substitui a foto, que vinha pixelada da arte).
// O caule se desenha ao aparecer, as folhas brotam em sequência e depois balançam devagar.
import { animate, inView, stagger, SPRING_BOUNCY, EASE_BREATH } from "./motion-lib.js";

const STEM = [[250, 338], [238, 236], [170, 150], [62, 86]]; // cúbica: boca do vaso → ponta
const LEAF_STOPS = [0.16, 0.24, 0.33, 0.42, 0.5, 0.59, 0.67, 0.76, 0.84, 0.92];
const LEAF_PATH = "M0 0 C-19 -7 -22 -40 0 -47 C22 -40 19 -7 0 0 Z";
const VASE_PATH = "M224 330 C224 318 276 318 276 330 C276 340 268 344 270 352 C318 364 330 402 326 442 C322 482 298 494 250 494 C202 494 178 482 174 442 C170 402 182 364 230 352 C232 344 224 340 224 330 Z";

// Ponto e ângulo (graus) da cúbica em t.
function stemPoint(t) {
  const [p0, p1, p2, p3] = STEM;
  const u = 1 - t;
  const at = (i) => u ** 3 * p0[i] + 3 * u * u * t * p1[i] + 3 * u * t * t * p2[i] + t ** 3 * p3[i];
  const d = (i) => 3 * u * u * (p1[i] - p0[i]) + 6 * u * t * (p2[i] - p1[i]) + 3 * t * t * (p3[i] - p2[i]);
  return { x: at(0), y: at(1), angle: (Math.atan2(d(1), d(0)) * 180) / Math.PI };
}

function leafMarkup(t, i) {
  const { x, y, angle } = stemPoint(t);
  const side = i % 2 ? 1 : -1;
  const scale = 1.05 - t * 0.45; // folhas menores perto da ponta
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(angle + 90 + side * 62).toFixed(1)}) scale(${scale.toFixed(2)})">
    <g class="branch-leaf"><path d="${LEAF_PATH}" fill="#a9b8ac" stroke="#7e9a8b" stroke-width="1.4" /><path d="M0 -2 L0 -40" stroke="#7e9a8b" stroke-width="1" /></g>
  </g>`;
}

function branchSvg() {
  const [p0, p1, p2, p3] = STEM;
  return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice">
    <path class="branch-stem" d="M${p0} C${p1} ${p2} ${p3}" fill="none" stroke="#8a8f7e" stroke-width="2.4" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" />
    ${LEAF_STOPS.map(leafMarkup).join("")}
    <path d="${VASE_PATH}" fill="#e6dccd" stroke="#d5c8b5" stroke-width="1.5" />
    <path d="M200 400 C204 450 220 474 240 482" fill="none" stroke="#f3ede4" stroke-width="6" stroke-linecap="round" opacity="0.7" />
  </svg>`;
}

/** Monta o ramo e anima quando entra na tela.
 *  Ex.: initBranch(document.querySelector("#phrase-art")) */
export function initBranch(artEl, { animated }) {
  artEl.innerHTML = branchSvg();
  const stem = artEl.querySelector(".branch-stem");
  const leaves = artEl.querySelectorAll(".branch-leaf");
  if (!animated) return stem.setAttribute("stroke-dashoffset", "0");
  animate(leaves, { scale: 0 }, { duration: 0 });
  inView(artEl, () => { growBranch(stem, leaves); }, { amount: 0.4 });
}

async function growBranch(stem, leaves) {
  animate(stem, { strokeDashoffset: [1, 0] }, { duration: 1.6, ease: EASE_BREATH });
  await animate(leaves, { scale: [0, 1] }, { ...SPRING_BOUNCY, delay: stagger(0.12, { startDelay: 0.3 }) });
  leaves.forEach((leaf, i) => {
    animate(leaf, { rotate: [0, i % 2 ? 5 : -5, 0] }, { duration: 3.5 + (i % 3), repeat: Infinity, ease: "easeInOut" });
  });
}
