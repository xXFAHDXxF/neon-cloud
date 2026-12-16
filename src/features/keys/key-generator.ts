/** توليد أكواد مفاتيح عشوائية آمنة (20 حرفًا ورقمًا مقسّمة 4 مجموعات). */
export function secureAccessCode(): string {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const length = 20;
  let output = "";
  while (output.length < length) {
    const bytes = new Uint8Array(32);
    crypto.getRandomValues(bytes);
    for (const byte of bytes) {
      if (byte < 252) {
        output += alphabet[byte % alphabet.length];
        if (output.length === length) break;
      }
    }
  }
  return output.match(/.{1,5}/g)?.join("-") || output;
}
