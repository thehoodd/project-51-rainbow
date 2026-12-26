import type { Metadata } from "next";
import { RainbowClubPage } from "@/app/components";

export const metadata: Metadata = {
  title: "Rainbow Club | 51 RAINBOW",
  description:
    "Something for the people who love 51 Rainbow. Rainbow Club is coming soon — reach out with any questions.",
};

export default function Page() {
  return <RainbowClubPage />;
}