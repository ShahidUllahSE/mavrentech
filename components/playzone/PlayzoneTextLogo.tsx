const GRADIENT_SECOND =
  "linear-gradient(90deg, #E024C3 0%, #00D1FF 100%)" as const;

export function PlayzoneTextLogo({
  size = "md",
}: {
  /** header = policy page top bar (reference 8120/terms) */
  size?: "sm" | "md" | "header";
}) {
  const title =
    size === "header"
      ? "text-xl sm:text-2xl font-black tracking-wider leading-none"
      : size === "sm"
        ? "text-lg sm:text-xl font-black tracking-wider leading-none"
        : "text-xl sm:text-2xl font-black tracking-wider leading-none";

  const tagline =
    size === "header"
      ? "text-[10px] sm:text-[11px] text-gray-300 font-medium tracking-wide mt-1"
      : "text-[9px] sm:text-[10px] text-gray-300 font-medium tracking-wide mt-1";

  return (
    <div className="flex flex-col items-center text-center">
      <div className={title}>
        PLAY
        <span
          className="italic ml-0.5"
          style={{
            background: GRADIENT_SECOND,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          ZONE
        </span>
      </div>
      <span className={tagline}>Play instantly. No downloads. Just fun.</span>
    </div>
  );
}

/** FAQ header brand (reference /faq top bar — left-aligned, tagline desktop only) */
export function PlayzoneFaqHeaderLogo() {
  return (
    <>
      <div className="text-lg sm:text-xl font-black tracking-wider leading-none">
        PLAY
        <span
          className="italic ml-0.5"
          style={{
            background: GRADIENT_SECOND,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          ZONE
        </span>
      </div>
      <span className="text-[9px] text-gray-400 font-medium tracking-wide mt-0.5 hidden sm:block">
        Play Instantly. No Downloads. Just Fun.
      </span>
    </>
  );
}

export function PlayzoneFooterMark() {
  return (
    <div className="text-sm font-bold text-gray-400">
      PLAY
      <span
        className="italic ml-0.5"
        style={{
          background: GRADIENT_SECOND,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        ZONE
      </span>
    </div>
  );
}