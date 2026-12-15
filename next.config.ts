import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85, 90, 95],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  /**
   * /reserve existed for months and was in the sitemap we just shipped, so
   * Google and anyone who bookmarked it still hold that URL. Deleting the
   * route without this would turn every one of those into a 404, which loses
   * whatever ranking the page had earned and strands real visitors.
   *
   * Permanent, because the page is not coming back: a 308 passes the page's
   * accumulated authority to the home page, a temporary redirect does not.
   */
  async redirects() {
    return [{ source: "/reserve", destination: "/", permanent: true }];
  },
};

export default nextConfig;
