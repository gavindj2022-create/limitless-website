// Pure phone helper shared by the server (GHL sync, validation) and the browser
// (form checks). No env or network access here.

/** US numbers only: 10 digits, or 11 starting with 1. Anything else is null. */
export function toE164(phone: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return null;
}
