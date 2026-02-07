import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  reactCompiler: true,
  typescript: {
    ignoreBuildErrors: true,
  } // use @typescript/native-preview (tsgo) for type checking
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
