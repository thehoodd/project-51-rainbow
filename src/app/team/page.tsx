import type { Metadata } from "next";
import { TeamPage } from "@/app/components";

export const metadata: Metadata = {
  title: "Our Team | 51 RAINBOW",
  description:
    "Meet the leadership team bringing 51 Rainbow flavors, craft, and sweet experiences to life.",
};

export default function Page() {
  return <TeamPage />;
}
