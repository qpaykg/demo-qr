export class InvalidAccountError extends Error {
  constructor();
}

export interface DemoQrOptions {
  /** Origin serving `/demo/qr/`. Defaults to `https://qpay.kg`. */
  origin?: string;
}

export interface DemoQr {
  /** Scannable link to a non-payable QPay demo page. */
  url: string;
  /** Last four digits, including any leading zeros. */
  accountEnding: string;
  /** PNG image suitable for an HTML image source. */
  pngDataUrl: `data:image/png;base64,${string}`;
}

/** Rejects with InvalidAccountError unless the input contains exactly 16 ASCII digits, ignoring whitespace. */
export function generateDemoQr(account: string, options?: DemoQrOptions): Promise<DemoQr>;
