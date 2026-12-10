import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { shareImage } from "@/lib/seo";
import { pages } from "@/lib/site";

// Picture shown when a page link is shared (LinkedIn, WhatsApp, email). Built once at deploy time.
export const alt = shareImage.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [logo, font] = await Promise.all([
    readFile(join(process.cwd(), "public/m4n-logo.svg"), "utf8"),
    readFile(join(process.cwd(), "src/assets/Poppins-Bold.ttf")),
  ]);
  // Drop the XML header and embedded metadata so the logo is a plain SVG.
  const cleanLogo = logo.replace(/<\?xml[^>]*\?>/, "").replace(/<metadata>[\s\S]*?<\/metadata>/, "");
  const logoSrc = `data:image/svg+xml;base64,${Buffer.from(cleanLogo).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#312320",
          color: "#FFFFFF",
          fontFamily: "Poppins",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img src={logoSrc} width={252} height={120} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1, letterSpacing: -3 }}>Good for business.</div>
          <div style={{ fontSize: 84, lineHeight: 1, letterSpacing: -3, color: "#F4624B" }}>
            Great for people.
          </div>
          <div style={{ marginTop: 36, fontSize: 28, color: "#E6E4E1", maxWidth: 900 }}>
            {pages.home.description}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Poppins", data: font, weight: 700, style: "normal" }] },
  );
}
