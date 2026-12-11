// © 2026 Kio (kiotechnology.com.br). Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização.
// Camada fina sobre o Motion: a versão/CDN da lib muda só aqui.
// Versão fixada de propósito (a doc do Motion recomenda não usar "latest").
export { animate, scroll, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion@11.11.13/+esm";

export const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Molas do site — psicologia pede movimento calmo: pouco bounce, assentamento suave.
export const SPRING_SNAPPY = { type: "spring", stiffness: 380, damping: 30 };
export const SPRING_SOFT = { type: "spring", stiffness: 120, damping: 20 };
export const SPRING_BOUNCY = { type: "spring", stiffness: 220, damping: 14 };
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
export const EASE_BREATH = [0.45, 0, 0.55, 1];
