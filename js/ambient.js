// © 2026 Kio (kiotechnology.com.br). Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização.
// Movimento ambiente: formas orgânicas "respirando", aura do cursor, botões magnéticos e tilt do logo.
import { animate, SPRING_SOFT, SPRING_BOUNCY } from "./motion-lib.js";

const BLOB_SHAPES = [
  "42% 58% 63% 37% / 41% 44% 56% 59%",
  "61% 39% 44% 56% / 52% 63% 37% 48%",
  "38% 62% 52% 48% / 62% 37% 63% 38%",
  "42% 58% 63% 37% / 41% 44% 56% 59%",
];

/** Formas orgânicas mudam de contorno devagar, como algo vivo.
 *  Ex.: breatheBlobs(document.querySelectorAll("[data-blob]")) */
export function breatheBlobs(blobs) {
  blobs.forEach((blob, i) => {
    animate(blob, { borderRadius: BLOB_SHAPES, rotate: [0, i ? -25 : 25, 0] }, { duration: 14 + i * 4, repeat: Infinity, ease: "easeInOut" });
  });
}

/** Luz verde suave acompanha o cursor com atraso de mola.
 *  Ex.: initAura(document.querySelector("#aura")) */
export function initAura(auraEl) {
  window.addEventListener("pointermove", (e) => {
    animate(auraEl, { x: e.clientX, y: e.clientY, opacity: 1 }, { type: "spring", stiffness: 60, damping: 18 });
  });
}

/** [data-magnetic] é puxado de leve pelo cursor e volta assentando.
 *  Ex.: initMagnetic(document.querySelectorAll("[data-magnetic]")) */
export function initMagnetic(elements) {
  elements.forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      animate(el, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.4 }, SPRING_SOFT);
    });
    el.addEventListener("pointerleave", () => animate(el, { x: 0, y: 0 }, SPRING_BOUNCY));
  });
}

/** No hero, o logo inclina para o cursor e o disco faz o contra-movimento (profundidade).
 *  Ex.: initHeroTilt(document.querySelector(".hero")) */
export function initHeroTilt(heroEl) {
  const logo = heroEl.querySelector(".hero__logo");
  const disc = heroEl.querySelector(".hero__disc");
  heroEl.addEventListener("pointermove", (e) => {
    const px = e.clientX / window.innerWidth - 0.5;
    const py = e.clientY / window.innerHeight - 0.5;
    animate(logo, { rotateY: px * 22, rotateX: -py * 18, x: px * 18, y: py * 14 }, SPRING_SOFT);
    animate(disc, { x: -px * 24, y: -py * 18 }, SPRING_SOFT);
  });
  heroEl.addEventListener("pointerleave", () => animate([logo, disc], { rotateY: 0, rotateX: 0, x: 0, y: 0 }, SPRING_BOUNCY));
}
