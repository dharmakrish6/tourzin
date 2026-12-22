import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { IconClock, IconMail, IconPhone, IconWhatsApp } from "@/components/Icons";
import { PageHero } from "@/components/ui";
import { SupportLink, SupportText } from "@/components/SupportContact";

export const metadata: Metadata = {
  title: "Contact Tourzin",
  description: "Get in touch with Tourzin for help finding a tourist vehicle or listing your vehicles in Tamil Nadu.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]} eyebrow="Contact" title="Contact Tourzin" sub="Questions about a trip, a listing or Tourzin itself? We're happy to help." />
      <section className="container-x grid gap-10 py-12 lg:grid-cols-[1.6fr_1fr]">
        <ContactForm />
        <aside className="card h-fit space-y-5 p-6">
          <h2 className="h3">Reach us directly</h2>
          <p className="flex items-center gap-3"><IconPhone className="text-blue" /> <SupportLink kind="phone" className="hover:underline" /></p>
          <p className="flex items-center gap-3"><IconWhatsApp className="text-whatsapp" /> <SupportLink kind="whatsapp" className="hover:underline" /></p>
          <p className="flex items-center gap-3"><IconMail className="text-blue" /> <SupportLink kind="email" className="hover:underline" /></p>
          <p className="flex items-center gap-3"><IconClock className="text-blue" /> <SupportText field="businessHours" /></p>
        </aside>
      </section>
    </>
  );
}
