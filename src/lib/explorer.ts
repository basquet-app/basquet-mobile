// Base's block explorer, the one place its address lives.
export const txUrl = (hash: string) => `https://basescan.org/tx/${hash}`;
export const addressUrl = (address: string) => `https://basescan.org/address/${address}`;
