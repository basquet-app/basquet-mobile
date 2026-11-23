import { useRouter } from "expo-router";
import { useEligible } from "@/services/eligibility";
import { useTradingOff } from "@/services/trading-on";

// Every trade outside the buy screen (rebalance, a recurring plan, claiming a gift) goes through this: someone who can't
// trade is sent to confirm where they live, and, where Basquet's key is needed, someone who hasn't approved it is sent to
// turn it on. Only recurring plans need the key: one-off trades are signed on the phone, and a gift is bought from the
// sender's wallet. Returns true when the action may go ahead.
export function useTradeGuard({ needsKey = true } = {}) {
  const router = useRouter();
  const eligible = useEligible();
  const tradingOff = useTradingOff() && needsKey;
  return () => {
    if (!eligible) router.push("/eligibility");
    else if (tradingOff) router.push("/trading");
    return eligible && !tradingOff;
  };
}
