import { View } from "react-native";
import { cn } from "@/lib/cn";
import { hashString, initials } from "@/lib/identity";
import { avatarFor } from "@/services/media";
import { StyledImage } from "./StyledImage";
import { Text } from "./Text";

const SIZES = {
  xs: { box: "size-5", text: "text-tiny" },
  sm: { box: "size-6", text: "text-tiny" },
  md: { box: "size-9", text: "text-control" },
  lg: { box: "size-10", text: "text-lead" },
  xl: { box: "size-16", text: "text-section" },
  "2xl": { box: "size-19", text: "text-title" },
};

type AvatarProps = {
  name: string;
  /** Their uploaded or X photo; seeded demo people fall back to a portrait by name. */
  src?: string;
  size?: keyof typeof SIZES;
  className?: string;
};

export function Avatar({ name, src, size = "lg", className }: AvatarProps) {
  const photo = src ?? avatarFor(name);
  const lime = hashString(name) % 4 === 0;
  return (
    <View accessibilityLabel={name} className={cn("items-center justify-center overflow-hidden rounded-full", lime ? "bg-lime" : "bg-glass-2", SIZES[size].box, className)}>
      <Text className={cn("font-semibold", SIZES[size].text, lime ? "text-on-lime" : "text-ink")}>{initials(name)}</Text>
      {photo ? <StyledImage source={photo} className="absolute inset-0" contentFit="cover" transition={150} /> : null}
    </View>
  );
}
