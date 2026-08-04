import { WHATSAPP_NUMBER } from "./types";

export function formatPrice(price: number): string {
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function buildWhatsAppUrl(productName: string, price: number): string {
  const message = `Olá! Tenho interesse na peça *${productName}* no valor de *${formatPrice(price)}*. Ainda está disponível?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(): string {
  const message = "Olá! Gostaria de atendimento sobre as bijuterias.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
