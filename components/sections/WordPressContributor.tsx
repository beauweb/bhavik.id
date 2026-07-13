"use client";

import { ExternalLink, Code, Package, User, Calendar } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Spot from "@/components/ui/Spot";
import Magnetic from "@/components/ui/Magnetic";
import { ButtonLink } from "@/components/ui/Button";
import TiltCard from "@/components/ui/TiltCard";
import { WORDPRESS_CONTRIBUTOR, LINKS } from "@/lib/data/profile";

/**
 * [05] ~/wordpress.org — WordPress Core Contributor & Plugin Developer.
 * Showcases official WordPress.org contributions, badges, featured plugin,
 * and open source journey timeline.
 */
export default function WordPressContributor() {
  return (
    <section id="wordpress" className="relative overflow-hidden py-20 md:py-28 lg:py-40">
      {/* ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-24 h-[560px] w-[560px] rounded-full bg-violet/[0.06] blur-[160px]"
      />

      <div className="cx relative">
        <SectionHeading
          num="05"
          path="open-source"
          title="Building WordPress Beyond Client Projects"
          desc={WORDPRESS_CONTRIBUTOR.description}
        />

        {/* Contributor Profile Card */}
        <Reveal>
          <div className="mb-8">
            <TiltCard>
              <Spot className="hud group rounded-2xl bg-panel p-6 md:p-10">
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
                  {/* Avatar placeholder - using initials */}
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-line bg-elev text-2xl font-semibold text-cyan transition-transform duration-500 group-hover:scale-105">
                    B
                  </div>

                  {/* Profile info */}
                  <div className="flex-1">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                      {WORDPRESS_CONTRIBUTOR.displayName}
                    </h3>
                    <p className="mt-1 font-mono text-[12px] uppercase tracking-[0.16em] text-mute">
                      @{WORDPRESS_CONTRIBUTOR.username}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-mute">
                      {WORDPRESS_CONTRIBUTOR.role}
                    </p>
                    <p className="text-[15px] leading-relaxed text-cyan">
                      {WORDPRESS_CONTRIBUTOR.subtitle}
                    </p>

                    <div className="mt-6">
                      <Magnetic>
                        <ButtonLink
                          href={WORDPRESS_CONTRIBUTOR.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <User size={14} aria-hidden="true" />
                          View WordPress.org Profile
                        </ButtonLink>
                      </Magnetic>
                    </div>
                  </div>
                </div>
              </Spot>
            </TiltCard>
          </div>
        </Reveal>

        {/* Badges Grid */}
        <div className="mb-12 grid gap-6 sm:grid-cols-2">
          {WORDPRESS_CONTRIBUTOR.badges.map((badge, i) => (
            <Reveal key={badge.id} delay={i * 0.08}>
              <TiltCard>
                <Spot className="hud group h-full rounded-xl p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-elev text-violet transition-transform duration-500 group-hover:rotate-[15deg]">
                      {badge.icon === "code" ? (
                        <Code size={20} aria-hidden="true" />
                      ) : (
                        <Package size={20} aria-hidden="true" />
                      )}
                    </span>
                    <div>
                      <h4 className="font-display text-lg font-semibold text-ink">
                        {badge.title}
                      </h4>
                      <p className="mt-2 text-[14px] leading-relaxed text-mute">
                        {badge.description}
                      </p>
                    </div>
                  </div>
                </Spot>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Featured Plugin */}
        <Reveal delay={0.16}>
          <div className="mb-12">
            <p className="label mb-6 text-cyan">
              <span className="text-mute">—</span> featured plugin
            </p>
            <TiltCard>
              <Spot className="hud group rounded-2xl bg-panel">
                <div className="grid gap-7 p-5 sm:gap-8 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
                  {/* Plugin details */}
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-elev text-cyan transition-transform duration-500 group-hover:rotate-[25deg]">
                        <Package size={20} aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                        {WORDPRESS_CONTRIBUTOR.featuredPlugin.name}
                      </h3>
                      <span className="rounded-md border border-cyan/40 bg-cyan/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">
                        v{WORDPRESS_CONTRIBUTOR.featuredPlugin.version}
                      </span>
                    </div>

                    <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mute">
                      {WORDPRESS_CONTRIBUTOR.featuredPlugin.description}
                    </p>

                    <div className="mt-8">
                      <Magnetic>
                        <ButtonLink
                          href={WORDPRESS_CONTRIBUTOR.featuredPlugin.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={14} aria-hidden="true" />
                          View Plugin
                        </ButtonLink>
                      </Magnetic>
                    </div>
                  </div>

                  {/* Code preview */}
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
            </TiltCard>
          </div>
        </Reveal>

        {/* Open Source Journey Timeline */}
        <Reveal delay={0.24}>
          <div>
            <p className="label mb-6 text-cyan">
              <span className="text-mute">—</span> open source journey
            </p>
            <div className="relative">
              {/* Timeline line */}
              <div
                aria-hidden="true"
                className="absolute left-[15px] top-8 h-[calc(100%-4rem)] w-px bg-gradient-to-b from-cyan/60 via-violet/40 to-transparent md:left-[19px]"
              />

              {/* Timeline items */}
              <div className="space-y-8">
                {WORDPRESS_CONTRIBUTOR.timeline.map((item, i) => (
                  <Reveal key={item.id} delay={i * 0.06}>
                    <div className="relative flex gap-4 sm:gap-6">
                      {/* Dot */}
                      <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center md:h-10 md:w-10">
                        <span className="absolute h-3 w-3 rounded-full bg-cyan shadow-glow-cyan" />
                        <span className="absolute h-3 w-3 animate-pulse-dot rounded-full bg-cyan" />
                      </div>

                      {/* Content */}
                      <TiltCard className="flex-1">
                        <Spot className="hud group rounded-xl p-5 transition-transform duration-300 hover:-translate-y-0.5 md:p-6">
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
                                {item.year}
                              </p>
                              <h4 className="mt-2 font-display text-lg font-semibold text-ink">
                                {item.label}
                              </h4>
                              <p className="mt-2 text-[14px] leading-relaxed text-mute">
                                {item.description}
                              </p>
                            </div>
                            <Calendar
                              size={16}
                              className="shrink-0 text-dim transition-colors group-hover:text-cyan"
                              aria-hidden="true"
                            />
                          </div>
                        </Spot>
                      </TiltCard>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
