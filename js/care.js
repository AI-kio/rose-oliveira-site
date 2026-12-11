// © 2026 Kio (kiotechnology.com.br). Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização.
// Alternância Online / Presencial com pílula deslizante e troca dos cards.
import { animate, stagger, SPRING_BOUNCY, SPRING_SOFT } from "./motion-lib.js";

const CARE_MODES = {
  online: [
    { title: "De onde você estiver", text: "Em casa, no carro, no intervalo do trabalho — basta um lugar reservado e internet." },
    { title: "Plataforma segura", text: "Videochamada com privacidade, combinada antes de cada sessão." },
    { title: "A mesma escuta", text: "O cuidado e a atenção são os mesmos do consultório." },
  ],
  presencial: [
    { title: "Consultório acolhedor", text: "Um ambiente tranquilo, pensado para você se sentir à vontade." },
    // Endereço real do consultório (cadastro de Diadema, 11/12/2026).
    { title: "Av. Sete de Setembro, 897, sala 05 — Diadema", text: "Fácil de chegar; te mando a localização certinha ao agendar." },
    { title: "Horário marcado", text: "Sem sala de espera cheia: cada sessão tem seu tempo reservado." },
  ],
};

/** Ex.: initCare(document.querySelector("#atendimento")) */
export function initCare(sectionEl) {
  const pill = sectionEl.querySelector("#care-pill");
  const panel = sectionEl.querySelector("#care-panel");
  const buttons = [...sectionEl.querySelectorAll(".toggle__btn")];
  buttons.forEach((btn) => btn.addEventListener("click", () => selectMode(btn, buttons, pill, panel)));
  movePill(pill, buttons[0], { duration: 0 });
  renderPerks(panel, "online");
}

async function selectMode(btn, buttons, pill, panel) {
  if (btn.classList.contains("is-active")) return;
  buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
  buttons.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
  movePill(pill, btn, SPRING_BOUNCY);
  await animate(panel.children, { opacity: 0, x: -20 }, { duration: 0.22, delay: stagger(0.04) });
  renderPerks(panel, btn.dataset.mode);
}

function movePill(pill, btn, transition) {
  animate(pill, { x: btn.offsetLeft, width: `${btn.offsetWidth}px` }, transition);
}

function renderPerks(panel, mode) {
  panel.innerHTML = CARE_MODES[mode].map((p) => `<article class="perk"><h3>${p.title}</h3><p>${p.text}</p></article>`).join("");
  animate(panel.children, { opacity: [0, 1], x: [30, 0] }, { ...SPRING_SOFT, delay: stagger(0.07) });
}
