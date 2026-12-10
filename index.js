import QRCode from 'qrcode';

export class InvalidAccountError extends Error {
  constructor() {
    super('Use a string of exactly 16 ASCII digits; whitespace is allowed.');
    this.name = 'InvalidAccountError';
  }
}

export async function generateDemoQr(account, { origin = 'https://qpay.kg' } = {}) {
  const digits = typeof account === 'string' ? account.replace(/\s/g, '') : '';
  if (!/^[0-9]{16}$/.test(digits)) throw new InvalidAccountError();

  const base = new URL(origin);
  if (base.protocol !== 'https:' && base.protocol !== 'http:') {
    throw new TypeError('The demo page origin must use HTTP or HTTPS.');
  }

  const accountEnding = digits.slice(-4);
  const scan = new URL('/demo/qr/', base.origin);
  scan.hash = accountEnding;
  const url = scan.href;
  const pngDataUrl = await QRCode.toDataURL(url, { scale: 8 });
  return { url, accountEnding, pngDataUrl };
}
