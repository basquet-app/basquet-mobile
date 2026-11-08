import Svg, { Path, Text as SvgText } from "react-native-svg";
import { PODIUM_TIERS, type PodiumRank } from "./podium-tiers";

const LEAF = "M0 -2.7C1.2 -1.35 1.2 1.35 0 2.7C-1.2 1.35 -1.2 -1.35 0 -2.7Z";
// Points up the left stem as [x, y, lean in degrees]; each gets a leaf either side, fanned like a feather.
const STEM: [number, number, number][] = [
  [11, 25.6, -52],
  [6.9, 21.2, -26],
  [5.8, 16, -2],
  [6.3, 11, 20],
];
const FAN = 40;
const OFFSET = 1.6;

const LEFT = STEM.flatMap(([x, y, lean]) => {
  const rad = (lean * Math.PI) / 180;
  const nx = -Math.cos(rad);
  const ny = -Math.sin(rad);
  return [
    { x: x + nx * OFFSET, y: y + ny * OFFSET, a: lean - FAN },
    { x: x - nx * OFFSET * 0.55, y: y - ny * OFFSET * 0.55, a: lean + FAN },
  ];
});

// Two laurel branches in the tier's metal with the rank between them; the web Medal, drawn natively.
export function Medal({ rank, size = 28 }: { rank: PodiumRank; size?: number }) {
  const t = PODIUM_TIERS[rank];
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" accessibilityLabel={t.label}>
      <Path d="M14.2 28.2C7.8 26.6 4.6 20 7.2 7.2M17.8 28.2C24.2 26.6 27.4 20 24.8 7.2" fill="none" stroke={t.dark} strokeWidth={0.7} strokeLinecap="round" />
      {LEFT.map((l) => (
        <Path key={`l${l.x}${l.y}`} d={LEAF} transform={`translate(${l.x.toFixed(2)} ${l.y.toFixed(2)}) rotate(${l.a})`} fill={t.mid} />
      ))}
      {LEFT.map((l) => (
        <Path key={`r${l.x}${l.y}`} d={LEAF} transform={`translate(${(32 - l.x).toFixed(2)} ${l.y.toFixed(2)}) rotate(${-l.a})`} fill={t.mid} />
      ))}
      <SvgText x={16} y={19.4} textAnchor="middle" fontSize={9} fontWeight="800" fontFamily="Inter" fill={t.light}>
        {rank}
      </SvgText>
    </Svg>
  );
}
