// © 2026 Kio (kiotechnology.com.br). Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização.
// "Como você está chegando hoje?" — a pessoa escolhe e recebe uma resposta acolhedora na voz da Rose.
import { animate } from "./motion-lib.js";
import { whatsappLink, BOOKING_MESSAGE } from "./whatsapp.js";

const MOOD_REPLIES = {
  ansiosa: "A ansiedade costuma falar alto, né? Respirar fundo agora já ajuda um pouco — e entender o que acelera seus pensamentos ajuda ainda mais.",
  cansada: "Cansaço também é um sinal. Às vezes a gente só percebe que precisa de pausa quando já passou do limite. Aqui você pode largar a obrigação de dar conta de tudo.",
  confusa: "Tudo bem não saber direito o que está sentindo. A terapia é justamente um lugar para organizar isso, com calma, junto comigo.",
  triste: "Sinto muito que esteja assim. Você não precisa atravessar isso sozinha(o). Se a dor estiver forte demais agora, o CVV atende 24h pelo 188.",
  curiosa: "Que bom que você chegou até aqui! Curiosidade é um ótimo começo. Fique à vontade para explorar e me chamar quando quiser.",
  bem: "Que bom! Terapia não é só para momentos difíceis — também é um espaço de autoconhecimento e de crescimento.",
};

/** Liga os chips de humor à caixa de resposta.
 *  Ex.: initCheckin(document.querySelector("#checkin-chips"), document.querySelector("#checkin-reply")) */
export function initCheckin(chipsEl, replyEl) {
  const chips = [...chipsEl.querySelectorAll(".chip")];
  chips.forEach((chip) => chip.addEventListener("click", () => pickMood(chip, chips, replyEl)));
}

async function pickMood(chip, chips, replyEl) {
  chips.forEach((c) => c.classList.toggle("is-picked", c === chip));
  animate(chip, { scale: [1, 0.9, 1.08, 1] }, { duration: 0.5 });
  const old = replyEl.firstElementChild;
  if (old) await animate(old, { opacity: 0, y: -12, filter: "blur(6px)" }, { duration: 0.25 });
  replyEl.innerHTML = replyMarkup(MOOD_REPLIES[chip.dataset.mood]);
  animate(replyEl.firstElementChild, { opacity: [0, 1], y: [24, 0], filter: ["blur(8px)", "blur(0px)"] }, { duration: 0.7, ease: [0.16, 1, 0.3, 1] });
}

// O humor escolhido NÃO vai na mensagem do WhatsApp: é sigilo, quem decide contar é a pessoa.
function replyMarkup(text) {
  const link = whatsappLink(BOOKING_MESSAGE);
  return `<div class="reply"><p>${text}</p><span>— Rose</span>
    <a class="reply__cta" href="${link}" target="_blank" rel="noopener">Quando quiser, a Vau marca uma conversa →</a></div>`;
}
