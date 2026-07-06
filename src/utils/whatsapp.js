export function normalisePhone(phone = '') {
  return String(phone).replace(/[^0-9]/g, '');
}

export function createWhatsAppContactLink(phone, message = '') {
  const cleanPhone = normalisePhone(phone);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function createWhatsAppShareLink(text = 'Check out this service on PHIDONKAM', url = window.location.href) {
  return `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
}
