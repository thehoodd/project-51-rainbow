import type { Metadata } from "next";
import MerchandiseCheckoutPage from "@/app/components/merchandise/MerchandiseCheckoutPage";

export const metadata: Metadata = {
  title: "Checkout | 51 RAINBOW Merchandise",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <MerchandiseCheckoutPage />;
}
