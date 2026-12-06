/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The preview smoke gate resolves the dev branch alias and needs proof that
  // it serves the commit under test (Vercel posts no GitHub Deployments here).
  async headers() {
    const sha = process.env.VERCEL_GIT_COMMIT_SHA;
    if (!sha) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Deployment-Commit", value: sha }] }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
        pathname: "/**",
      },
    ],
  },

  serverExternalPackages: [
    "pdf-parse",
    "@napi-rs/canvas",
    "puppeteer",
    "@sparticuz/chromium",
    "@kenjiuno/msgreader",
  ],
  // pdfjs polyfills DOMMatrix from this native package. The require is dynamic,
  // so the Linux binary has to be traced explicitly or Vercel omits it.
  // @sparticuz/chromium is externalized, and executablePath() reads bin/*.br
  // at runtime. Without this include, Vercel drops the pack and *ToPdf 500s.
  outputFileTracingIncludes: {
    "/api/convertPdfToText": [
      "./node_modules/@napi-rs/canvas/**/*",
      "./node_modules/@napi-rs/canvas-linux-x64-gnu/**/*",
    ],
    "/documents": [
      "./node_modules/@napi-rs/canvas/**/*",
      "./node_modules/@napi-rs/canvas-linux-x64-gnu/**/*",
    ],
    "/api/convertDocxToPdf": [
      "./node_modules/@sparticuz/chromium/bin/**/*",
    ],
    "/api/convertEmlToPdf": [
      "./node_modules/@sparticuz/chromium/bin/**/*",
    ],
    "/api/convertImageToPdf": [
      "./node_modules/@sparticuz/chromium/bin/**/*",
    ],
    "/api/convertMsgToPdf": [
      "./node_modules/@sparticuz/chromium/bin/**/*",
    ],
  },
};

export default nextConfig;
