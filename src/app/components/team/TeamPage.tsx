import type { CSSProperties } from "react";
import Link from "next/link";
import { TEAM_MEMBERS, type TeamMember } from "@/data/team-data";
import TeamAvatar from "./TeamAvatar";
import styles from "./TeamPage.module.css";

const ARCH_TINT_CLASSES = [
  styles.archOrange,
  styles.archPurple,
  styles.archSand,
] as const;

function HeroCounterSvg() {
  return (
    <svg
      viewBox="0 0 1200 118"
      preserveAspectRatio="none"
      className={styles.counterSvg}
      aria-hidden="true"
      focusable="false"
    >
      {/* Purple parlour counter body */}
      <path
        d="M 0 12 L 1200 12 L 1200 94 C 1200 107.255 1189.255 118 1176 118 L 24 118 C 10.745 118 0 107.255 0 94 Z"
        fill="#6D5686"
      />

      {/* Soft sand countertop rim so the cream edge stays legible against cream background */}
      <rect x="0" y="0" width="1200" height="10" rx="5" fill="#F6E9D5" />

      {/* Cream top edge with melted-scoop drips echoing the navbar wave */}
      <path
        d="M 0 7 L 1200 7 L 1200 22 C 1152 22 1126 36 1082 34 C 1044 32 1020 19 978 21 C 950 22 938 35 928 52 C 920 65 916 74 902 74 C 888 74 885 62 882 48 C 878 31 862 21 826 22 C 770 24 734 38 680 35 C 626 32 590 19 536 22 C 492 24 462 37 418 35 C 378 33 356 20 318 22 C 292 23 279 34 274 49 C 269 62 264 68 253 68 C 242 68 238 59 235 46 C 231 30 218 21 182 22 C 132 23 96 36 52 33 C 24 31 10 24 0 22 Z"
        fill="#FFFCEE"
      />
    </svg>
  );
}

function TeamMemberCard({
  member,
  index,
}: {
  member: TeamMember;
  index: number;
}) {
  const archTintClass = ARCH_TINT_CLASSES[index % ARCH_TINT_CLASSES.length];

  return (
    <article className={styles.card}>
      <div className={styles.archStage}>
        <div
          className={`${styles.archBackdrop} ${archTintClass}`}
          aria-hidden="true"
        />
        <div className={styles.archAvatarClip}>
          <div className={styles.archAvatarMotion}>
            <TeamAvatar
              member={member}
              uid="card"
              className={styles.archAvatar}
            />
          </div>
        </div>
      </div>

      <div className={styles.cardText}>
        {member.name ? (
          <>
            <h2 className={styles.cardHeading}>{member.name}</h2>
            <p className={styles.cardRoleLabel}>{member.role}</p>
          </>
        ) : (
          <h2 className={styles.cardHeading}>{member.role}</h2>
        )}

        {member.bio && <p className={styles.cardBio}>{member.bio}</p>}
      </div>
    </article>
  );
}

export default function TeamPage() {
  const sortedMembers = [...TEAM_MEMBERS].sort((a, b) => a.order - b.order);
  const lineupStyle = {
    "--hero-count": sortedMembers.length,
  } as CSSProperties;

  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-label="Meet the leadership team">
        <div className={styles.container}>
          <header className={styles.header}>
            <p className={styles.eyebrow}>THE 51 RAINBOW TEAM</p>
            <h1 className={styles.title}>The people behind every scoop</h1>
            <p className={styles.intro}>
              Meet the team bringing 51 Rainbow&apos;s flavours, craft and parlour
              experiences to life.
            </p>
          </header>

          <div
            className={styles.heroLineupStage}
            style={lineupStyle}
            aria-hidden="true"
          >
            <div className={styles.heroAvatarsRow}>
              {sortedMembers.map((member, index) => (
                <div
                  key={member.id}
                  className={styles.heroAvatarItem}
                  style={
                    { "--rise-delay": `${index * 95}ms` } as CSSProperties
                  }
                >
                  <TeamAvatar
                    member={member}
                    uid="hero"
                    decorative
                    className={styles.heroAvatarSvg}
                  />
                </div>
              ))}
            </div>

            <div className={styles.counterFront}>
              <HeroCounterSvg />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cardsSection} aria-label="Leadership team">
        <div className={styles.container}>
          <div className={styles.grid}>
            {sortedMembers.map((member, index) => (
              <TeamMemberCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.careersBand}
        aria-label="Careers call to action"
      >
        <div className={styles.careersInner}>
          <p className={styles.careersPrompt}>Want to be part of the story?</p>
          <Link href="/career" className={styles.careersButton}>
            Explore careers <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
