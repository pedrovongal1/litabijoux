import Image from "next/image";
import { MessageCircle } from "lucide-react";
import type { Product } from "@/lib/types";
import { buildWhatsAppUrl, formatPrice } from "@/lib/whatsapp";

type ProductCardProps = {
  product: Product;
  index: number;
};

export function ProductCard({ product, index }: ProductCardProps) {
  const whatsappUrl = buildWhatsAppUrl(product.name, product.price);

  return (
    <article
      className="animate-fade-up group flex flex-col"
      style={{ animationDelay: `${Math.min(index * 60, 360)}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--blush)]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        {product.tag ? (
          <span className="absolute top-3 left-3 bg-white/95 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-[var(--ink)] uppercase shadow-sm">
            {product.tag}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 pt-3">
        <p className="text-[11px] tracking-[0.16em] text-[var(--muted)] uppercase">
          {product.category}
        </p>
        <h3 className="font-display text-lg leading-snug text-[var(--ink)] sm:text-xl">
          {product.name}
        </h3>
        <p className="text-base font-medium text-[var(--rose-deep)]">
          {formatPrice(product.price)}
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-[var(--whatsapp)] px-3 py-2.5 text-center text-xs font-medium text-white transition hover:bg-[var(--whatsapp-hover)] hover:shadow-md active:scale-[0.98] sm:text-sm"
        >
          <MessageCircle className="size-3.5 shrink-0 sm:size-4" aria-hidden />
          Comprar pelo WhatsApp
        </a>
      </div>
    </article>
  );
}
