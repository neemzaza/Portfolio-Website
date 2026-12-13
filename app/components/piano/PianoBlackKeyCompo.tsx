export interface PianoBlackKeyCompoProps {
  className?: string;
}

// TODO(Later): Do more with black key (currently decorative per PM decision)
export default function PianoBlackKeyCompo({
  className = "",
}: PianoBlackKeyCompoProps) {
  return (
    <div
      aria-hidden="true"
      className={`
        relative flex flex-col items-start
        w-[368px] h-[104px] overflow-hidden
        bg-piano-black
        rounded-tl-piano
        ${className}
      `.trim()}
    >
      {/* Black Key Top Surface */}
      <div
        className="
          relative w-full h-16 shrink-0
          bg-piano-black
          rounded-tl-piano
          shadow-[-12px_4px_11.7px_0px_#00000040,inset_-7px_14px_10.1px_0px_#ffffff17]
        "
      />

      {/* Black Key Wood Side */}
      <div
        className="
          relative flex-1
          w-full min-h-0
          bg-piano-black-wood
          rounded-tl-piano
        "
      />
    </div>
  );
}
