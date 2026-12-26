import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	output: "export",
	trailingSlash: true,
	// GitHub Pages 배포 때 deploy.yml이 실제 사이트 주소의 하위 경로를 넣는다. 도메인을 연결한 사이트에서는 비어 있다.
	basePath: process.env.PAGES_BASE_PATH,
};

export default nextConfig;
