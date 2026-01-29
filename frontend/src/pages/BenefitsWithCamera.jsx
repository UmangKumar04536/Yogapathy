import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBrain,
  FaChartLine,
  FaClock,
  FaUserCheck,
  FaRegSmile,
} from "react-icons/fa";

export default function BenefitsWithCamera() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraError, setCameraError] = useState("");

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false,
        });

        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        console.error("Camera error:", err);
        setCameraError(
          "Unable to access camera. Allow camera permission and close other apps using the camera."
        );
      }
    }

    startCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, []);

  const benefits = [
    { icon: FaBrain, title: "Mental Health", text: "Improve mental clarity and mood." },
    { icon: FaChartLine, title: "Productivity", text: "Build consistent habits and energy." },
    { icon: FaClock, title: "Focus", text: "Improve attention and mindfulness." },
    { icon: FaUserCheck, title: "Progress", text: "Track your growth session by session." },
    { icon: FaRegSmile, title: "Self-insight", text: "Understand your body and mind better." },
  ];

  return (
    <div style={styles.page}>
      <header style={styles.nav}>
        <Link to="/" style={styles.brandLink}>
          <div style={styles.brand}>Yogapathy</div>
        </Link>

        <nav style={styles.navLinks}>
          <Link to="/assessment" style={styles.link}>
            Assessment
          </Link>
          <Link to="/recommendation" style={styles.link}>
            Recommendations
          </Link>
          <Link to="/livecoaching" style={styles.link}>
            Live Coaching
          </Link>
        </nav>
      </header>

      <main style={styles.main}>
        <div style={styles.grid}>
          {/* Benefits */}
          <section style={styles.card}>
            <div style={styles.cardHeader}>
              <h2 style={styles.h2}>Benefits</h2>
              <span style={styles.badge}>Why it helps</span>
            </div>

            <div style={styles.benefitsList}>
              {benefits.map((b, idx) => {
                const Icon = b.icon;
                return (
                  <div key={idx} style={styles.benefitItem}>
                    <div style={styles.iconWrap}>
                      <Icon />
                    </div>
                    <div>
                      <div style={styles.benefitTitle}>{b.title}</div>
                      <div style={styles.benefitText}>{b.text}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={styles.ctaRow}>
              <Link to="/assessment" style={{ ...styles.button, ...styles.secondaryBtn }}>
                Start Assessment
              </Link>
              <Link to="/livecoaching" style={{ ...styles.button, ...styles.primaryBtn }}>
                Start Live Coaching
              </Link>
            </div>
          </section>

          {/* Camera */}
          <section style={styles.card}>
            <div style={styles.cardHeader}>
              <h2 style={styles.h2}>Camera</h2>
              <span style={styles.badge}>Preview</span>
            </div>

            <div style={styles.videoWrap}>
              {cameraError ? (
                <div style={styles.errorBox}>
                  <p style={styles.errorTitle}>Camera not available</p>
                  <p style={styles.errorText}>{cameraError}</p>
                  <ol style={styles.errorList}>
                    <li>Click camera icon near the address bar → Allow</li>
                    <li>Close Zoom/Teams/Camera app</li>
                    <li>Refresh the page</li>
                  </ol>
                </div>
              ) : (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  style={styles.video}
                />
              )}
            </div>

            <p style={styles.smallText}>
              Tip: We’re showing camera preview. Pose detection can be added later.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #ffffff 0%, #f6f7fb 100%)",
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
    color: "#111827",
  },
  nav: {
    height: 70,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
    borderBottom: "1px solid #e5e7eb",
    background: "#ffffffcc",
    backdropFilter: "blur(8px)",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  brand: { fontWeight: 800, letterSpacing: 0.2, fontSize: 18 },
  brandLink: { textDecoration: "none", color: "inherit" },
  navLinks: { display: "flex", gap: 12, alignItems: "center" },
  link: {
    textDecoration: "none",
    color: "#111827",
    padding: "8px 12px",
    borderRadius: 10,
  },

  main: { padding: "18px 20px", maxWidth: 1100, margin: "0 auto" },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 14,
  },

  card: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 16,
    padding: 16,
    boxShadow: "0 6px 20px rgba(17,24,39,0.06)",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  h2: { margin: 0, fontSize: 18 },
  badge: {
    fontSize: 12,
    fontWeight: 900,
    padding: "6px 10px",
    borderRadius: 999,
    background: "#111827",
    color: "#fff",
  },

  benefitsList: { display: "grid", gap: 10, marginTop: 6 },
  benefitItem: {
    display: "flex",
    gap: 12,
    alignItems: "center",
    padding: 12,
    borderRadius: 14,
    border: "1px solid #e5e7eb",
    background: "#fafafa",
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    display: "grid",
    placeItems: "center",
    background: "#111827",
    color: "#fff",
    fontSize: 18,
    flex: "0 0 auto",
  },
  benefitTitle: { fontWeight: 900, fontSize: 14, marginBottom: 2 },
  benefitText: { color: "#4b5563", fontSize: 13 },

  ctaRow: { display: "flex", gap: 12, marginTop: 14, flexWrap: "wrap" },
  button: {
    textDecoration: "none",
    padding: "12px 16px",
    borderRadius: 12,
    fontWeight: 900,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtn: { background: "#111827", color: "#fff" },
  secondaryBtn: { background: "#fff", color: "#111827", border: "1px solid #e5e7eb" },

  videoWrap: {
    borderRadius: 14,
    overflow: "hidden",
    border: "1px solid #e5e7eb",
    background: "#0b1220",
    minHeight: 320,
    display: "grid",
    placeItems: "center",
  },
  video: {
    width: "100%",
    height: 340,
    objectFit: "cover",
    display: "block",
  },

  errorBox: { padding: 14, color: "#fff" },
  errorTitle: { margin: 0, fontSize: 16, fontWeight: 900, color: "#fecaca" },
  errorText: { margin: "8px 0 10px", color: "#e5e7eb" },
  errorList: { margin: 0, paddingLeft: 18, color: "#e5e7eb", fontSize: 13 },

  smallText: { margin: "10px 0 0", fontSize: 12, color: "#6b7280" },
};
