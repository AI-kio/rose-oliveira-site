// © 2026 Kio (kiotechnology.com.br). Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização.
// Links de WhatsApp com mensagem pronta. O número é o da Vau, assistente de agendamento (staging do zapbot,
// tenant rose-oliveira), escolhido em 11/12/2026: quem clica já cai em quem marca o horário.
// O número da Meta é um só e alterna entre as demos (scripts/demo-numero.sh no zapbot).
const WHATSAPP_NUMBER = "5511928161930";

export const BOOKING_MESSAGE = "Olá! Quero marcar uma primeira conversa com a Rose.";

/** Monta o link wa.me com o texto já preenchido.
 *  Ex.: whatsappLink("Olá!") → "https://wa.me/5511928161930?text=Ol%C3%A1!" */
export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
