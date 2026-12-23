import fs from "node:fs";
import path from "node:path";
import Script from "next/script";

const html = fs.readFileSync(path.join(process.cwd(), "app/landing.html"), "utf8");

export default function Home() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Script src="/liste.js" strategy="afterInteractive" />
    </>
  );
}
