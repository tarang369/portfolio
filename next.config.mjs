const nextConfig = {
  reactStrictMode: true,
  ...(process.env.npm_lifecycle_event === "build:pages" && {
    output: "export",
    images: { unoptimized: true },
  }),
};

export default nextConfig;
