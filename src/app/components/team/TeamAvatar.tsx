import Image from "next/image";
import type {
  AvatarGlasses,
  AvatarHairColor,
  AvatarHairStyle,
  AvatarOutfit,
  AvatarProp,
  AvatarSkinTone,
  TeamMember,
} from "@/data/team-data";

type TeamAvatarProps = {
  member: TeamMember;
  /** Unique context prefix so duplicated avatars (hero + card) never collide on SVG ids */
  uid: string;
  decorative?: boolean;
  className?: string;
};

const SKIN_PALETTE: Record<
  AvatarSkinTone,
  { base: string; shadow: string; blush: string }
> = {
  "warm-porcelain": { base: "#F7D9C4", shadow: "#E7BA9E", blush: "#F1592B" },
  "light-peach": { base: "#F2C7AC", shadow: "#DDA788", blush: "#F1592B" },
  "golden-wheat": { base: "#E3AF84", shadow: "#C98D60", blush: "#E45736" },
  "honey-caramel": { base: "#C98D63", shadow: "#AC6F47", blush: "#D94E34" },
  "toasted-almond": { base: "#AE724B", shadow: "#8E5734", blush: "#C84B35" },
  "rich-cocoa": { base: "#865239", shadow: "#683C28", blush: "#B84A39" },
};

const HAIR_PALETTE: Record<
  AvatarHairColor,
  { base: string; accent: string }
> = {
  espresso: { base: "#3B2621", accent: "#543A33" },
  chestnut: { base: "#6A3B2B", accent: "#86513E" },
  "salt-pepper": { base: "#474046", accent: "#B4AAB3" },
  "jet-black": { base: "#241D24", accent: "#3F3540" },
  "warm-auburn": { base: "#8E3D26", accent: "#AF5438" },
};

const BRAND = {
  cream: "#FFFCEE",
  orange: "#F1592B",
  orangeDeep: "#D8471C",
  purple: "#6D5686",
  purpleDeep: "#56426C",
  sand: "#F6E9D5",
  sandDeep: "#E6D2B4",
  ink: "#281B18",
  smile: "#6A3229",
  wood: "#C98C57",
  wafer: "#E2A869",
  waferLine: "#C8894B",
};

function renderHairBack(style: AvatarHairStyle, color: { base: string; accent: string }) {
  switch (style) {
    case "soft-waves":
      return (
        <g>
          <path
            d="M 74 108 C 66 130, 62 162, 68 188 C 80 194, 96 192, 102 182 L 138 182 C 144 192, 160 194, 172 188 C 178 162, 174 130, 166 108 C 161 72, 143 56, 120 56 C 97 56, 79 72, 74 108 Z"
            fill={color.base}
          />
          <circle cx="71" cy="148" r="12" fill={color.base} />
          <circle cx="169" cy="148" r="12" fill={color.base} />
          <circle cx="73" cy="172" r="13" fill={color.base} />
          <circle cx="167" cy="172" r="13" fill={color.base} />
        </g>
      );
    case "top-bun":
      return (
        <g>
          <circle cx="120" cy="48" r="21" fill={color.base} />
          <ellipse cx="120" cy="60" rx="14" ry="5" fill={BRAND.orange} />
          <path
            d="M 78 106 C 78 70, 96 58, 120 58 C 144 58, 162 70, 162 106 L 154 130 L 86 130 Z"
            fill={color.base}
          />
        </g>
      );
    case "sleek-bob":
      return (
        <path
          d="M 74 106 C 74 68, 94 56, 120 56 C 146 56, 166 68, 166 106 C 168 142, 164 166, 150 172 L 90 172 C 76 166, 72 142, 74 106 Z"
          fill={color.base}
        />
      );
    case "curly-crop":
      return (
        <g>
          <circle cx="94" cy="70" r="18" fill={color.base} />
          <circle cx="120" cy="60" r="21" fill={color.base} />
          <circle cx="146" cy="70" r="18" fill={color.base} />
          <circle cx="79" cy="90" r="15" fill={color.base} />
          <circle cx="161" cy="90" r="15" fill={color.base} />
          <circle cx="107" cy="66" r="12" fill={color.accent} opacity="0.45" />
        </g>
      );
    case "tidy-fade":
      return (
        <path
          d="M 80 106 C 79 70, 98 60, 120 60 C 142 60, 161 70, 160 106 Z"
          fill={color.base}
        />
      );
    case "classic-part":
    default:
      return (
        <path
          d="M 78 106 C 77 70, 96 58, 120 58 C 144 58, 163 70, 162 106 Z"
          fill={color.base}
        />
      );
  }
}

