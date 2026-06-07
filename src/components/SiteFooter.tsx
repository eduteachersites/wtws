import React from "react";

export default function SiteFooter() {
  return (
    <footer
      style={{
        backgroundColor: "#000000",
        padding: "40px 24px 32px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        fontFamily: "'Space Grotesk', sans-serif",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Tagline */}
      <p
        style={{
          textAlign: "center",
          fontSize: "14px",
          color: "#ffffff",
          margin: 0,
        }}
      >
        Made with <span style={{ color: "#ef4444" }}>♥</span> in Montague, PEI
      </p>

      {/* Branding block */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "4px",
        }}
      >
        <span
          style={{
            fontFamily: "'Bricolage Grotesque', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(2rem, 5vw, 3rem)",
            letterSpacing: "-0.02em",
            color: "#ffffff",
            lineHeight: 1,
          }}
        >
          Nejo Apps
        </span>
        <span
          style={{
            fontSize: "12px",
            color: "#aaaaaa",
            textTransform: "uppercase",
            letterSpacing: "0.18em",
          }}
        >
          from Nejo Studios
        </span>
      </div>

      {/* Bottom bar — 3-column grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          alignItems: "center",
          paddingTop: "16px",
          borderTop: "1px solid #333333",
          gap: "8px",
        }}
      >
        {/* Left: Copyright */}
        <p
          style={{
            textAlign: "left",
            fontSize: "13px",
            color: "#aaaaaa",
            margin: 0,
          }}
        >
          © 2026{" "}
          <a
            href="https://nejostudios.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#aaaaaa", textDecoration: "underline" }}
            onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "#ffffff")}
            onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "#aaaaaa")}
          >
            Nejo Studios
          </a>
          . All rights reserved.
        </p>

        {/* Center: Local Storage App */}
        <p
          style={{
            textAlign: "center",
            fontSize: "13px",
            color: "#aaaaaa",
            margin: 0,
          }}
        >
          This is a{" "}
          <a
            href="https://localstorageapps.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#aaaaaa", textDecoration: "underline" }}
            onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "#ffffff")}
            onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "#aaaaaa")}
          >
            Local Storage App
          </a>
          .
        </p>

        {/* Right: Privacy & Terms */}
        <div style={{ display: "flex", gap: "16px", justifyContent: "flex-end" }}>
          <a
            href="#/privacy"
            style={{
              fontSize: "13px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#ffffff",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "#aaaaaa")}
            onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "#ffffff")}
          >
            Privacy
          </a>
          <a
            href="#/terms"
            style={{
              fontSize: "13px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#ffffff",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "#aaaaaa")}
            onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "#ffffff")}
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
