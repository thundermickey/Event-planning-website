import type { Metadata } from "next";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Customiser } from "@/components/customiser/Customiser";

export const metadata: Metadata = {
  title: "Design Customiser",
  description:
    "Customise your celebration decor — choose the backdrop, flowers, colours, seating, lighting and extras, see an indicative price, and request a custom quote from Eleven:11 in Vizag.",
};

export default function CustomisePage() {
  return (
    <>
      <Header variant="solid" />
      <main>
        <Customiser />
      </main>
      <Footer />
      <WhatsAppButton raised />
    </>
  );
}
