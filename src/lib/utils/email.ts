// Obfuscated email assembly prevents static HTML scrapers from harvesting the address.
const EMAIL_USER_CODES = [100, 101, 118, 46, 105, 122, 122, 121, 118, 101, 114, 115, 101];
const EMAIL_DOMAIN_CODES = [103, 109, 97, 105, 108, 46, 99, 111, 109];

const decodeCodes = (codes: readonly number[]): string =>
  codes.map((code) => String.fromCharCode(code)).join('');

export const resolveProtectedEmail = (): string => {
  const user = decodeCodes(EMAIL_USER_CODES);
  const domain = decodeCodes(EMAIL_DOMAIN_CODES);
  return `${user}${String.fromCharCode(64)}${domain}`;
};

export const copyProtectedEmail = async (): Promise<boolean> => {
  const email = resolveProtectedEmail();
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
      return true;
    }
    const textArea = document.createElement('textarea');
    textArea.value = email;
    textArea.setAttribute('readonly', '');
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    document.body.appendChild(textArea);
    textArea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textArea);
    return ok;
  } catch {
    return false;
  }
};
