export interface TagCompoProps {
  label: string;
  className?: string;
}

export default function TagCompo({ label, className = "" }: TagCompoProps) {
  return (
    <span
      className={`
        inline-flex items-center justify-center
        p-2.5
        bg-tag-bg text-text-primary
        text-label whitespace-nowrap
        rounded-tag border-2 border-tag-border
        ${className}
      `.trim()}
    >
      {label}
    </span>
  );
}
