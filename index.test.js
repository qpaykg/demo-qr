import { deepEqual, equal, match, rejects } from 'node:assert/strict';
import { test } from 'node:test';
import { generateDemoQr, InvalidAccountError } from './index.js';

const account = '0123 4567 8901 0042';

test('creates a PNG for the hosted scan page with only the last four digits', async () => {
  const { url, accountEnding, pngDataUrl } = await generateDemoQr(account);
  deepEqual({ url, accountEnding }, {
    url: 'https://qpay.kg/demo/qr/#0042',
    accountEnding: '0042',
  });
  const prefix = 'data:image/png;base64,';
  equal(pngDataUrl.startsWith(prefix), true);
  const png = Buffer.from(pngDataUrl.slice(prefix.length), 'base64');
  equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
});

test('accepts a local serving origin without copying its path or query', async () => {
  const { url } = await generateDemoQr(account, { origin: 'http://localhost:4188/old?extra=1' });
  equal(url, 'http://localhost:4188/demo/qr/#0042');
  await rejects(generateDemoQr(account, { origin: 'file:///tmp' }), TypeError);
});

test('rejects missing, short, long, and non-digit accounts without repeating the input', async () => {
  for (const input of ['', '        ', '123', '00000000000000000', '0000 0000 0000 00x0', 1234567890123456]) {
    await rejects(generateDemoQr(input), error => {
      equal(error instanceof InvalidAccountError, true);
      match(error.message, /^Use a string of exactly 16 ASCII digits/);
      if (typeof input === 'string' && input.trim()) equal(error.message.includes(input), false);
      return true;
    });
  }
});
