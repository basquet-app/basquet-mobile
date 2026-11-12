import { useRouter } from "expo-router";
import { useConfirmBlock } from "@/components/social/useConfirmBlock";
import { useToast } from "@/components/toasts/toast-context";
import { GlassMenu } from "@/components/ui/GlassMenu";
import { atHandle } from "@/lib/identity";
import { useBlocked, useReportPerson, useSetBlocked } from "@/services/moderation";
import type { Person } from "@/types/person";

// ⋯ on someone's profile: report it, block them (then leave the profile), or unblock if you already did.
export function ProfileMenu({ person }: { person: Person }) {
  const router = useRouter();
  const toast = useToast();
  const blocked = useBlocked().includes(person.handle);
  const setBlocked = useSetBlocked();
  const confirmBlock = useConfirmBlock();
  const reportPerson = useReportPerson();
  const report = () =>
    reportPerson(person.handle)
      .then(() => toast({ kind: "ok", title: "Thanks for reporting", description: "We’ll review this profile." }))
      .catch((e: Error) => toast({ kind: "err", title: "Couldn’t report this profile", description: e.message }));
  const unblock = () =>
    setBlocked(person.handle, false)
      .then(() => toast({ kind: "ok", title: `Unblocked ${atHandle(person.handle)}` }))
      .catch((e: Error) => toast({ kind: "err", title: "Couldn’t unblock", description: e.message }));
  return (
    <GlassMenu
      label="Profile options"
      className="size-11"
      items={[
        { label: "Report profile", icon: "alert", onPress: report },
        blocked
          ? { label: `Unblock ${atHandle(person.handle)}`, icon: "lock", onPress: unblock }
          : { label: `Block ${atHandle(person.handle)}`, icon: "lock", danger: true, onPress: () => confirmBlock(person, () => router.back()) },
      ]}
    />
  );
}
