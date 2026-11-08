export function gainFromReturn(currentValue: number, returnPct: number) {
  return currentValue * (returnPct / (100 + returnPct));
}
