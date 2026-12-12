import redirects from "./src/site/redirects.json" with { type: "json" };

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const configuredKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
const allowedDevOrigins = process.env.NEXT_DEV_ALLOWED_ORIGINS
  ?.split(",")
  .map(host => host.trim())
  .filter(Boolean);

function publicSupabaseKey(key) {
  if (!key) return "";
  if (key.startsWith("sb_publishable_")) return key;

  try {
    const payload = JSON.parse(Buffer.from(key.split(".")[1], "base64url").toString());
    if (payload.role === "anon") return key;
  } catch {
    // Reject malformed keys along with private Supabase keys.
  }
  throw new Error("Configure a Supabase anon or publishable key for blog comments.");
}

/** @type {import('next').NextConfig} */
const config = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  allowedDevOrigins: process.env.NODE_ENV === "development" ? allowedDevOrigins : undefined,
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  images: {
    deviceSizes: [384, 480, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [32, 48, 64, 96, 128, 256],
    qualities: [60, 75],
    // Image IDs are stable; replace/version the source URL when artwork changes.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi_webp/**", search: "" },
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**", search: "" },
      {
        protocol: "https",
        hostname: "imagedelivery.net",
        pathname: "/7jVKF8FS0aEmjeSSRZqLyA/**",
        search: "",
      },
    ],
  },
  output: process.env.NEXT_STANDALONE === "1" ? "standalone" : undefined,
  env: {
    NEXT_PUBLIC_SUPABASE_URL: supabaseUrl || "",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: publicSupabaseKey(configuredKey),
  },
  async redirects() {
    return Object.entries(redirects).map(([path, destination]) => ({
      source: encodeURI(path).replace(/\/$/, "").replace(/[\\:*+?(){}[\]]/g, "\\$&"),
      destination: encodeURI(destination),
      permanent: true,
    }));
  },
};

export default config;