function renderHairFront(style: AvatarHairStyle, color: { base: string; accent: string }) {
  switch (style) {
    case "classic-part":
      return (
        <g>
          <path
            d="M 79 102 C 80 72, 102 60, 128 62 C 149 64, 161 78, 160 100 C 154 88, 140 82, 122 83 C 103 84, 88 92, 79 102 Z"
            fill={color.base}
          />
          <path
            d="M 83 89 C 90 77, 104 71, 118 71"
            fill="none"
            stroke={color.accent}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>
      );
    case "soft-waves":
      return (
        <path
          d="M 79 106 C 79 74, 98 62, 120 62 C 142 62, 161 74, 161 106 C 153 86, 138 78, 124 80 C 109 82, 93 90, 79 106 Z"
          fill={color.base}
        />
      );
    case "top-bun":
      return (
        <path
          d="M 80 104 C 81 74, 98 63, 120 63 C 142 63, 159 74, 160 104 C 151 86, 136 80, 120 80 C 104 80, 89 86, 80 104 Z"
          fill={color.base}
        />
      );
    case "tidy-fade":
      return (
        <g>
          <path
            d="M 80 100 C 81 71, 98 61, 120 61 C 142 61, 159 71, 160 100 C 154 84, 141 79, 120 79 C 99 79, 86 84, 80 100 Z"
            fill={color.base}
          />
          <path
            d="M 96 72 C 110 66, 132 66, 146 73"
            fill="none"
            stroke={color.accent}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      );
    case "sleek-bob":
      return (
        <path
          d="M 77 108 C 78 72, 96 60, 120 60 C 144 60, 162 72, 163 108 C 156 88, 143 81, 130 82 C 115 83, 96 86, 77 108 Z"
          fill={color.base}
        />
      );
    case "curly-crop":
      return (
        <g>
          <circle cx="94" cy="78" r="11" fill={color.base} />
          <circle cx="111" cy="72" r="12" fill={color.base} />
          <circle cx="131" cy="73" r="12" fill={color.base} />
          <circle cx="147" cy="80" r="10" fill={color.base} />
          <circle cx="122" cy="76" r="7" fill={color.accent} opacity="0.4" />
        </g>
      );
  }
}

function renderGlasses(glasses: AvatarGlasses) {
  if (glasses === "none") return null;

  if (glasses === "round-tortoise") {
    return (
      <g fill="none" stroke={BRAND.purple} strokeWidth="2.6" strokeLinecap="round">
        <circle cx="104.5" cy="109" r="12.5" />
        <circle cx="135.5" cy="109" r="12.5" />
        <path d="M 117 109 Q 120 107 123 109" />
        <path d="M 83 108 L 92 108" />
        <path d="M 148 108 L 157 108" />
      </g>
    );
  }

  if (glasses === "square-ink") {
    return (
      <g fill="none" stroke="#382747" strokeWidth="2.5" strokeLinecap="round">
        <rect x="91.5" y="98.5" width="25" height="20" rx="6.5" />
        <rect x="123.5" y="98.5" width="25" height="20" rx="6.5" />
        <path d="M 116.5 108 L 123.5 108" />
        <path d="M 83 107 L 91.5 107" />
        <path d="M 148.5 107 L 157 107" />
      </g>
    );
  }

  return (
    <g fill="none" stroke="#C48B45" strokeWidth="2" strokeLinecap="round">
      <circle cx="104.5" cy="109" r="12" />
      <circle cx="135.5" cy="109" r="12" />
      <path d="M 116.5 108.5 Q 120 107 123.5 108.5" />
      <path d="M 83 108 L 92.5 108" />
      <path d="M 147.5 108 L 157 108" />
    </g>
  );
}

