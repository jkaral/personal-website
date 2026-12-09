/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/resume.pdf", destination: "/Yianni_Karakoulas_Resume.pdf", permanent: false }];
  },
};
export default nextConfig;
