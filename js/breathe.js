// © 2026 Kio (kiotechnology.com.br). Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização.
// Exercício "Respire comigo": o círculo cresce e encolhe no ritmo 4-4-6, por 3 ciclos.
import { animate, EASE_BREATH } from "./motion-lib.js";

const PHASES = [
  { label: "Inspire…", scale: 1.5, seconds: 4 },
  { label: "Segure", scale: 1.5, seconds: 4 },
  { label: "Solte devagar…", scale: 1, seconds: 6 },
];
const CYCLES = 3;

/** Ex.: initBreathe(document.querySelector("#breathe-orb")) */
export function initBreathe(orbEl) {
  const ui = {
    // Anima só a bolha de fundo: escalar o texto junto o deixava borrado.
    core: orbEl.querySelector(".breathe__bubble"),
    rings: orbEl.querySelectorAll(".breathe__ring"),
    label: orbEl.querySelector("#breathe-label"),
    count: orbEl.querySelector("#breathe-count"),
  };
  const session = { running: false, controls: [] };
  orbEl.addEventListener("click", () => (session.running ? stopSession(session, ui) : runSession(session, ui)));
}

async function runSession(session, ui) {
  session.running = true;
  for (let cycle = 1; cycle <= CYCLES && session.running; cycle++) {
    for (const phase of PHASES) {
      if (!session.running) return;
      await playPhase(phase, cycle, session, ui);
    }
  }
  if (session.running) finishSession(session, ui);
}

function playPhase(phase, cycle, session, ui) {
  ui.label.textContent = phase.label;
  const transition = { duration: phase.seconds, ease: EASE_BREATH };
  session.controls = [
    animate(ui.core, { scale: phase.scale }, transition),
    animate(ui.rings, { scale: 0.8 + phase.scale * 0.25, opacity: phase.scale > 1 ? 0.9 : 0.5 }, transition),
    animate(phase.seconds, 0, { duration: phase.seconds, ease: "linear", onUpdate: (v) => (ui.count.textContent = `${Math.ceil(v)} · ciclo ${cycle}/${CYCLES}`) }),
  ];
  return Promise.all(session.controls);
}

function stopSession(session, ui) {
  session.running = false;
  session.controls.forEach((c) => c.stop());
  resetOrb(ui, "Toque para começar");
}

function finishSession(session, ui) {
  session.running = false;
  resetOrb(ui, "Muito bem ♡");
}

function resetOrb(ui, text) {
  ui.label.textContent = text;
  ui.count.textContent = "";
  animate(ui.core, { scale: 1 }, { type: "spring", stiffness: 120, damping: 16 });
  animate(ui.rings, { scale: 1, opacity: 1 }, { duration: 0.8 });
}
