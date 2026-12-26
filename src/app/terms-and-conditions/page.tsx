import type { Metadata } from "next";
import { TermsPage } from "@/app/components";

export const metadata: Metadata = {
  title: "Terms and Conditions | 51 RAINBOW Ice Cream",
  description:
    "Terms and conditions governing use of the 51 Rainbow website, store locator, merchandise requests, and franchise, investor, and career enquiries.",
};

export default function Page() {
  return <TermsPage />;
}
