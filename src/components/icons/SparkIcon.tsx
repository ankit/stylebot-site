export const SPARK_PATH =
  'M12 1.5c.9 6 3.6 8.9 10.5 10.5-6.9 1.6-9.6 4.5-10.5 10.5C11.1 16.5 8.4 13.6 1.5 12 8.4 10.4 11.1 7.5 12 1.5Z';

export default function SparkIcon({
  size = 18,
  color = 'currentColor',
}: {
  size?: number;
  color?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={SPARK_PATH} fill={color} />
    </svg>
  );
}
