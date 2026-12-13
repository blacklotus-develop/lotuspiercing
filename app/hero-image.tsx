// Hlavní fotografie na úvodní stránce: jeden statický snímek (bez karuselu).
// Originál je uložen v assets-src/hero-ear-original.png, na webu se načítá WebP.
export default function HeroImage({ alt }: { alt: string }) {
  return <img
    className="hero-image"
    src="/assets/hero-ear.webp"
    srcSet="/assets/hero-ear-960.webp 960w, /assets/hero-ear.webp 1672w"
    sizes="100vw"
    width={1672}
    height={941}
    alt={alt}
    loading="eager"
    fetchPriority="high"
    decoding="async"
  />;
}
