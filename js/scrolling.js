// © 2026 Kio (kiotechnology.com.br). Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização.
// Tudo ligado ao scroll: nav, revelações, parallax do hero, frase que "acende" e logo do contato.
import { animate, scroll, inView, EASE_OUT_EXPO } from "./motion-lib.js";
import { drawLogo } from "./logo.js";

/** Nav ganha fundo de vidro depois de rolar.
 *  Ex.: initNav(document.querySelector("#nav")) */
export function initNav(navEl) {
  scroll((progress, info) => navEl.classList.toggle("is-solid", info.y.current > 40));
}

/** [data-reveal] sobe suave ao entrar na tela, em cascata com os irmãos.
 *  Ex.: initReveals(document.querySelectorAll("[data-reveal]")) */
export function initReveals(elements) {
  elements.forEach((el) => {
    const siblings = [...el.parentElement.querySelectorAll(":scope > [data-reveal]")];
    const delay = Math.min(siblings.indexOf(el), 6) * 0.08;
    inView(el, () => {
      animate(el, { opacity: [0, 1], y: [36, 0] }, { duration: 1.1, ease: EASE_OUT_EXPO, delay });
    }, { amount: 0.25 });
  });
}

/** Hero: formas e logo se deslocam em velocidades diferentes ao rolar.
 *  Ex.: initHeroParallax(document.querySelector(".hero")) */
export function initHeroParallax(heroEl) {
  const opts = { target: heroEl, offset: ["start start", "end start"] };
  scroll(animate(".blob--sage", { y: [0, 160] }, { ease: "linear" }), opts);
  scroll(animate(".blob--sand", { y: [0, -120] }, { ease: "linear" }), opts);
  scroll(animate(".hero__art", { y: [0, 90], opacity: [1, 0.3] }, { ease: "linear" }), opts);
}

/** As palavras da frase acendem na ordem de leitura; a foto sobe em parallax.
 *  Ex.: initPhrase(document.querySelector("#frase")) */
export function initPhrase(sectionEl) {
  const textEl = sectionEl.querySelector("#phrase-text");
  textEl.innerHTML = textEl.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
  const words = [...textEl.querySelectorAll(".w")];
  scroll((p) => words.forEach((w, i) => w.classList.toggle("is-lit", i < p * words.length)), { target: textEl, offset: ["start 0.8", "end 0.45"] });
  scroll(animate("#phrase-art", { y: [60, -60] }, { ease: "linear" }), { target: sectionEl, offset: ["start end", "end start"] });
}

/** O logo do contato se desenha quando aparece.
 *  Ex.: initContactLogo(document.querySelector('[data-logo="contact"]')) */
export function initContactLogo(logoEl) {
  inView(logoEl, () => { drawLogo(logoEl, 2.2); }, { amount: 0.6 });
}
