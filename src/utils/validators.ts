export function validateName(name: string): string {
  if (!name.trim()) return 'Name is required';
  if (name.trim().length < 2) return 'Name must be at least 2 characters';
  return '';
}

export function validatePhone(phone: string): string {
  const cleaned = phone.replace(/\s/g, '');
  if (!cleaned) return 'Phone number is required';
  if (!/^(?:\+254|254|0)[17]\d{8}$/.test(cleaned)) {
    return 'Enter a valid Kenyan number, e.g. 0712345678';
  }
  return '';
}

export function validateEmail(email: string): string {
  if (!email.trim()) return '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return 'Enter a valid email address';
  }
return '';

}


export function normalizeKraPin(pin: string): string {
  return pin.trim().toUpperCase();
}
export function validateKraPin(pin: string): string {
  const value = normalizeKraPin(pin);
  if (!value)return '';
  if (!/^[A-Z][0-9]{9}[A-Z]$/.test(value)) {
    return 'Enter a valid KRA PIN, e.g. A123456789B';
  }
  return '';
}