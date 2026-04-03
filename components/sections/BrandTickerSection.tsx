"use client";
import { BRANDS_ROW1, BRANDS_ROW2 } from "@/lib/data";
import RevealWrapper from "@/components/RevealWrapper";

const BRAND_ICONS: Record<string, string> = {
  "Lee Kum Kee": "🇭🇰", "Figaro": "🇪🇸", "La Valle": "🇮🇹", "Cirio": "🇮🇹",
  "Molino Pagani": "🇮🇹", "Forno Bonomi": "🇮🇹", "Urbani Truffles": "🇮🇹",
  "Freshos": "🇮🇳", "Nestlé": "🇨🇭", "Twinings": "🇬🇧", "Davidoff": "🇨🇭",
  "Gallo": "🇪🇸", "Triple Elephant": "🇹🇭", "Yokoso": "🇮🇳", "Ewald Gelatine": "🇩🇪",
  "Olymp": "🇬🇷", "Sriraja Panich": "🇹🇭", "Splenda": "🇺🇸", "Kewpie": "🇯🇵",
  "Barbera Oleifici": "🇮🇹", "Frantoia Fattoria": "🇮🇹", "Primagoccia": "🇮🇹",
};

function BrandRow({ brands, dir, speed }: { brands: string[]; dir: "left" | "right"; speed: number }) {
  // Triple the brands for a seamless infinite loop
  const items = [...brands, ...brands, ...brands];

  return (
    <div
      className="relative overflow-hidden py-1"
      style={{ mask: "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)" }}
    >
      <div
        className="flex whitespace-nowrap"
        style={{
          animation: `${dir === "left" ? "tick-l" : "tick-r"} ${speed}s linear infinite`,
          willChange: "transform",
        }}
      >
        {items.map((brand, i) => (
          <div
            key={i}
            className="flex items-center gap-2.5 flex-shrink-0 mx-7"
          >
            {/* Brand pill */}
            <div
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-full"
              style={{
                background: "rgba(61,10,10,0.04)",
                border: "1px solid rgba(61,10,10,0.08)",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = "rgba(74,124,47,0.08)";
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(74,124,47,0.25)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(74,124,47,0.15)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = "rgba(61,10,10,0.04)";
                (e.currentTarget as HTMLElement).style.border = "1px solid rgba(61,10,10,0.08)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <span style={{ fontSize: "1rem", lineHeight: 1 }}>{BRAND_ICONS[brand] || "🌍"}</span>
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  fontSize: "0.92rem",
                  color: "#3D0A0A",
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                }}
              >
                {brand}
              </span>
            </div>

            {/* Separator diamond */}
            <span style={{ color: "#C9A84C", fontSize: "0.6rem", opacity: 0.5, flexShrink: 0 }}>◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BrandTickerSection() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      {/* Header */}
      <div className="max-w-[1180px] mx-auto px-6 mb-12">
        <RevealWrapper className="text-center">
          <p className="text-[11.5px] font-bold tracking-[0.22em] uppercase text-mrk-green mb-3">Our Portfolio</p>
          <h2 className="font-playfair text-[clamp(1.9rem,3.8vw,2.9rem)] font-black text-mrk-maroon leading-[1.15]">
            500+ International Brands,<br />One Trusted Partner
          </h2>
          <p className="font-crimson text-[1.05rem] text-mrk-gray mt-3 max-w-lg mx-auto leading-[1.7]">
            All products are authentic imports from their country of origin.
          </p>
        </RevealWrapper>
      </div>

      {/* Subtle background accent */}
      <div className="relative">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(180deg, transparent 0%, rgba(234,243,224,0.3) 50%, transparent 100%)" }}
        />

        <div className="space-y-4 py-4">
          <BrandRow brands={BRANDS_ROW1} dir="left"  speed={30} />
          <BrandRow brands={BRANDS_ROW2} dir="right" speed={36} />
        </div>
      </div>

      {/* Bottom CTA */}
      <RevealWrapper className="text-center mt-10 px-6">
        <a
          href="/products/brands"
          className="inline-flex items-center gap-2 text-mrk-green font-semibold text-[0.9rem] no-underline hover:gap-4 transition-all duration-200"
          style={{ borderBottom: "1.5px solid rgba(74,124,47,0.3)", paddingBottom: "2px" }}
        >
          Explore All 22 Brand Partners
          <span>→</span>
        </a>
      </RevealWrapper>
    </section>
  );
}
