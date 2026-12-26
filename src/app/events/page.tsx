import type { Metadata } from "next";
import { EventsPage } from "@/app/components";

export const metadata: Metadata = {
  title: "Events | 51 RAINBOW",
  description:
    "Save the date — 51 Rainbow events are being planned. Get in touch with our team to ask about an upcoming event.",
};

export default function Page() {
  return <EventsPage />;
}