"use client";

import { MessageCircle, Search } from "lucide-react";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { STORE_NAME } from "@/lib/types";

type HeaderProps = {
  search: string;
  onSearchChange: (value: string) => void;
};

export function Header({ search, onSearchChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex items-center justify-between gap-3 py-3 sm:py-4">
          <div className="hidden w-[200px] sm:block" aria-hidden />

          <a
            href="#inicio"
            className="font-display text-2xl tracking-[0.1em] text-[var(--ink)] sm:absolute sm:left-1/2 sm:-translate-x-1/2 md:text-[1.85rem]"
          >
            {STORE_NAME}
          </a>

          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--whatsapp)] px-3.5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[var(--whatsapp-hover)] hover:shadow-md active:scale-[0.98] sm:px-4"
          >
            <MessageCircle className="size-4" aria-hidden />
            <span className="max-[360px]:hidden">Atendimento</span>
          </a>
        </div>

        <label className="relative mb-3 block sm:mx-auto sm:mb-4 sm:max-w-md">
          <span className="sr-only">Buscar peças</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--muted)]"
            aria-hidden
          />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar peças..."
            className="w-full rounded-full border border-[var(--border)] bg-white/80 py-2.5 pr-3 pl-9 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] outline-none transition focus:border-[var(--rose)] focus:ring-2 focus:ring-[var(--rose-soft)]"
          />
        </label>
      </div>
    </header>
  );
}
