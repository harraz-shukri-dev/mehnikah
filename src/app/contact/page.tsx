import { Metadata } from "next";
import ContactClient from "@/components/clients/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Mehnikah to book your wedding photography services.",
};

export default function ContactPage() {
  return <ContactClient />;
}
