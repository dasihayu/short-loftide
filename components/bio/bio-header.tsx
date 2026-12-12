"use client";

import { BadgeCheck, MapPin } from "lucide-react";
import type { BioProfile, ThemeConfig } from "@/lib/types/bio";
import { SocialIcon } from "@/components/icons/social-icons";

interface BioHeaderProps {
  profile: BioProfile;
  theme: ThemeConfig;
}

export function BioHeader({ profile, theme }: BioHeaderProps) {
  const hasBanner = Boolean(profile.banner);
  const isBrutalist = theme.buttonStyle === "brutalist";

  return (
    <header className="relative">
      {hasBanner ? (
        <div
          className="relative h-36 w-full overflow-hidden sm:h-40"
          style={{
            borderRadius: "var(--bio-radius-card)",
            border: isBrutalist
              ? "2px solid var(--bio-card-border)"
              : "1px solid var(--bio-card-border)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.banner}
            alt={`Banner ${profile.name}`}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
        </div>
      ) : null}

      <div
        className={`flex flex-col items-center text-center ${
          hasBanner ? "-mt-12 px-4" : "pt-6 px-4"
        }`}
      >
        <div
          className="relative h-24 w-24 overflow-hidden rounded-full transition-transform duration-300 hover:scale-[1.03]"
          style={{
            boxShadow: isBrutalist
              ? "3px 3px 0px var(--bio-card-border)"
              : "0 8px 24px -6px rgba(0,0,0,0.22)",
            border: `4px solid var(--bio-avatar-ring)`,
            backgroundColor: "var(--bio-card-bg)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatar}
            alt={profile.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-3.5 flex items-center justify-center gap-1.5">
          <h1
            className="text-xl font-bold tracking-tight sm:text-[22px]"
            style={{ color: "var(--bio-text)" }}
          >
            {profile.name}
          </h1>
          {profile.verified ? (
            <BadgeCheck
              className="h-5 w-5 shrink-0"
              style={{ color: "var(--bio-accent)" }}
              aria-label="Terverifikasi"
            />
          ) : null}
        </div>

        <div className="mt-1 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span
            className="font-mono font-medium"
            style={{ color: "var(--bio-muted)" }}
          >
            {profile.handle}
          </span>
          {profile.roleTag ? (
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              style={{
                backgroundColor: "var(--bio-badge-bg)",
                color: "var(--bio-badge-text)",
              }}
            >
              {profile.roleTag}
            </span>
          ) : null}
        </div>

        {profile.location ? (
          <p
            className="mt-1.5 inline-flex items-center gap-1 text-xs"
            style={{ color: "var(--bio-muted)" }}
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{profile.location}</span>
          </p>
        ) : null}

        <p
          className="mt-3 max-w-[42ch] whitespace-pre-line text-sm leading-relaxed"
          style={{ color: "var(--bio-muted)" }}
        >
          {profile.bio}
        </p>

        {profile.stats && profile.stats.length > 0 ? (
          <div
            className="mt-4 grid w-full max-w-xs grid-cols-3 divide-x rounded-2xl px-2 py-2.5"
            style={{
              backgroundColor: "var(--bio-card-bg)",
              border: `var(--bio-border-width) solid var(--bio-card-border)`,
              boxShadow: "var(--bio-shadow)",
              borderColor: "var(--bio-card-border)",
            }}
          >
            {profile.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center px-2"
                style={{ borderColor: "var(--bio-card-border)" }}
              >
                <span
                  className="text-sm font-bold tracking-tight"
                  style={{ color: "var(--bio-card-text)" }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-[11px]"
                  style={{ color: "var(--bio-card-muted)" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        ) : null}

        {profile.socials.length > 0 ? (
          <nav
            aria-label="Media Sosial"
            className="mt-4 flex flex-wrap items-center justify-center gap-2"
          >
            {profile.socials.map((social) => (
              <a
                key={`${social.platform}-${social.url}`}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="bio-interactive inline-flex h-10 w-10 items-center justify-center rounded-full"
                style={{
                  backgroundColor: "var(--bio-card-bg)",
                  color: "var(--bio-card-text)",
                  border: `var(--bio-border-width) solid var(--bio-card-border)`,
                  boxShadow: isBrutalist
                    ? "2px 2px 0px var(--bio-card-border)"
                    : "0 2px 6px rgba(0,0,0,0.06)",
                }}
              >
                <SocialIcon platform={social.platform} className="h-[18px] w-[18px]" />
              </a>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
