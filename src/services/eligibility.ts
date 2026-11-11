import { useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { errorStatus } from "@/api/optional";
import type { MeDto } from "@/api/types";
import { meQuery, useMe } from "./session";

// Hackathon rule: no trading for US persons. An older backend doesn't send eligible, so missing means allowed.
export function useEligible() {
  return useMe()?.eligible !== false;
}

// Only someone outside the US who says they aren't a US person can trade.
export const canTrade = (country: string | undefined, notUsPerson: boolean) => !!country && country !== "US" && notUsPerson;

// Saves where you live; resolves to whether you can trade. A backend without the endpoint yet lets you through.
export function useConfirmEligibility() {
  const client = useQueryClient();
  return async (country: string) => {
    try {
      const { user } = await api<{ user: MeDto }>("/me/eligibility", { method: "POST", body: { country, notUsPerson: true } });
      client.setQueryData(meQuery.queryKey, user);
      return user.eligible !== false;
    } catch (error) {
      if (errorStatus(error) === 404) return true;
      throw error;
    }
  };
}
