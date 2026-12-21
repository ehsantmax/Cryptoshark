import { useId } from "react";

const GAIN_COLOR = "#34D3A0";
const LOSS_COLOR = "#FF6B6B";

export default function SparklineChart({
  dataPoints,
  isPositive,
  width = 120,
  height = 40,
  className = "",
}) {
  const gradientIdentifier = useId().replace(/:/g, "");

  const minimumValue = Math.min(...dataPoints);
  const maximumValue = Math.max(...dataPoints);
  const valueRange = maximumValue - minimumValue || 1;
  const horizontalStep = width / (dataPoints.length - 1);
  const verticalPadding = 3;

  const coordinatePairs = dataPoints.map((value, index) => {
    const horizontalPosition = index * horizontalStep;
    const normalizedValue = (value - minimumValue) / valueRange;
    const verticalPosition =
      verticalPadding + (1 - normalizedValue) * (height - verticalPadding * 2);
    return [horizontalPosition, verticalPosition];
  });

  const linePath = coordinatePairs
    .map(
      ([horizontalPosition, verticalPosition], index) =>
        `${index === 0 ? "M" : "L"}${horizontalPosition.toFixed(2)},${verticalPosition.toFixed(2)}`
    )
    .join(" ");

  const areaPath = `${linePath} L${width},${height} L0,${height} Z`;
  const strokeColor = isPositive ? GAIN_COLOR : LOSS_COLOR;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={className}
      role="img"
      aria-label={isPositive ? "Price trending up" : "Price trending down"}
    >
      <defs>
        <linearGradient id={gradientIdentifier} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.28" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradientIdentifier})`} />
      <path
        d={linePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
