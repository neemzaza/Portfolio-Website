export interface BtnSecondaryProps {
  label: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

export default function BtnSecondary({
  label,
  href,
  onClick,
  type = "button",
  className = "",
}: BtnSecondaryProps) {
  const outerClass = `
    group relative inline-flex
    pt-2
    cursor-pointer select-none
    ${className}
  `.trim();

  const content = (
    <>
      {/* Button Shadow */}
      <span
        aria-hidden="true"
        className="
          absolute inset-x-0 top-2 bottom-0
          w-full
          bg-btn-secondary-shadow
          rounded-tag
          shadow-[inset_0px_-3px_2.5px_0px_#00000040]
          group-hover:shadow-[inset_0px_-6px_2.5px_0px_#00000040]
          group-active:shadow-[inset_0px_-2px_2px_0px_#00000040]
          duration-100 ease-in transition-all
          pointer-events-none
        "
      />

      {/* Button Interface (Upper layer) */}
      <span
        className="
          relative flex items-center justify-center
          w-full p-3.5
          bg-btn-secondary text-text-primary
          text-button whitespace-nowrap
          rounded-tag
          shadow-[inset_0px_5px_4px_0px_#ffffff40,inset_0px_-3px_2.5px_0px_#00000040,inset_0px_0px_0px_6px_var(--color-btn-secondary-bg)]
          -translate-y-2
          duration-100 ease-in transition-all
          group-hover:-translate-y-1
          group-hover:shadow-[inset_0px_2px_4px_0px_#ffffff40,inset_0px_-6px_2.5px_0px_#00000040,inset_0px_0px_0px_6px_var(--color-btn-secondary-bg)]
          group-active:translate-y-0 group-active:bg-btn-secondary-bg
          group-active:shadow-[inset_0px_3px_2px_0px_#00000040,inset_0px_-2px_2px_0px_#00000040,inset_0px_0px_0px_6px_var(--color-btn-secondary-shadow)]
        "
      >
        {label}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={outerClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={outerClass}>
      {content}
    </button>
  );
}
