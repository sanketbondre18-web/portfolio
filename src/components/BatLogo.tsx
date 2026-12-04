type Props = {
  className?: string;
};

/**
 * Angular bat emblem modeled after the sharp-winged crimson reference silhouette.
 */
export default function BatLogo({ className = 'h-5 w-auto' }: Props) {
  return (
    <svg
      viewBox="0 0 360 110"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M180 45 L173 31 L168 50 L146 58 L95 10 L10 44 L4 52 L22 46 L58 61 L69 75 L108 75 L164 103 L196 103 L252 75 L291 75 L302 61 L338 46 L356 52 L350 44 L265 10 L214 58 L192 50 L187 31 Z" />
    </svg>
  );
}
