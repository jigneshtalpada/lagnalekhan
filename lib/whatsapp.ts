export const DEFAULT_WHATSAPP_NUMBER = "916355776441";

/**
 * Build a WhatsApp click-to-chat URL with pre-filled message.
 * If phoneNumber is omitted, opens WhatsApp share picker so the user can pick any contact/group.
 */
export function buildWhatsAppUrl(message: string, phoneNumber?: string): string {
  const encoded = encodeURIComponent(message);
  if (phoneNumber) {
    const cleanPhone = phoneNumber.replace(/[^\d]/g, "");
    return `https://wa.me/${cleanPhone}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
