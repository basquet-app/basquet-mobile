import type { IconName } from "@/constants/icons";

export type AppNotification = {
  id: string;
  icon: IconName;
  title: string;
  body: string;
  time: string;
  when: "today" | "earlier";
  href: string;
  unread: boolean;
};
