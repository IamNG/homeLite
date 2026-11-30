import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "www.thehomelite.com" }], destination: "https://thehomelite.com/:path*", permanent: true },
      { source: "/homelite-torch.php", destination: "/categories/rechargeable-torches", permanent: true },
      { source: "/rechargeable-torch.php", destination: "/categories/rechargeable-torches", permanent: true },
      { source: "/led-torch.php", destination: "/categories/rechargeable-torches", permanent: true },
      { source: "/kisan-torch.php", destination: "/categories/rechargeable-torches", permanent: true },
      { source: "/ceiling-fan.php", destination: "/categories/ceiling-fans", permanent: true },
      { source: "/pedestal-fan.php", destination: "/categories/pedestal-fans", permanent: true },
      { source: "/all-purpose-fan.php", destination: "/categories/all-purpose-fans", permanent: true },
      { source: "/cooler-pump.php", destination: "/categories/cooler-pumps", permanent: true },
      { source: "/about.php", destination: "/about", permanent: true },
      { source: "/contact.php", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
