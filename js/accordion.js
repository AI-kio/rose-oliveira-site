// © 2026 Kio (kiotechnology.com.br). Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização.
// Acordeão com altura animada por mola — usado nos Temas e nas Dúvidas.
import { animate, SPRING_SOFT } from "./motion-lib.js";

export const TOPICS = [
  { title: "Ansiedade", text: "Pensamentos acelerados, preocupação constante, aperto no peito. Vamos entender juntos de onde isso vem e encontrar formas mais leves de lidar." },
  { title: "Autoestima", text: "Aquela voz interna que critica demais. Trabalhamos para você se enxergar com mais gentileza e confiança." },
  { title: "Relacionamentos", text: "Família, amizades, amor, trabalho. Entender seus padrões ajuda a construir vínculos mais saudáveis." },
  { title: "Luto e perdas", text: "Perder alguém ou algo importante muda tudo. Aqui há espaço para a dor e para reconstruir sentido, no seu tempo." },
  { title: "Estresse e esgotamento", text: "Quando dar conta de tudo virou regra e o corpo começou a cobrar. Vamos olhar para limites e prioridades." },
  { title: "Autoconhecimento", text: "Não precisa estar em crise para fazer terapia. Conhecer melhor a si mesma(o) é um presente para a vida toda." },
];

export const FAQ = [
  { title: "Como sei se preciso de terapia?", text: "Se algo tem pesado, se repetido ou tirado sua paz, já é motivo suficiente. Você não precisa de um diagnóstico para procurar ajuda." },
  { title: "Terapia online funciona mesmo?", text: "Sim. A escuta e o vínculo acontecem igualmente pela tela, com a vantagem de você estar no seu espaço e sem deslocamento." },
  { title: "Quanto tempo dura cada sessão?", text: "Em geral 50 minutos, uma vez por semana. A frequência pode ser ajustada conforme o que for melhor para você." },
  { title: "O que eu falar fica entre nós?", text: "Sim. O sigilo é um dever ético da psicologia, previsto no Código de Ética Profissional do Psicólogo." },
  { title: "Como funcionam valores e horários?", text: "Pelo WhatsApp, a Vau, minha assistente, te mostra os horários disponíveis e já marca. Valores e formas de pagamento eu passo na primeira conversa." },
];

/** Renderiza itens e liga abrir/fechar (um aberto por vez).
 *  Ex.: mountAccordion(document.querySelector("#faq"), FAQ, "faq__item") */
export function mountAccordion(container, items, itemClass) {
  container.innerHTML = items.map((item, i) => itemMarkup(item, i, itemClass)).join("");
  const nodes = [...container.querySelectorAll(`.${itemClass}`)];
  nodes.forEach((node) => node.querySelector(".topic__head").addEventListener("click", () => toggleItem(node, nodes)));
  return nodes;
}

function itemMarkup(item, i, itemClass) {
  return `<div class="${itemClass}" data-reveal>
    <button class="topic__head" aria-expanded="false" aria-controls="${itemClass}-${i}">
      <h3>${item.title}</h3><span class="topic__icon" aria-hidden="true">+</span>
    </button>
    <div class="topic__body" id="${itemClass}-${i}"><p>${item.text}</p></div>
  </div>`;
}

function toggleItem(node, nodes) {
  const opening = !node.classList.contains("is-open");
  nodes.filter((n) => n !== node && n.classList.contains("is-open")).forEach(closeItem);
  opening ? openItem(node) : closeItem(node);
}

async function openItem(node) {
  const body = node.querySelector(".topic__body");
  node.classList.add("is-open");
  node.querySelector(".topic__head").setAttribute("aria-expanded", "true");
  animate(node.querySelector(".topic__icon"), { rotate: 45 }, SPRING_SOFT);
  await animate(body, { height: [0, body.scrollHeight] }, SPRING_SOFT);
  if (node.classList.contains("is-open")) body.style.height = "auto";
}

function closeItem(node) {
  const body = node.querySelector(".topic__body");
  node.classList.remove("is-open");
  node.querySelector(".topic__head").setAttribute("aria-expanded", "false");
  animate(node.querySelector(".topic__icon"), { rotate: 0 }, SPRING_SOFT);
  animate(body, { height: [body.offsetHeight, 0] }, { duration: 0.35, ease: [0.4, 0, 0.2, 1] });
}
