/**
 * Monta o link de WhatsApp com o sufixo dinâmico da palavra-chave.
 * Sempre substitui o final da mensagem pela keyword contextual.
 */
export const WHATSAPP_PHONE = "5562982658713";
export const WHATSAPP_DISPLAY = "+55 62 98265-8713";

export const CHECKOUT_URL =
  "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=gabriel&site=iptvbrasileirao";

export function whatsappUrl(keyword: string = "IPTV Brasileirão"): string {
  const message = `Olá, gostaria de saber mais sobre ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}
