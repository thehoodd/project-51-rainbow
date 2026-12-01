import Image from "next/image";
import Link from "next/link";
import { TEAM_MEMBERS, type TeamMember } from "@/data/team-data";
import styles from "./TeamPage.module.css";

function getRoleInitials(role: string): string {
  const words = role.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "51";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function TeamMemberCard({ member }: { member: TeamMember }) {
  return (
    <article className={styles.card}>
      <div className={styles.photoFrame}>
        {member.photo ? (
          <Image
            src={member.photo}
            alt={`${member.name} — ${member.role}`}
            fill
            sizes="(max-width: 600px) 92vw, (max-width: 1024px) 46vw, 376px"
            className={styles.photo}
          />
        ) : (
          <div className={styles.photoFallback} aria-hidden="true">
            <span className={styles.fallbackBadge}>51 RAINBOW</span>
            <span className={styles.fallbackMonogram}>
              {getRoleInitials(member.role)}
            </span>
          </div>
        )}
      </div>

      <div className={styles.cardBody}>
        <p className={styles.role}>{member.role}</p>
        <h2 className={styles.name}>{member.name}</h2>
        {member.bio && <p className={styles.bio}>{member.bio}</p>}
      </div>
    </article>
  );
}

export default function TeamPage() {
  const sortedMembers = [...TEAM_MEMBERS].sort((a, b) => a.order - b.order);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>THE 51 RAINBOW TEAM</p>
          <h1 className={styles.title}>The people behind every scoop</h1>
          <p className={styles.intro}>
            Get to know the leadership team bringing Rainbow flavors, heritage
            craft, and joyful parlour experiences to life.
          </p>
        </header>

        <section className={styles.grid} aria-label="Leadership team">
          {sortedMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </section>

        <section className={styles.ctaBox} aria-label="Careers call to action">
          <p className={styles.ctaText}>Want to be part of the story?</p>
          <Link href="/career" className={styles.ctaButton}>
            Explore Careers <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>
    </main>
  );
}
