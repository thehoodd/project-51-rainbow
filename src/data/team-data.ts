export type TeamMember = {
  id: string;
  name: string;
  role: string;
  photo?: string; // path in /public/team/
  bio?: string;   // optional, 1-2 lines
  order: number;
};

// TODO: replace with real data
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "ceo",
    name: "Name Coming Soon",
    role: "Chief Executive Officer",
    bio: "Guiding 51 Rainbow's four-decade dairy heritage and nationwide parlour vision.",
    order: 1,
  },
  {
    id: "marketing-director",
    name: "Name Coming Soon",
    role: "Marketing Director",
    bio: "Sharing the colours, stories, and joyful celebrations of 51 Rainbow with every neighbourhood.",
    order: 2,
  },
  {
    id: "product-director",
    name: "Name Coming Soon",
    role: "Product Director",
    bio: "Crafting small-batch artisanal scoops, faloodas, and signature Surti cold coco recipes.",
    order: 3,
  },
  {
    id: "operations-director",
    name: "Name Coming Soon",
    role: "Operations Director",
    bio: "Ensuring consistent dairy freshness and warm hospitality across every outlet.",
    order: 4,
  },
  {
    id: "franchise-head",
    name: "Name Coming Soon",
    role: "Franchise Head",
    bio: "Partnering with entrepreneurs to bring 51 Rainbow parlours to new cities and communities.",
    order: 5,
  },
  {
    id: "creative-director",
    name: "Name Coming Soon",
    role: "Creative Director",
    bio: "Shaping the playful visual identity, packaging, and parlour experiences.",
    order: 6,
  },
];
