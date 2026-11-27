import { COMPANY_CONFIG } from '../config/company';

/**
 * Generates a clean WhatsApp Click-to-Chat URL
 * @param customMessage Optional custom inquiry text
 * @param customPhone Optional phone number override
 */
export function getWhatsAppUrl(customMessage?: string, customPhone?: string): string {
  const phone = (customPhone || COMPANY_CONFIG.whatsapp.phone).replace(/[^0-9]/g, '');
  const message = customMessage || COMPANY_CONFIG.whatsapp.defaultMessage;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Pre-formatted WhatsApp inquiry messages for specific service or project inquiries
 */
export function getProjectWhatsAppUrl(projectTitle: string, category?: string): string {
  const msg = `Hello Jenish Architect & Construction, I am interested in discussing a project similar to "${projectTitle}" (${category || 'Architecture'}). Could we arrange a consultation?`;
  return getWhatsAppUrl(msg);
}

export function getServiceWhatsAppUrl(serviceTitle: string): string {
  const msg = `Hello Jenish Architect & Construction team, I would like to inquire about your "${serviceTitle}" services and request a consultation.`;
  return getWhatsAppUrl(msg);
}
