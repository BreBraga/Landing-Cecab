export const WHATSAPP_NUMBER = "5521966352352"; // (21) 96635-2352

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = whatsappLink("Olá! Quero saber mais sobre o CECAB.");

export const INSTAGRAM_URL = "https://www.instagram.com/cecab.oficial/";
export const INSTAGRAM_HANDLE = "@cecab.oficial";

export const UNIDADES = ["Nova Iguaçu", "Japeri", "Mucajá", "Centro"];
