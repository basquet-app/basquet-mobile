import { useGoBack } from "@/hooks/useGoBack";
import { useConfirmBlock } from "@/components/social/useConfirmBlock";
import { useToast } from "@/components/toasts/toast-context";
import { GlassMenu } from "@/components/ui/GlassMenu";
import { Linking, Share } from "react-native";
import { atHandle } from "@/lib/identity";
import { profileUrl, xIntentUrl } from "@/lib/share";
import { useBlocked, useReportPerson, useSetBlocked } from "@/services/moderation";
import type { Person } from "@/types/person";

// ⋯ on a profile: share it (link or X); on someone else's also report, block (then leave), or unblock.
export function ProfileMenu({ person, mine }: { person: Person; mine?: boolean }) {
  const goBack = useGoBack();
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
      label={mine ? "Share profile" : "Profile options"}
      className="size-11"
      items={[
        { label: "Share profile", icon: "share", onPress: () => Share.share({ message: `${person.name} on Basquet`, url: profileUrl(person.handle) }) },
        { label: "Share to X", icon: "x-logo", onPress: () => Linking.openURL(xIntentUrl(mine ? "My baskets on Basquet" : `${person.name}'s baskets on Basquet`, profileUrl(person.handle))) },
        ...(mine
          ? []
          : [
              { label: "Report profile", icon: "alert" as const, onPress: report },
              blocked
                ? { label: `Unblock ${atHandle(person.handle)}`, icon: "lock" as const, onPress: unblock }
                : { label: `Block ${atHandle(person.handle)}`, icon: "lock" as const, danger: true, onPress: () => confirmBlock(person, goBack) },
            ]),
      ]}
    />
  );
}
