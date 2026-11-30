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
      // Old /directories/* URLs -> the new short URLs (Phase 1, 19 Nov 2026).
      // First, so old-host /directories/* pages redirect in ONE hop to the
      // short URL (the host rule below would otherwise preserve the path).
      // Redirects run before routing, so these also shadow the old
      // src/app/directories/* pages still on GitHub (snapshot push cannot
      // delete files — remove them via GitHub web UI later).
      {
        source: "/directories/:country/:city",
        destination: "https://www.globalbizzhub.com/:country/:city",
        statusCode: 301,
      },
      {
        source: "/directories/:country",
        destination: "https://www.globalbizzhub.com/:country",
        statusCode: 301,
      },
      {
        source: "/directories",
        destination: "https://www.globalbizzhub.com/",
        statusCode: 301,
      },
      // Old host -> new domain (keeps any path).
      {
        source: "/:path*",
        has: [{ type: "host", value: "globalbizzhub.vercel.app" }],
        destination: "https://www.globalbizzhub.com/:path*",
        statusCode: 301,
      },
      // Short city URLs (e.g. /multan) never existed as routes;
      // the real pages live at /<country>/<city>.
      {
        source: "/faisalabad",
        destination: "https://www.globalbizzhub.com/pakistan/faisalabad",
        statusCode: 301,
      },
      {
        source: "/gujranwala",
        destination: "https://www.globalbizzhub.com/pakistan/gujranwala",
        statusCode: 301,
      },
      {
        source: "/hyderabad",
        destination: "https://www.globalbizzhub.com/pakistan/hyderabad",
        statusCode: 301,
      },
      {
        source: "/islamabad",
        destination: "https://www.globalbizzhub.com/pakistan/islamabad",
        statusCode: 301,
      },
      {
        source: "/karachi",
        destination: "https://www.globalbizzhub.com/pakistan/karachi",
        statusCode: 301,
      },
      {
        source: "/lahore",
        destination: "https://www.globalbizzhub.com/pakistan/lahore",
        statusCode: 301,
      },
      {
        source: "/multan",
        destination: "https://www.globalbizzhub.com/pakistan/multan",
        statusCode: 301,
      },
      {
        source: "/peshawar",
        destination: "https://www.globalbizzhub.com/pakistan/peshawar",
        statusCode: 301,
      },
      {
        source: "/rawalpindi",
        destination: "https://www.globalbizzhub.com/pakistan/rawalpindi",
        statusCode: 301,
      },
      {
        source: "/sialkot",
        destination: "https://www.globalbizzhub.com/pakistan/sialkot",
        statusCode: 301,
      },
      {
        source: "/sukkur",
        destination: "https://www.globalbizzhub.com/pakistan/sukkur",
        statusCode: 301,
      },
      {
        source: "/austin",
        destination: "https://www.globalbizzhub.com/usa/austin",
        statusCode: 301,
      },
      {
        source: "/buffalo",
        destination: "https://www.globalbizzhub.com/usa/buffalo",
        statusCode: 301,
      },
      {
        source: "/chicago",
        destination: "https://www.globalbizzhub.com/usa/chicago",
        statusCode: 301,
      },
      {
        source: "/dallas",
        destination: "https://www.globalbizzhub.com/usa/dallas",
        statusCode: 301,
      },
      {
        source: "/houston",
        destination: "https://www.globalbizzhub.com/usa/houston",
        statusCode: 301,
      },
      {
        source: "/los-angeles",
        destination: "https://www.globalbizzhub.com/usa/los-angeles",
        statusCode: 301,
      },
      {
        source: "/new-york-city",
        destination: "https://www.globalbizzhub.com/usa/new-york-city",
        statusCode: 301,
      },
      {
        source: "/san-diego",
        destination: "https://www.globalbizzhub.com/usa/san-diego",
        statusCode: 301,
      },
      {
        source: "/san-francisco",
        destination: "https://www.globalbizzhub.com/usa/san-francisco",
        statusCode: 301,
      },
      {
        source: "/seattle",
        destination: "https://www.globalbizzhub.com/usa/seattle",
        statusCode: 301,
      },
      {
        source: "/belfast",
        destination: "https://www.globalbizzhub.com/uk/belfast",
        statusCode: 301,
      },
      {
        source: "/birmingham",
        destination: "https://www.globalbizzhub.com/uk/birmingham",
        statusCode: 301,
      },
      {
        source: "/bristol",
        destination: "https://www.globalbizzhub.com/uk/bristol",
        statusCode: 301,
      },
      {
        source: "/cardiff",
        destination: "https://www.globalbizzhub.com/uk/cardiff",
        statusCode: 301,
      },
      {
        source: "/edinburgh",
        destination: "https://www.globalbizzhub.com/uk/edinburgh",
        statusCode: 301,
      },
      {
        source: "/glasgow",
        destination: "https://www.globalbizzhub.com/uk/glasgow",
        statusCode: 301,
      },
      {
        source: "/leeds",
        destination: "https://www.globalbizzhub.com/uk/leeds",
        statusCode: 301,
      },
      {
        source: "/london",
        destination: "https://www.globalbizzhub.com/uk/london",
        statusCode: 301,
      },
      {
        source: "/manchester",
        destination: "https://www.globalbizzhub.com/uk/manchester",
        statusCode: 301,
      },
      // Common short forms and near-misses.
      {
        source: "/new-york",
        destination: "https://www.globalbizzhub.com/usa/new-york-city",
        statusCode: 301,
      },
      {
        source: "/business",
        destination: "https://www.globalbizzhub.com/",
        statusCode: 301,
      },
      // Junk URL Google found once (/$) -> home.
      {
        source: "/$",
        destination: "https://www.globalbizzhub.com/",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
