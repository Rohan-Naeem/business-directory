import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // Vercel production hosts -> official domain (keeps path + query).
      // First, so every URL on a Vercel host lands on the .com in ONE hop.
      // Exact host match only: preview deployments are not redirected,
      // and globalbizzhub.com requests never match, so no self-redirect.
      // permanent: true = HTTP 308.
      {
        source: "/:path*",
        has: [{ type: "host", value: "globalbizzhub-alpha.vercel.app" }],
        destination: "https://globalbizzhub.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "globalbizzhub.vercel.app" }],
        destination: "https://globalbizzhub.com/:path*",
        permanent: true,
      },
      // Old /directories/* URLs -> the new short URLs (Phase 1, 19 Nov 2026).
      // On the .com these go straight to the short URL in one hop; on a
      // Vercel host the host rules above fire first and preserve the path.
      // Redirects run before routing, so these also shadow the old
      // src/app/directories/* pages still on GitHub (snapshot push cannot
      // delete files — remove them via GitHub web UI later).
      {
        source: "/directories/:country/:city",
        destination: "https://globalbizzhub.com/:country/:city",
        statusCode: 301,
      },
      {
        source: "/directories/:country",
        destination: "https://globalbizzhub.com/:country",
        statusCode: 301,
      },
      {
        source: "/directories",
        destination: "https://globalbizzhub.com/",
        statusCode: 301,
      },
      // Short city URLs (e.g. /multan) never existed as routes;
      // the real pages live at /<country>/<city>.
      {
        source: "/faisalabad",
        destination: "https://globalbizzhub.com/pakistan/faisalabad",
        statusCode: 301,
      },
      {
        source: "/gujranwala",
        destination: "https://globalbizzhub.com/pakistan/gujranwala",
        statusCode: 301,
      },
      {
        source: "/hyderabad",
        destination: "https://globalbizzhub.com/pakistan/hyderabad",
        statusCode: 301,
      },
      {
        source: "/islamabad",
        destination: "https://globalbizzhub.com/pakistan/islamabad",
        statusCode: 301,
      },
      {
        source: "/karachi",
        destination: "https://globalbizzhub.com/pakistan/karachi",
        statusCode: 301,
      },
      {
        source: "/lahore",
        destination: "https://globalbizzhub.com/pakistan/lahore",
        statusCode: 301,
      },
      {
        source: "/multan",
        destination: "https://globalbizzhub.com/pakistan/multan",
        statusCode: 301,
      },
      {
        source: "/peshawar",
        destination: "https://globalbizzhub.com/pakistan/peshawar",
        statusCode: 301,
      },
      {
        source: "/rawalpindi",
        destination: "https://globalbizzhub.com/pakistan/rawalpindi",
        statusCode: 301,
      },
      {
        source: "/sialkot",
        destination: "https://globalbizzhub.com/pakistan/sialkot",
        statusCode: 301,
      },
      {
        source: "/sukkur",
        destination: "https://globalbizzhub.com/pakistan/sukkur",
        statusCode: 301,
      },
      {
        source: "/austin",
        destination: "https://globalbizzhub.com/usa/austin",
        statusCode: 301,
      },
      {
        source: "/buffalo",
        destination: "https://globalbizzhub.com/usa/buffalo",
        statusCode: 301,
      },
      {
        source: "/chicago",
        destination: "https://globalbizzhub.com/usa/chicago",
        statusCode: 301,
      },
      {
        source: "/dallas",
        destination: "https://globalbizzhub.com/usa/dallas",
        statusCode: 301,
      },
      {
        source: "/houston",
        destination: "https://globalbizzhub.com/usa/houston",
        statusCode: 301,
      },
      {
        source: "/los-angeles",
        destination: "https://globalbizzhub.com/usa/los-angeles",
        statusCode: 301,
      },
      {
        source: "/new-york-city",
        destination: "https://globalbizzhub.com/usa/new-york-city",
        statusCode: 301,
      },
      {
        source: "/san-diego",
        destination: "https://globalbizzhub.com/usa/san-diego",
        statusCode: 301,
      },
      {
        source: "/san-francisco",
        destination: "https://globalbizzhub.com/usa/san-francisco",
        statusCode: 301,
      },
      {
        source: "/seattle",
        destination: "https://globalbizzhub.com/usa/seattle",
        statusCode: 301,
      },
      {
        source: "/belfast",
        destination: "https://globalbizzhub.com/uk/belfast",
        statusCode: 301,
      },
      {
        source: "/birmingham",
        destination: "https://globalbizzhub.com/uk/birmingham",
        statusCode: 301,
      },
      {
        source: "/bristol",
        destination: "https://globalbizzhub.com/uk/bristol",
        statusCode: 301,
      },
      {
        source: "/cardiff",
        destination: "https://globalbizzhub.com/uk/cardiff",
        statusCode: 301,
      },
      {
        source: "/edinburgh",
        destination: "https://globalbizzhub.com/uk/edinburgh",
        statusCode: 301,
      },
      {
        source: "/glasgow",
        destination: "https://globalbizzhub.com/uk/glasgow",
        statusCode: 301,
      },
      {
        source: "/leeds",
        destination: "https://globalbizzhub.com/uk/leeds",
        statusCode: 301,
      },
      {
        source: "/london",
        destination: "https://globalbizzhub.com/uk/london",
        statusCode: 301,
      },
      {
        source: "/manchester",
        destination: "https://globalbizzhub.com/uk/manchester",
        statusCode: 301,
      },
      // Common short forms and near-misses.
      {
        source: "/new-york",
        destination: "https://globalbizzhub.com/usa/new-york-city",
        statusCode: 301,
      },
      {
        source: "/business",
        destination: "https://globalbizzhub.com/",
        statusCode: 301,
      },
      // Junk URL Google found once (/$) -> home.
      {
        source: "/$",
        destination: "https://globalbizzhub.com/",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
