import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { shortAddress } from "@/lib/identity";

const PER_ROW = 5;

// Who the money goes to, for the last check before sending: the short form people recognise, then every character of the
// address in groups of four, in columns, so it can be read against the destination line by line. The first and last groups
// are the ones people compare, so they are brighter.
export function AddressCard({ address }: { address: string }) {
  const groups = address.slice(2).match(/.{1,4}/g) ?? [];
  const rows = Array.from({ length: Math.ceil(groups.length / PER_ROW) }, (_, r) => groups.slice(r * PER_ROW, (r + 1) * PER_ROW));
  return (
    <View className="overflow-hidden rounded-md border border-glass-line bg-glass">
      <View className="flex-row items-center gap-3 px-4 py-3">
        <View className="size-10 items-center justify-center rounded-full border border-glass-line bg-glass-2">
          <Icon name="wallet" />
        </View>
        <View className="min-w-0 flex-1">
          <Text className="text-small text-ink-2">To</Text>
          <Text className="text-lead font-semibold">{shortAddress(address)}</Text>
        </View>
        <Tag tone="up" icon="check">Base</Tag>
      </View>
      <View accessible accessibilityLabel={`Full address ${address}`} className="gap-1.5 border-t border-line bg-glass-2 px-4 py-3">
        {rows.map((row, r) => (
          <View key={r} className="flex-row items-center">
            <Text className="w-7 text-control font-medium text-ink-3">{r === 0 ? "0x" : ""}</Text>
            {row.map((group, i) => {
              const edge = (r === 0 && i === 0) || (r === rows.length - 1 && i === row.length - 1);
              return (
                <Text key={i} selectable className={cn("flex-1 text-center text-control", edge ? "font-semibold text-ink" : "font-medium text-ink-2")}>
                  {group}
                </Text>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}
