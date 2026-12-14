"use client";

type AnimatedTextProps = {
  text: string;
  baseDelay?: number;
};

export function AnimatedText({ text, baseDelay = 0 }: AnimatedTextProps) {
  return (
    <>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="inline-block animate-[fade-up_0.6s_ease-out_both]"
          style={{ animationDelay: `${baseDelay + i * 60}ms` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </>
  );
}
