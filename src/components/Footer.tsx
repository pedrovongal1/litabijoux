import { MessageCircle } from "lucide-react";
import { STORE_NAME } from "@/lib/types";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center sm:px-6">
        <p className="font-display text-2xl tracking-[0.1em] text-[var(--ink)]">
          {STORE_NAME}
        </p>
        <p className="max-w-sm text-sm text-[var(--muted)]">
          Bijuterias finas com atendimento personalizado pelo WhatsApp.
        </p>
        <div className="flex items-center gap-3">
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-10 items-center justify-center rounded-full bg-[var(--whatsapp)] text-white transition hover:bg-[var(--whatsapp-hover)]"
            aria-label="WhatsApp"
          >
            <MessageCircle className="size-4" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--ink)] transition hover:border-[var(--rose)] hover:text-[var(--rose-deep)]"
            aria-label="Instagram"
          >
            <InstagramIcon className="size-4" />
          </a>
        </div>
        <p className="text-xs text-[var(--muted)]">
          © {new Date().getFullYear()} {STORE_NAME}. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}
