import type { AppNotification } from "@/types/notification";

export const NOTIFICATIONS: AppNotification[] = [
  { id: "n0", icon: "gift", title: "@rohanbuys sent you a gift", body: "$50 of AI Picks & Shovels is waiting. Tap to claim.", time: "now", when: "today", href: "/gifts", unread: true },
  { id: "n1", icon: "gift", title: "@leowatches claimed your gift", body: "$25 of Chip Kings is now in their portfolio.", time: "2m", when: "today", href: "/portfolio", unread: true },
  { id: "n2", icon: "repeat", title: "Recurring buy done", body: "$25 into Chip Kings · Gas-free", time: "1h", when: "today", href: "/basket/chip-kings", unread: true },
  { id: "n3", icon: "trend-up", title: "Chip Kings is up 4.2% today", body: "NVIDIA led the move, up 6.1%.", time: "3h", when: "today", href: "/basket/chip-kings", unread: true },
  { id: "n4", icon: "copy", title: "@sofiainvests copied Coffee & Code", body: "Your basket now has 313 holders.", time: "5h", when: "today", href: "/basket/coffee-and-code", unread: false },
  { id: "n6", icon: "swap", title: "Coffee & Code was rebalanced", body: "4 trades, back to target weights. Gas-free.", time: "2d", when: "earlier", href: "/portfolio", unread: false },
  { id: "n7", icon: "arrow-down-left", title: "$100 added", body: "Apple Pay · Ready to buy any basket.", time: "Nov 4", when: "earlier", href: "/portfolio", unread: false },
];
