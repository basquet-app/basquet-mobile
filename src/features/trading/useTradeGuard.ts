import { useRouter } from "expo-router";
import { useEligible } from "@/services/eligibility";
import { useTradingOff } from "@/services/trading-on";

// Every trade outside the buy screen (rebalance, a recurring plan, claiming a gift) goes through this: someone who can't
// trade is sent to confirm where they live, and someone who hasn't approved trading yet is sent to turn it on.
// Returns true when the action may go ahead.
export function useTradeGuard() {
  const router = useRouter();
  const eligible = useEligible();
  const tradingOff = useTradingOff();
  return () => {
    if (!eligible) router.push("/eligibility");
    else if (tradingOff) router.push("/trading");
    return eligible && !tradingOff;
  };
}
