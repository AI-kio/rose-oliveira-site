// © 2026 Kio (kiotechnology.com.br). Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização.
// Loader (logo se desenhando) e entrada do hero.
import { animate, stagger, SPRING_SOFT, EASE_OUT_EXPO } from "./motion-lib.js";
import { drawLogo } from "./logo.js";

/** Desenha o logo, mostra o nome e abre a página num círculo que se expande.
 *  Ex.: await playLoader(document.querySelector("#loader")) */
export async function playLoader(loaderEl) {
  const name = loaderEl.querySelector(".loader__name");
  animate(name, { opacity: [0, 1], letterSpacing: ["0.6em", "0.35em"] }, { duration: 1.6, delay: 0.8, ease: EASE_OUT_EXPO });
  await drawLogo(loaderEl.querySelector("[data-logo]"), 2);
  await animate(loaderEl, { clipPath: ["circle(75% at 50% 50%)", "circle(0% at 50% 50%)"] }, { duration: 0.9, ease: [0.76, 0, 0.24, 1] });
  loaderEl.remove();
}

/** Quebra o título em palavras (mantendo o <em>) para subirem uma a uma.
 *  Ex.: splitWords(document.querySelector("#hero-title")) */
export function splitWords(titleEl) {
  const parts = [...titleEl.childNodes].flatMap((node) => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent.split(/\s+/).filter(Boolean);
    return [node.outerHTML];
  });
  titleEl.innerHTML = gluePunctuation(parts).map((p) => `<span class="word"><span>${p}</span></span>`).join(" ");
  return titleEl.querySelectorAll(".word > span");
}

// "<em>coragem</em>" + "." viravam duas palavras com espaço entre elas.
function gluePunctuation(parts) {
  return parts.reduce((acc, p) => {
    if (/^[.,!?;:]+$/.test(p) && acc.length) acc[acc.length - 1] += p;
    else acc.push(p);
    return acc;
  }, []);
}

/** Entrada do hero: palavras sobem, logo se desenha, o resto aparece com calma.
 *  Ex.: revealHero(words) */
export function revealHero(words) {
  animate(words, { y: ["115%", "0%"] }, { ...SPRING_SOFT, delay: stagger(0.07) });
  animate("[data-hero-fade]", { opacity: [0, 1], y: [20, 0] }, { duration: 1.2, ease: EASE_OUT_EXPO, delay: stagger(0.15, { startDelay: 0.5 }) });
  animate(".hero__disc", { scale: [0.6, 1], opacity: [0, 1] }, { duration: 1.6, ease: EASE_OUT_EXPO });
  drawLogo(document.querySelector('[data-logo="hero"]'), 2.6);
}
