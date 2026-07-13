"use client";

import { ExternalLink, Package, Snowflake, User } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Spot from "@/components/ui/Spot";
import Magnetic from "@/components/ui/Magnetic";
import { ButtonLink } from "@/components/ui/Button";
import { OSS, LINKS } from "@/lib/data/profile";

/**
 * [04] ~/open-source — Frozzer, published on the official WordPress.org
 * plugin directory. The one card on this site with a living border:
 * shipped public code earns the spotlight.
 */
export default function OpenSource() {
  return (
    <section id="oss" className="relative overflow-hidden py-20 md:py-28 lg:py-40">
      {/* ambient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-24 h-[460px] w-[460px] rounded-full bg-cyan/[0.05] blur-[150px]"
      />

      <div className="cx relative">
        <SectionHeading
          num="04"
          path="open-source"
          title="Shipped to WordPress.org"
          desc="Public code, reviewed by the WordPress.org plugin team and running on real sites."
        />

        <Reveal>
          <Spot className="oss-ring group rounded-2xl bg-panel">
            <div className="relative grid gap-7 p-5 sm:gap-8 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
              {/* left — the plugin */}
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-elev text-cyan transition-transform duration-500 group-hover:rotate-[25deg]">
                    <Snowflake size={20} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                    {OSS.name}
                  </h3>
                  <span className="rounded-md border border-neon/40 bg-neon/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-neon">
                    v{OSS.version} · live
                  </span>
                </div>

                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">
                  {OSS.tag}
                </p>

                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mute">
                  {OSS.desc}
                </p>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-mute">
                  {OSS.audience}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Plugin features">
                  {OSS.features.map((f) => (
                    <li
                      key={f}
                      className="rounded-md border border-line bg-bg/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-mute transition-colors hover:border-cyan/40 hover:text-cyan"
                    >
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Magnetic>
                    <ButtonLink
                      href={OSS.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Package size={14} aria-hidden="true" />
                      View on WordPress.org
                    </ButtonLink>
                  </Magnetic>
                  <Magnetic>
                    <ButtonLink
                      variant="ghost"
                      href={LINKS.wordpress.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <User size={14} aria-hidden="true" />
                      Author profile
                    </ButtonLink>
                  </Magnetic>
                </div>
              </div>

              {/* right — a frozen update feed */}
              <div
                aria-hidden="true"
                className="hidden select-none rounded-xl border border-line bg-bg/60 p-5 font-mono text-[11.5px] leading-7 lg:block"
              >
                <p className="mb-3 text-dim"># wp-admin/update-core.php</p>
                <p className="text-mute">
                  core&nbsp;&nbsp;&nbsp;&nbsp;6.9 → 7.0{" "}
                  <span className="text-cyan">❄ frozen</span>
                </p>
                <p className="text-mute">
                  plugins&nbsp;&nbsp;14 pending{" "}
                  <span className="text-cyan">❄ frozen</span>
                </p>
                <p className="text-mute">
                  themes&nbsp;&nbsp;&nbsp;2 pending{" "}
                  <span className="text-cyan">❄ frozen</span>
                </p>
                <p className="mt-4 text-dim">$ wp frozzer status</p>
                <p className="text-neon">
                  ● updates on your schedule — not WordPress&apos;s
                </p>
                <p className="mt-4 text-dim">$ wp frozzer unfreeze --all</p>
                <p className="text-mute">
                  3 items thawed <span className="text-neon">✓</span>
                </p>
                <span className="caret" />
              </div>
            </div>
          </Spot>
        </Reveal>
      </div>
    </section>
  );
}
