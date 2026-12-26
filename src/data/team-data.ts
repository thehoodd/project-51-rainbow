export type AvatarSkinTone =
  | "warm-porcelain"
  | "light-peach"
  | "golden-wheat"
  | "honey-caramel"
  | "toasted-almond"
  | "rich-cocoa";

export type AvatarHairStyle =
  | "classic-part"
  | "soft-waves"
  | "top-bun"
  | "tidy-fade"
  | "sleek-bob"
  | "curly-crop";

export type AvatarHairColor =
  | "espresso"
  | "chestnut"
  | "salt-pepper"
  | "jet-black"
  | "warm-auburn";

export type AvatarOutfit =
  | "purple-blazer-badge"
  | "orange-knit"
  | "cream-chef-apron"
  | "sand-polo-badge"
  | "purple-apron"
  | "orange-smock";

export type AvatarGlasses = "none" | "round-tortoise" | "square-ink" | "wire-brass";

export type AvatarProp =
  | "scoop"
  | "megaphone"
  | "tasting-cup"
  | "clipboard"
  | "shop-key"
  | "paintbrush";

export type TeamAvatarConfig = {
  skin: AvatarSkinTone;
  hairStyle: AvatarHairStyle;
  hairColor: AvatarHairColor;
  outfit: AvatarOutfit;
  glasses: AvatarGlasses;
  prop: AvatarProp;
};

export type TeamMember = {
  id: string;
  name?: string;
  role: string;
  photo?: string; // reserved for future photography (not displayed in illustrated view)
  avatarImage?: string; // optional path in /public/team/ to override the inline SVG
  avatar: TeamAvatarConfig;
  bio?: string; // optional, 1-2 lines
  order: number;
};

// TODO: customize names and avatar traits when client leadership details are finalized
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "ceo",
    role: "Chief Executive Officer",
    bio: "Guiding 51 Rainbow's four-decade dairy heritage and nationwide parlour vision.",
    order: 1,
    avatar: {
      skin: "golden-wheat",
      hairStyle: "classic-part",
      hairColor: "salt-pepper",
      outfit: "purple-blazer-badge",
      glasses: "round-tortoise",
      prop: "scoop",
    },
  },
  {
    id: "marketing-director",
    role: "Marketing Director",
    bio: "Sharing the colours, stories, and joyful celebrations of 51 Rainbow with every neighbourhood.",
    order: 2,
    avatar: {
      skin: "honey-caramel",
      hairStyle: "soft-waves",
      hairColor: "espresso",
      outfit: "orange-knit",
      glasses: "none",
      prop: "megaphone",
    },
  },
  {
    id: "product-director",
    role: "Product Director",
    bio: "Crafting small-batch artisanal scoops, faloodas, and signature Surti cold coco recipes.",
    order: 3,
    avatar: {
      skin: "warm-porcelain",
      hairStyle: "top-bun",
      hairColor: "chestnut",
      outfit: "cream-chef-apron",
      glasses: "square-ink",
      prop: "tasting-cup",
    },
  },
  {
    id: "operations-director",
    role: "Operations Director",
    bio: "Ensuring consistent dairy freshness and warm hospitality across every outlet.",
    order: 4,
    avatar: {
      skin: "toasted-almond",
      hairStyle: "tidy-fade",
      hairColor: "jet-black",
      outfit: "sand-polo-badge",
      glasses: "none",
      prop: "clipboard",
    },
  },
  {
    id: "franchise-head",
    role: "Franchise Head",
    bio: "Partnering with entrepreneurs to bring 51 Rainbow parlours to new cities and communities.",
    order: 5,
    avatar: {
      skin: "rich-cocoa",
      hairStyle: "sleek-bob",
      hairColor: "jet-black",
      outfit: "purple-apron",
      glasses: "wire-brass",
      prop: "shop-key",
    },
  },
  {
    id: "creative-director",
    role: "Creative Director",
    bio: "Shaping the playful visual identity, packaging, and parlour experiences.",
    order: 6,
    avatar: {
      skin: "light-peach",
      hairStyle: "curly-crop",
      hairColor: "warm-auburn",
      outfit: "orange-smock",
      glasses: "round-tortoise",
      prop: "paintbrush",
    },
  },
];
