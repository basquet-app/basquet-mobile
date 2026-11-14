// A gift link opened while signed out: remembered so sign-up (welcome) can bring you back to claim it.
let pending: string | null = null;

export const rememberGift = (code: string) => {
  pending = code;
};

export function takePendingGift() {
  const code = pending;
  pending = null;
  return code;
}