function render51Badge(x: number, y: number, circleFill: string, textFill: string) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r="10.5" fill={circleFill} />
      <text
        x="0"
        y="3.5"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="800"
        fontFamily="var(--font-recoleta-full), Georgia, serif"
        fill={textFill}
      >
        51
      </text>
    </g>
  );
}

function renderOutfit(
  outfit: AvatarOutfit,
  clipId: string
) {
  const torsoPath =
    "M 42 276 C 44 212, 66 176, 106 172 L 134 172 C 174 176, 196 212, 198 276 Z";

  switch (outfit) {
    case "purple-blazer-badge":
      return (
        <g>
          <path d={torsoPath} fill={BRAND.purple} />
          {/* Cream shirt V-neck */}
          <path d="M 103 172 L 120 218 L 137 172 Z" fill={BRAND.cream} />
          {/* Soft jacket lapels */}
          <path d="M 96 174 L 120 220 L 104 222 L 84 190 Z" fill={BRAND.purpleDeep} />
          <path d="M 144 174 L 120 220 L 136 222 L 156 190 Z" fill={BRAND.purpleDeep} />
          {render51Badge(93, 218, BRAND.orange, BRAND.cream)}
        </g>
      );

    case "orange-knit":
      return (
        <g>
          <path d={torsoPath} fill={BRAND.orange} />
          {/* Cream crew neck collar */}
          <path
            d="M 101 172 C 107 188, 133 188, 139 172 L 133 171 C 128 182, 112 182, 107 171 Z"
            fill={BRAND.cream}
          />
          {/* Cozy horizontal chest pocket in purple (opposite side from megaphone) */}
          <rect x="80" y="206" width="24" height="26" rx="6" fill={BRAND.purple} />
          {render51Badge(92, 219, BRAND.sand, BRAND.purple)}
        </g>
      );

    case "cream-chef-apron":
      return (
        <g>
          <defs>
            <clipPath id={clipId}>
              <path d={torsoPath} />
            </clipPath>
          </defs>
          <path d={torsoPath} fill={BRAND.purple} />
          <g clipPath={`url(#${clipId})`}>
            {/* Cream apron body */}
            <rect x="78" y="196" width="84" height="84" rx="14" fill={BRAND.cream} />
            {/* Orange apron straps */}
            <rect x="85" y="170" width="9" height="32" rx="4" fill={BRAND.orange} />
            <rect x="146" y="170" width="9" height="32" rx="4" fill={BRAND.orange} />
            {/* Warm sand front pocket */}
            <rect x="92" y="232" width="56" height="28" rx="8" fill={BRAND.sand} />
            {render51Badge(120, 214, BRAND.purple, BRAND.cream)}
          </g>
        </g>
      );

    case "sand-polo-badge":
      return (
        <g>
          <path d={torsoPath} fill={BRAND.sand} />
          {/* Collar flaps & placket */}
          <path d="M 103 172 L 118 190 L 94 192 Z" fill={BRAND.cream} />
          <path d="M 137 172 L 122 190 L 146 192 Z" fill={BRAND.cream} />
          <rect x="115" y="185" width="10" height="32" rx="5" fill={BRAND.purple} />
          {render51Badge(93, 216, BRAND.orange, BRAND.cream)}
        </g>
      );

    case "purple-apron":
      return (
        <g>
          <defs>
            <clipPath id={clipId}>
              <path d={torsoPath} />
            </clipPath>
          </defs>
          <path d={torsoPath} fill={BRAND.sand} />
          <g clipPath={`url(#${clipId})`}>
            {/* Purple apron bib */}
            <rect x="80" y="194" width="80" height="86" rx="14" fill={BRAND.purple} />
            {/* Orange straps */}
            <rect x="86" y="170" width="8" height="30" rx="4" fill={BRAND.orange} />
            <rect x="146" y="170" width="8" height="30" rx="4" fill={BRAND.orange} />
            {/* Orange pocket strip */}
            <rect x="92" y="234" width="56" height="24" rx="7" fill={BRAND.orange} />
            {render51Badge(120, 214, BRAND.cream, BRAND.purple)}
          </g>
        </g>
      );

    case "orange-smock":
      return (
        <g>
          <path d={torsoPath} fill={BRAND.orange} />
          {/* Cream inner tee collar */}
          <path d="M 104 172 C 110 185, 130 185, 136 172 Z" fill={BRAND.cream} />
          {/* Artist apron pocket with pastel swatches */}
          <rect x="88" y="218" width="50" height="34" rx="9" fill={BRAND.purple} />
          <rect x="96" y="226" width="10" height="16" rx="3" fill={BRAND.sand} />
          <rect x="110" y="226" width="10" height="16" rx="3" fill={BRAND.cream} />
          {render51Badge(146, 206, BRAND.sand, BRAND.purple)}
        </g>
      );
  }
}

