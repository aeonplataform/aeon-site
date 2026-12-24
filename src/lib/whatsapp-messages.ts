import { productFromPath, type ProductKey } from "./products";

/** Primeira mensagem de cada frente no WhatsApp. Textos definidos pela Larissa: fonte única para botões, rodapés e botão flutuante. */
export const WA_PRODUCT: Record<ProductKey, string> = {
  presence: "Olá! Conheci a AEON Move e gostaria de entender melhor como funciona o acompanhamento estratégico de presença digital.",
  growth: "Olá! Gostaria de conhecer melhor a consultoria estratégica de expansão da AEON Growth.",
  studio: "Olá! Tenho interesse em desenvolver um projeto digital com a AEON Studio e gostaria de solicitar uma proposta.",
  "12vozes": "Olá! Gostaria de conhecer melhor o movimento 12 Vozes e o projeto de coautoria Chamadas para Mais.",
};

/** Depois do envio, a conversa já diz o que a pessoa fez. A modalidade ou o serviço escolhido entra no fim (ContactButton, withTopic). */
export const WA_SENT: Record<ProductKey, string> = {
  presence: "Olá! Fiz o diagnóstico da AEON Move e gostaria de conversar com a equipe sobre a minha presença digital.",
  growth: "Olá! Enviei minha análise estratégica da AEON Growth e gostaria de conversar com a equipe.",
  studio: "Olá! Acabei de enviar meu projeto para a AEON Studio e gostaria de conversar sobre a proposta.",
  "12vozes": "Olá! Enviei minha candidatura ao projeto Chamadas para Mais, do movimento 12 Vozes, e gostaria de conversar com a equipe.",
};

export const WA_EDITORA = "Olá! Gostaria de conversar com a equipe editorial sobre o desenvolvimento do meu livro.";
/** Páginas institucionais, em que ainda não se sabe qual frente a pessoa procura. */
export const WA_AEON = "Olá! Conheci a AEON pelo site e gostaria de conversar com a equipe.";

/** Textos antigos que podem estar gravados nas configurações. Quem não os personalizou passa a usar os novos. */
const OLD: Record<string, string> = {
  "Olá! Conheci a AEON pelo site e gostaria de conversar sobre meu projeto editorial.": WA_AEON,
  "Olá! Tenho interesse em desenvolver e publicar meu livro com a AEON.": WA_EDITORA,
};
export const currentMessage = (stored: string) => OLD[stored.trim()] ?? stored;

export type SiteMessages = { home: string; publicacao: string; coautoria: string };

/** Mensagem e nome de medição para a página em que a pessoa está. */
export function messageForPath(pathname: string, m: SiteMessages): { message: string; place: string } {
  const product = productFromPath(pathname);
  if (product) return { message: WA_PRODUCT[product.key], place: product.path.slice(1) };
  if (pathname.startsWith("/coautoria")) return { message: m.coautoria, place: "coautoria" };
  if (pathname.startsWith("/publique") || pathname.startsWith("/livros")) return { message: m.publicacao, place: "editora" };
  return { message: m.home, place: "" };
}
