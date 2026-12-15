/** @type {import('next').NextConfig} */
const nextConfig = {
  // České stránky mají od 12/2026 české adresy. Staré adresy trvale přesměrujeme (301/308),
  // aby fungovaly staré odkazy i záložky.
  async redirects() {
    return [
      { source: "/care", destination: "/pece", permanent: true },
      { source: "/contact", destination: "/kontakt", permanent: true },
      { source: "/booking", destination: "/rezervace", permanent: true },
      { source: "/gift-card", destination: "/darkovy-poukaz", permanent: true },
      { source: "/journal", destination: "/clanky", permanent: true },
      { source: "/journal/:article", destination: "/clanky/:article", permanent: true },
    ];
  },
};

export default nextConfig;
