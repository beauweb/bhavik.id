import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  num: string;
  path: string;
  title: string;
  desc?: string;
  className?: string;
};

/**
 * Every section opens with the same system voice:
 *   [02] ~/capabilities
 *   What this machine runs
 */
export default function SectionHeading({
  num,
  path,
  title,
  desc,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-2xl md:mb-16", className)}>
      <Reveal>
        <p className="label flex items-center gap-3 text-cyan">
          <span className="text-mute">[{num}]</span>
          <span aria-hidden="true" className="h-px w-8 bg-line" />
          ~/{path}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </Reveal>
      {desc ? (
        <Reveal delay={0.16}>
          <p className="mt-5 text-base leading-relaxed text-mute md:text-lg">
            {desc}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
