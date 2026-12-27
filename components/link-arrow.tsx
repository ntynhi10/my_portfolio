const angles = { right: 0, left: 180, external: -45 };

export function LinkArrow({ direction = "right" }: { direction?: keyof typeof angles }) {
  return (
    <svg aria-hidden="true" className="link-arrow" viewBox="0 0 16 16" width="1em" height="1em"
      fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path transform={`rotate(${angles[direction]} 8 8)`} d="M2 8h12m-5-5 5 5-5 5" />
    </svg>
  );
}
