import { TEAM_MEMBERS, type TeamMember } from "@/data/team-data";
import TeamAvatar from "./TeamAvatar";
import styles from "./TeamPage.module.css";

const ARCH_TINT_CLASSES = [
  styles.archOrange,
  styles.archPurple,
  styles.archSand,
] as const;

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
        <div className={`${styles.archBackdrop} ${archTintClass}`} aria-hidden="true" />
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

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>THE 51 RAINBOW TEAM</p>
          <h1 className={styles.title}>The people behind every scoop</h1>
          <p className={styles.intro}>
            Meet the team bringing 51 Rainbow&apos;s flavours, craft and parlour
            experiences to life.
          </p>
        </header>

        <section className={styles.grid} aria-label="Leadership team">
          {sortedMembers.map((member, index) => (
            <TeamMemberCard key={member.id} member={member} index={index} />
          ))}
        </section>
      </div>
    </main>
  );
}
