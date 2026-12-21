"use client";

import { useLang } from "@/components/os/LangContext";
import { t } from "@/data/i18n";
import { ipModel } from "@/data/v4";

function Icon({ kind }: { kind: "gem" | "handshake" }) {
  const common = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  return kind === "gem" ? (
    <svg {...common}><path d="M6 3h12l3 6-9 12L3 9z" /><path d="M3 9h18M9 3l3 6 3-6M12 21 9 9M12 21l3-12" /></svg>
  ) : (
    <svg {...common}><path d="m11 17 2 2a1 1 0 1 0 3-3" /><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" /><path d="m21 3 1 11h-2" /><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" /><path d="M3 4h8" /></svg>
  );
}

/** "IP is King" — the two business lines, as on the company one-pager. */
export function IpModel({ id }: { id?: string }) {
  const lang = useLang();
  return (
    <section id={id} className="scroll-mt-4 rounded-[10px] bg-v-card p-4 pb-5 md:p-6" aria-label="IP is King">
      <div className="text-center">
        <p className="text-[13px] tracking-[0.12em] text-v-fg2">{ipModel.eyebrow}</p>
        <h2 className="mt-1 text-[clamp(28px,3vw,40px)] font-semibold tracking-[-0.02em] text-v-fg">{ipModel.title}</h2>
        <p className="mx-auto mt-3 max-w-[640px] leading-[1.55] text-v-fg2">{t(ipModel.lead, lang)}</p>
      </div>
      <div className="mt-6 grid gap-2 md:grid-cols-2">
        {ipModel.cards.map((c) => (
          <div key={c.name} className="rounded-[8px] bg-v-pill p-5 md:p-6">
            <span className="text-v-fg"><Icon kind={c.icon} /></span>
            <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.01em] text-v-fg">{c.name}</h3>
            <p className="mt-0.5 text-v-fg2">{t(c.sub, lang)}</p>
            <ul className="mt-4 space-y-2 border-t border-v-line pt-4">
              {c.items.map((it) => (
                <li key={t(it, "en")} className="flex items-center gap-3 text-[16px] text-v-fg">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-v-fg" aria-hidden="true" />
                  {t(it, lang)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
