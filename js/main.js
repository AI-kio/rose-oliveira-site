// © 2026 Kio (kiotechnology.com.br). Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização.
// Ponto de entrada: monta conteúdo e animações na ordem certa.
import { reducedMotion, finePointer } from "./motion-lib.js";
import { mountLogos } from "./logo.js";
import { playLoader, splitWords, revealHero } from "./intro.js";
import { breatheBlobs, initAura, initMagnetic, initHeroTilt } from "./ambient.js";
import { initCheckin } from "./checkin.js";
import { initBreathe } from "./breathe.js";
import { initPolaroid } from "./polaroid.js";
import { mountAccordion, TOPICS, FAQ } from "./accordion.js";
import { initCare } from "./care.js";
import { initBranch } from "./branch.js";
import { initNav, initReveals, initHeroParallax, initPhrase, initContactLogo } from "./scrolling.js";

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// Conteúdo e interações que funcionam mesmo com "reduzir movimento".
function mountContent() {
  mountLogos({ animated: !reducedMotion });
  mountAccordion($("#topics"), TOPICS, "topic");
  mountAccordion($("#faq"), FAQ, "faq__item");
  initNav($("#nav"));
  initCheckin($("#checkin-chips"), $("#checkin-reply"));
  initBreathe($("#breathe-orb"));
  initPolaroid($("#polaroid"));
  initCare($("#atendimento"));
  initBranch($("#phrase-art"), { animated: !reducedMotion });
}

function initScrollMotion() {
  breatheBlobs($$("[data-blob]"));
  initHeroParallax($(".hero"));
  initPhrase($("#frase"));
  initContactLogo($('[data-logo="contact"]'));
  initReveals($$("[data-reveal]"));
}

function initPointerMotion() {
  if (!finePointer) return;
  initAura($("#aura"));
  initMagnetic($$("[data-magnetic]"));
  initHeroTilt($(".hero"));
}

async function boot() {
  window.__motionBooted = true;
  mountContent();
  if (reducedMotion) return finishLoading();
  const words = splitWords($("#hero-title"));
  initScrollMotion();
  initPointerMotion();
  await playLoader($("#loader"));
  finishLoading();
  revealHero(words);
}

function finishLoading() {
  $("#loader")?.remove();
  document.body.classList.remove("is-loading");
  if (reducedMotion) document.documentElement.classList.remove("js");
}

boot();
