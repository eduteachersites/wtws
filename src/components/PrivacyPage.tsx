import React from "react";

export default function PrivacyPage() {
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
            Privacy Policy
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
              The Short Version
            </h2>
            <p>
              <strong>We don't collect any of your data. Full stop.</strong>{" "}
              Whole Teacher Whole Student is a fully local, browser-based
              application. Everything you enter stays on your device.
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
              What We Don't Collect
            </h2>
            <ul style={{ paddingLeft: "20px" }}>
              <li>No names, email addresses, or personal information.</li>
              <li>No student data, lesson plans, or notes.</li>
              <li>No usage analytics or tracking.</li>
              <li>No cookies beyond what your browser itself may set.</li>
              <li>No IP addresses or device identifiers.</li>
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
              How Your Data Is Stored
            </h2>
            <p>
              All data entered into this app is stored in your browser's{" "}
              <strong>localStorage</strong>. This storage is local to your
              browser on your device. It is:
            </p>
            <ul style={{ paddingLeft: "20px", marginTop: "10px" }}>
              <li>Never transmitted to any server.</li>
              <li>Never accessible to Nejo Studios or any third party.</li>
              <li>
                Deleted permanently if you clear your browser's site data.
              </li>
            </ul>
            <p style={{ marginTop: "12px" }}>
              We strongly recommend using the built-in{" "}
              <strong>Data Management</strong> export feature to regularly back
              up your data to a local JSON file.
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
              Third-Party Services
            </h2>
            <p>
              This app does not integrate with any third-party analytics,
              advertising, or data platforms. There are no trackers, pixels, or
              external scripts that collect your data.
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
              Children's Privacy
            </h2>
            <p>
              This app is designed for use by teachers. While teachers may enter
              information about their students, no student data is ever
              transmitted or stored anywhere other than the teacher's own
              computer.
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
              Changes to This Policy
            </h2>
            <p>
              If we ever change this policy, we will update the "Last updated"
              date above. Since we collect no data, changes are unlikely to
              affect your privacy in any meaningful way.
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
              Questions about this privacy policy? Visit us at{" "}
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
