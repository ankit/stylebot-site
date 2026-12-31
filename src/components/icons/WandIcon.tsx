import { SPARK_PATH } from './SparkIcon';

export default function WandIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <path
        d="M4.5 21.5 14.8 11.2"
        stroke="currentColor"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        d="m13.4 12.6 1.8-1.8"
        stroke="#1c9fc4"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        d={SPARK_PATH}
        transform="translate(14.5 0) scale(.46)"
        fill="#ec4d86"
      />
      <path
        d={SPARK_PATH}
        transform="translate(5.5 2) scale(.27)"
        fill="#e0a218"
      />
      <path
        d={SPARK_PATH}
        transform="translate(18.5 14) scale(.27)"
        fill="#1c9fc4"
      />
    </svg>
  );
}
