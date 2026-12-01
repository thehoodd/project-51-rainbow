import React from "react";
import { CartProvider } from "@/app/components/merchandise/CartContext";

export default function MerchandiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <CartProvider>{children}</CartProvider>;
}