function renderProp(prop: AvatarProp, skinBase: string) {
  switch (prop) {
    case "scoop":
      return (
        <g>
          {/* Tilted waffle cone + orange & cream swirl scoop */}
          <g transform="translate(174 206) rotate(-14)">
            <path d="M -17 0 L 17 0 L 0 44 Z" fill={BRAND.wafer} />
            <path
              d="M -10 8 L 8 18 M -6 21 L 5 28 M 10 8 L -8 18"
              stroke={BRAND.waferLine}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="-6" cy="-7" r="14" fill={BRAND.orange} />
            <circle cx="8" cy="-5" r="12" fill={BRAND.cream} />
            <circle cx="0" cy="-16" r="12" fill={BRAND.sand} />
            <circle cx="1" cy="-28" r="4.5" fill={BRAND.purple} />
          </g>
          {/* Holding hand */}
          <ellipse cx="168" cy="225" rx="11" ry="9" fill={skinBase} />
        </g>
      );

    case "megaphone":
      return (
        <g>
          <g transform="translate(174 202) rotate(-18)">
            {/* Handle */}
            <rect x="-14" y="8" width="11" height="22" rx="5" fill={BRAND.purple} />
            {/* Cone body */}
            <path
              d="M -22 -9 L 18 -20 L 18 20 L -22 9 Z"
              fill={BRAND.cream}
            />
            {/* Back cap */}
            <rect x="-27" y="-10" width="9" height="20" rx="4.5" fill={BRAND.purple} />
            {/* Flared orange rim */}
            <rect x="14" y="-22" width="8" height="44" rx="4" fill={BRAND.orange} />
            {/* Sound waves */}
            <path
              d="M 28 -8 Q 34 0 28 8 M 34 -14 Q 43 0 34 14"
              fill="none"
              stroke={BRAND.orange}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
          <ellipse cx="168" cy="224" rx="10.5" ry="9" fill={skinBase} />
        </g>
      );

    case "tasting-cup":
      return (
        <g>
          {/* Signature orange 51 cup on right */}
          <g transform="translate(166 214)">
            <circle cx="-6" cy="-13" r="12" fill={BRAND.cream} />
            <circle cx="7" cy="-11" r="11" fill={BRAND.sand} />
            <circle cx="0" cy="-21" r="9" fill={BRAND.purple} />
            <path d="M -20 -4 L 20 -4 L 15 30 C 14 34, -14 34, -15 30 Z" fill={BRAND.orange} />
            <rect x="-22" y="-7" width="44" height="6" rx="3" fill={BRAND.cream} />
            <text
              x="0"
              y="18"
              textAnchor="middle"
              fontSize="12"
              fontWeight="800"
              fontFamily="var(--font-recoleta-full), Georgia, serif"
              fill={BRAND.cream}
            >
              51
            </text>
          </g>
          {/* Small tasting spoon held on left */}
          <g transform="translate(65 206) rotate(-24)">
            <rect x="-3" y="4" width="6" height="34" rx="3" fill={BRAND.cream} />
            <ellipse cx="0" cy="-3" rx="8.5" ry="11" fill={BRAND.sand} />
            <circle cx="0" cy="-5" r="5" fill={BRAND.orange} />
          </g>
          <ellipse cx="67" cy="228" rx="10" ry="8.5" fill={skinBase} />
          <ellipse cx="185" cy="229" rx="8.5" ry="7.5" fill={skinBase} />
        </g>
      );

    case "clipboard":
      return (
        <g>
          <g transform="translate(174 218) rotate(8)">
            <rect x="-22" y="-28" width="44" height="58" rx="9" fill={BRAND.purple} />
            <rect x="-17" y="-19" width="34" height="43" rx="5" fill={BRAND.cream} />
            <rect x="-10" y="-33" width="20" height="10" rx="4" fill={BRAND.orange} />
            {/* Checklist items */}
            <circle cx="-9" cy="-8" r="3" fill={BRAND.orange} />
            <rect x="-2" y="-10" width="14" height="4" rx="2" fill={BRAND.sandDeep} />
            <circle cx="-9" cy="4" r="3" fill={BRAND.orange} />
            <rect x="-2" y="2" width="14" height="4" rx="2" fill={BRAND.sandDeep} />
            <circle cx="-9" cy="16" r="3" fill={BRAND.purple} />
            <rect x="-2" y="14" width="11" height="4" rx="2" fill={BRAND.sandDeep} />
          </g>
          <ellipse cx="163" cy="226" rx="10" ry="9" fill={skinBase} />
        </g>
      );

    case "shop-key":
      return (
        <g>
          <g transform="translate(176 210) rotate(-22)">
            {/* Purple 51 key fob */}
            <rect x="-20" y="10" width="18" height="24" rx="6" fill={BRAND.purple} />
            <text
              x="-11"
              y="26"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fontFamily="var(--font-recoleta-full), Georgia, serif"
              fill={BRAND.cream}
            >
              51
            </text>
            {/* Orange shop key shaft & teeth */}
            <rect x="-4" y="-14" width="8" height="36" rx="4" fill={BRAND.orange} />
            <rect x="4" y="-12" width="9" height="5.5" rx="2.5" fill={BRAND.orange} />
            <rect x="4" y="-2" width="7" height="5.5" rx="2.5" fill={BRAND.orange} />
            {/* Shop-arch key bow */}
            <circle cx="0" cy="24" r="14" fill={BRAND.orange} />
            <circle cx="0" cy="24" r="6" fill={BRAND.cream} />
          </g>
          <ellipse cx="169" cy="231" rx="10.5" ry="9" fill={skinBase} />
        </g>
      );

    case "paintbrush":
      return (
        <g>
          <g transform="translate(176 202) rotate(18)">
            {/* Wooden handle */}
            <path d="M -4.5 -2 L 4.5 -2 L 3 44 C 2.5 48, -2.5 48, -3 44 Z" fill={BRAND.wood} />
            {/* Sand metal ferrule */}
            <rect x="-6" y="-12" width="12" height="12" rx="2.5" fill={BRAND.sand} />
            {/* Sculpted purple bristles + orange paint tip */}
            <path
              d="M -7 -12 C -9 -25, -4 -35, 0 -41 C 5 -35, 9 -25, 7 -12 Z"
              fill={BRAND.purple}
            />
            <path
              d="M -4.5 -27 C -3 -34, -1 -38, 0 -41 C 1.5 -38, 3.5 -34, 4.5 -27 C 2 -24, -2 -24, -4.5 -27 Z"
              fill={BRAND.orange}
            />
          </g>
          <ellipse cx="169" cy="225" rx="10.5" ry="9" fill={skinBase} />
        </g>
      );
  }
}

