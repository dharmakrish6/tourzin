"use client";
// Support contact details from Admin → Homepage (Firestore config/site), read at runtime.
// The static export renders DEFAULT_SITE_CONFIG first, then swaps in the live values.
import { useEffect, useState, type ReactNode } from "react";
import { db } from "@/lib/data";
import { DEFAULT_SITE_CONFIG } from "@/lib/data/content";
import type { SiteConfig } from "@/lib/types";

type Support = Pick<SiteConfig, "supportPhone" | "supportWhatsapp" | "supportEmail" | "businessHours">;

// One fetch per page load, shared by every component below.
let pending: Promise<SiteConfig> | null = null;
const load = () => (pending ??= db.getSiteConfig().catch((e) => ((pending = null), Promise.reject(e))));

export function useSupportContact(): Support {
  const [cfg, setCfg] = useState<Support>(DEFAULT_SITE_CONFIG);
  useEffect(() => {
    let alive = true;
    load()
      .then((c) => alive && setCfg(c))
      .catch(() => {}); // keep defaults if Firestore is unreachable
    return () => {
      alive = false;
    };
  }, []);
  return cfg;
}

export function SupportText({ field }: { field: keyof Support }) {
  return <>{useSupportContact()[field]}</>;
}

export function SupportLink({ kind, className, children }: { kind: "phone" | "whatsapp" | "email"; className?: string; children?: ReactNode }) {
  const c = useSupportContact();
  if (kind === "whatsapp")
    return (
      <a href={`https://wa.me/${c.supportWhatsapp.replace(/\D/g, "")}`} className={className} target="_blank" rel="noopener noreferrer">
        {children ?? "WhatsApp us"}
      </a>
    );
  if (kind === "email")
    return (
      <a href={`mailto:${c.supportEmail}`} className={className}>
        {children ?? c.supportEmail}
      </a>
    );
  return (
    <a href={`tel:${c.supportPhone.replace(/[^\d+]/g, "")}`} className={className}>
      {children ?? c.supportPhone}
    </a>
  );
}
