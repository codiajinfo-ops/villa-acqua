import { MenuSectionComp } from "@/components/MenuSectionComp";
import { ENV } from "@/config/env";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "La Carta",
  description:
    "Explora nuestra selección de carnes premium, tapas, tostas y bebidas. La mejor gastronomía en Arroyomolinos.",
};

export default function CartaPage() {
  return (
    <main className="pt-20">
      <MenuSectionComp restaurantId={ENV.RESTAURANT_ID} />
    </main>
  );
}
