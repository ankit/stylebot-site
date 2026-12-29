/**
 * The icon of the editor's button for picking an element.
 */
export default function InspectorIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 747 640"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M257.773 572.188h-117.81c-47.353 0-70.839-23.486-70.839-70.839v-424.461c0-47.353 23.486-70.839 70.839-70.839h424.461c70.839 0 70.839 69.108 70.839 70.839v117.81h-47.353v-141.489h-471.626v471.626h141.489zM682.234 336.375l-141.489 94.324 141.489 141.489-47.353 47.353-141.489-141.489-94.324 141.489-94.324-377.108z" />
    </svg>
  );
}
