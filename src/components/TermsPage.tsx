import React from "react";
import SiteFooter from "./SiteFooter";

export default function TermsPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        fontFamily: "'Space Grotesk', sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          flex: 1,
          maxWidth: "800px",
          margin: "0 auto",
          padding: "60px 24px",
          width: "100%",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: "48px" }}>
          <p
            style={{
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              color: "#888888",
              marginBottom: "12px",
            }}
          >
            Legal
          </p>
          <h1
            style={{
              fontFamily: "'Bricolage Grotesque', 'Arial Black', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2rem, 5vw, 3rem)",
              letterSpacing: "-0.02em",
              color: "#000000",
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            Terms of Use
          </h1>
          <p style={{ color: "#666666", marginTop: "12px", fontSize: "14px" }}>
            Last updated: June 2025
          </p>
        </div>

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "32px",
            color: "#333333",
            fontSize: "15px",
            lineHeight: 1.75,
          }}
        >
          <section>
            <h2
              style={{
                fontWeight: 700,
                fontSize: "18px",
                color: "#000000",
                marginBottom: "10px",
              }}
            >
              About This App
            </h2>
            <p>
              <strong>Whole Teacher Whole Student</strong> is a product of{" "}
              <a
                href="https://nejostudios.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#000000", fontWeight: 700 }}
              >
                Nejo Studios
              </a>
              . It is a free tool designed to help teachers organize lesson
              planning, student information, wellness reflections, and more — all
              entirely within your own browser.
            </p>
          </section>

          <section>
            <h2
              style={{
                fontWeight: 700,
                fontSize: "18px",
                color: "#000000",
                marginBottom: "10px",
              }}
            >
              Local Storage Only
            </h2>
            <p>
              This app stores all data exclusively in your browser's local
              storage. We do not collect, transmit, or store any of your data on
              our servers. Your information never leaves your device. This means:
            </p>
            <ul style={{ paddingLeft: "20px", marginTop: "10px" }}>
              <li>No account creation is required.</li>
              <li>No data is sent to any external server.</li>
              <li>
                Clearing your browser data will erase all app data permanently.
              </li>
              <li>
                Your data is not backed up by us — we recommend using the Data
                Management export feature regularly.
              </li>
            </ul>
          </section>

          <section>
            <h2
              style={{
                fontWeight: 700,
                fontSize: "18px",
                color: "#000000",
                marginBottom: "10px",
              }}
            >
              Acceptable Use
            </h2>
            <p>
              This app is intended for personal and professional use by
              educators. You agree not to use it for any unlawful purpose. You
              are solely responsible for the content you enter and store within
              the application.
            </p>
          </section>

          <section>
            <h2
              style={{
                fontWeight: 700,
                fontSize: "18px",
                color: "#000000",
                marginBottom: "10px",
              }}
            >
              No Warranty
            </h2>
            <p>
              This app is provided "as is" without any warranties of any kind.
              Nejo Studios makes no guarantees about the availability,
              reliability, or accuracy of the application. We are not liable for
              any loss of data or damages arising from your use of the app.
            </p>
          </section>

          <section>
            <h2
              style={{
                fontWeight: 700,
                fontSize: "18px",
                color: "#000000",
                marginBottom: "10px",
              }}
            >
              Intellectual Property
            </h2>
            <p>
              The design, branding, and code of Whole Teacher Whole Student are
              the property of Nejo Studios. You may not reproduce or redistribute
              any part of the application without written permission.
            </p>
          </section>

          <section>
            <h2
              style={{
                fontWeight: 700,
                fontSize: "18px",
                color: "#000000",
                marginBottom: "10px",
              }}
            >
              Changes to These Terms
            </h2>
            <p>
              We may update these terms from time to time. Continued use of the
              app after changes are posted constitutes your acceptance of the
              updated terms.
            </p>
          </section>

          <section>
            <h2
              style={{
                fontWeight: 700,
                fontSize: "18px",
                color: "#000000",
                marginBottom: "10px",
              }}
            >
              Contact
            </h2>
            <p>
              Questions? Reach us at{" "}
              <a
                href="https://nejostudios.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#000000", fontWeight: 700 }}
              >
                nejostudios.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
