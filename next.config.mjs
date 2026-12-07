/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  experimental: {
    // '장례 정보' 글(content/guide/*.md)이 배포 서버에도 함께 포함되도록 합니다.
    outputFileTracingIncludes: {
      "/guide": ["./content/guide/**/*"],
      "/guide/[slug]": ["./content/guide/**/*"],
      "/sitemap.xml": ["./content/guide/**/*"],
    },
    serverActions: {
      // 어드민 배너 이미지 업로드(Server Action)를 위해 기본 1MB 제한을 상향합니다.
      bodySizeLimit: "10mb",
    },
  },
};

export default nextConfig;
