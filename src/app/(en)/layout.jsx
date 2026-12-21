import RootShell, { rootMetadata } from "@/site/RootShell";

export const metadata = rootMetadata;

export default function EnRootLayout({ children }) {
  return <RootShell lang="en">{children}</RootShell>;
}
