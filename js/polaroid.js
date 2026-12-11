// © 2026 Kio (kiotechnology.com.br). Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização.
// Polaroid arrastável: inclina conforme a velocidade e volta ao lugar com mola.
import { animate, SPRING_SNAPPY } from "./motion-lib.js";

const REST_ROTATE = -4;
const RETURN_SPRING = { type: "spring", stiffness: 170, damping: 11 };

/** Ex.: initPolaroid(document.querySelector("#polaroid")) */
export function initPolaroid(cardEl) {
  const drag = { active: false, startX: 0, startY: 0, lastX: 0 };
  cardEl.addEventListener("pointerdown", (e) => startDrag(e, drag, cardEl));
  cardEl.addEventListener("pointermove", (e) => moveDrag(e, drag, cardEl));
  cardEl.addEventListener("pointerup", () => endDrag(drag, cardEl));
  cardEl.addEventListener("pointercancel", () => endDrag(drag, cardEl));
}

function startDrag(e, drag, cardEl) {
  Object.assign(drag, { active: true, startX: e.clientX, startY: e.clientY, lastX: e.clientX });
  cardEl.setPointerCapture(e.pointerId);
  animate(cardEl, { scale: 1.06 }, SPRING_SNAPPY);
}

function moveDrag(e, drag, cardEl) {
  if (!drag.active) return;
  const velocityX = e.clientX - drag.lastX;
  drag.lastX = e.clientX;
  const tilt = Math.max(-18, Math.min(18, velocityX * 1.2));
  animate(cardEl, { x: e.clientX - drag.startX, y: e.clientY - drag.startY, rotate: REST_ROTATE + tilt }, SPRING_SNAPPY);
}

function endDrag(drag, cardEl) {
  if (!drag.active) return;
  drag.active = false;
  animate(cardEl, { x: 0, y: 0, rotate: REST_ROTATE, scale: 1 }, RETURN_SPRING);
}
