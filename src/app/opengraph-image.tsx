import { ImageResponse } from "next/og";

export const alt =
  "Yousaf Abbas — Shopify & eBay E-commerce Specialist";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "linear-gradient(135deg, #0B1012, #1A2528)",
          color: "#F4EFE8",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 52,
              fontWeight: 700,
              color: "#E8845C",
            }}
          >
            YA.
          </div>

          <div
            style={{
              fontSize: 18,
              color: "#93A3A5",
              letterSpacing: 4,
            }}
          >
            DIGITAL PORTFOLIO
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: -3,
            }}
          >
            Yousaf Abbas.
          </div>

          <div
            style={{
              fontSize: 44,
              color: "#E8845C",
            }}
          >
            Shopify & eBay E-commerce Specialist
          </div>

          <div
            style={{
              fontSize: 25,
              color: "#93A3A5",
            }}
          >
            Shopify Storefronts. eBay Marketplace. E-commerce UX.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            borderTop: "1px solid #35484D",
            paddingTop: 24,
            fontSize: 18,
            color: "#E9D8B4",
            letterSpacing: 3,
          }}
        >
          DESIGN / DEVELOP / DELIVER
        </div>
      </div>
    ),
    size
  );
}
