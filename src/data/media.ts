// Dummy portraits keyed by display name; swap for uploaded avatars later.
export const AVATAR_PHOTOS: Record<string, string> = {
  "Nia Okafor": "https://randomuser.me/api/portraits/women/12.jpg",
  "Sofia Reyes": "https://randomuser.me/api/portraits/women/75.jpg",
  "Priya Nair": "https://randomuser.me/api/portraits/women/88.jpg",
  "Ama Mensah": "https://randomuser.me/api/portraits/women/47.jpg",
  "Rohan Mehta": "https://randomuser.me/api/portraits/men/65.jpg",
  "Kenji Sato": "https://randomuser.me/api/portraits/men/90.jpg",
  "Leo Park": "https://randomuser.me/api/portraits/men/26.jpg",
  "Marcus Lee": "https://randomuser.me/api/portraits/men/32.jpg",
  "Zoe Chen": "https://randomuser.me/api/portraits/women/44.jpg",
};

// Coinbase's Tokenized Stocks API serves each stock token's logo by its symbol (the ticker plus "c").
export const STOCK_LOGO_HOST = "https://api.coinbase.com/v1/tokenized-stocks/images";
