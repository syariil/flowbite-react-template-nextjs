import withFlowbiteReact from "flowbite-react/plugin/nextjs";
import withPWA from "next-pwa";

const nextConfig = {
  reactStrictMode: true,
};

const pwaConfig = withPWA({
  dest: "public/checker",
  register: false,
  skipWaiting: true,
  clientsClaim: true,
  scope: "/checker/",
  sw: "checker-sw.js",
  disable: process.env.NODE_ENV === "development",
  buildExcludes: [/app-build-manifest\.json$/],
  runtimeCaching: [
    {
      urlPattern: ({ request }) => request.mode === "navigate",
      handler: "NetworkFirst",
      options: {
        cacheName: "checker-pages",
        networkTimeoutSeconds: 3,
      },
    },
    {
      urlPattern: /^\/checker\/.*/,
      handler: "StaleWhileRevalidate",
      options: {
        cacheName: "checker-assets",
      },
    },
  ],
});

export default withFlowbiteReact(pwaConfig(nextConfig));