export default function TeamAvatar({
  member,
  uid,
  decorative = false,
  className,
}: TeamAvatarProps) {
  const label = `Illustrated avatar of ${
    member.name ? `${member.name}, ${member.role}` : `the ${member.role}`
  }`;

  if (member.avatarImage) {
    return (
      <Image
        src={member.avatarImage}
        alt={decorative ? "" : label}
        aria-hidden={decorative ? true : undefined}
        width={240}
        height={276}
        className={className}
      />
    );
  }

  const { avatar } = member;
  const skin = SKIN_PALETTE[avatar.skin];
  const hair = HAIR_PALETTE[avatar.hairColor];
  const clipId = `${uid}-${member.id}-outfit-clip`;

  return (
    <svg
      viewBox="0 0 240 276"
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
    >
      {/* 1. Back hair behind ears and shoulders */}
      {renderHairBack(avatar.hairStyle, hair)}

      {/* 2. Torso & 51 Rainbow outfit */}
      {renderOutfit(avatar.outfit, clipId)}

      {/* 3. Neck & chin shadow */}
      <rect x="106" y="144" width="28" height="36" rx="13" fill={skin.base} />
      <ellipse cx="120" cy="153" rx="14" ry="7" fill={skin.shadow} />

      {/* 4. Ears */}
      <ellipse cx="80" cy="113" rx="6.5" ry="10" fill={skin.base} />
      <ellipse cx="80" cy="114" rx="3" ry="5" fill={skin.shadow} />
      <ellipse cx="160" cy="113" rx="6.5" ry="10" fill={skin.base} />
      <ellipse cx="160" cy="114" rx="3" ry="5" fill={skin.shadow} />

      {/* 5. Head silhouette (shared proportions across all characters) */}
      <path
        d="M 81 104 C 81 64, 159 64, 159 104 C 159 136, 142 154, 120 154 C 98 154, 81 136, 81 104 Z"
        fill={skin.base}
      />

      {/* 6. Soft blush cheeks */}
      <ellipse cx="94.5" cy="122" rx="7.5" ry="4.5" fill={skin.blush} fillOpacity="0.22" />
      <ellipse cx="145.5" cy="122" rx="7.5" ry="4.5" fill={skin.blush} fillOpacity="0.22" />

      {/* 7. Facial features along shared eye line (y = 109) */}
      <path
        d="M 97 97 Q 105 93 113 97 M 127 97 Q 135 93 143 97"
        fill="none"
        stroke={hair.base}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <ellipse cx="105" cy="109" rx="3.4" ry="3.8" fill={BRAND.ink} />
      <ellipse cx="135" cy="109" rx="3.4" ry="3.8" fill={BRAND.ink} />
      <circle cx="103.8" cy="107.6" r="1" fill={BRAND.cream} />
      <circle cx="133.8" cy="107.6" r="1" fill={BRAND.cream} />

      <path
        d="M 119 114 Q 122 120 118 122"
        fill="none"
        stroke={skin.shadow}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 111 131 Q 120 139 129 131"
        fill="none"
        stroke={BRAND.smile}
        strokeWidth="2.7"
        strokeLinecap="round"
      />

      {/* 8. Front hair fringes */}
      {renderHairFront(avatar.hairStyle, hair)}

      {/* 9. Optional glasses */}
      {renderGlasses(avatar.glasses)}

      {/* 10. Signature role prop + holding hand */}
      {renderProp(avatar.prop, skin.base)}
    </svg>
  );
}
