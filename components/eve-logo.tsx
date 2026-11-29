// The eve wordmark, as eve.dev draws it. It takes the text color, so it reads on any background.
export function EveLogo({ className }: { className?: string }) {
  return (
    <svg role="img" aria-label="eve" viewBox="0 0 169 53" className={className}>
      <path
        d="M169 8.47h-51.39L81.73 53H70.36L113 0H169zM169 44.51v8.47h-45.87V44.5zM45.87 52.98H0V44.5h45.87zM38.66 30.55H0v-8.47h38.66zM169 30.55h-38.66v-8.47H169zM75.52 8.47H0V0h75.52z"
        fill="currentColor"
      />
    </svg>
  );
}
