import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div style={styles.page}>
      <header style={styles.nav}>
        <div style={styles.brand}>Yogapathy</div>
        <nav style={styles.navLinks}>
          <Link to="/login" style={styles.link}>
            Login
          </Link>
          <Link to="/register" style={{ ...styles.link, ...styles.primary }}>
            Get Started
          </Link>
        </nav>
      </header>

      <main style={styles.main}>
        <section style={styles.hero}>
          <h1 style={styles.h1}>Personalized Yoga. Better Habits. Real Progress.</h1>
          <p style={styles.p}>
            Take a quick assessment, get recommended poses, and track your improvement.
          </p>

          <div style={styles.ctaRow}>
            <Link to="/assessment" style={{ ...styles.button, ...styles.primaryBtn }}>
              Start Assessment
            </Link>
            <Link to="/recommendation" style={{ ...styles.button, ...styles.secondaryBtn }}>
              View Recommendations
            </Link>
          </div>

          <div style={styles.cards}>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Assessment</h3>
              <p style={styles.cardText}>Answer a few questions and set your goal.</p>
            </div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Recommendations</h3>
              <p style={styles.cardText}>Get pose suggestions based on your inputs.</p>
            </div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Live Coaching</h3>
              <p style={styles.cardText}>Practice with guidance and track progress.</p>
            </div>
          </div>
        </section>

        <section style={styles.footer}>
          <p style={styles.footerText}>
            Ready to begin?{" "}
            <Link to="/register" style={styles.footerLink}>
              Create an account
            </Link>
            .
          </p>
        </section>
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
  },
  brand: { fontWeight: 800, letterSpacing: 0.2, fontSize: 18 },
  navLinks: { display: "flex", gap: 12, alignItems: "center" },
  link: {
    textDecoration: "none",
    color: "#111827",
    padding: "8px 12px",
    borderRadius: 10,
  },
  primary: { background: "#111827", color: "#fff" },

  main: { padding: "28px 20px", maxWidth: 1000, margin: "0 auto" },
  hero: { padding: "30px 0" },
  h1: { fontSize: 40, lineHeight: 1.1, margin: 0, maxWidth: 780 },
  p: { marginTop: 14, fontSize: 16, color: "#374151", maxWidth: 620 },

  ctaRow: { display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap" },
  button: {
    textDecoration: "none",
    padding: "12px 16px",
    borderRadius: 12,
    fontWeight: 700,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtn: { background: "#111827", color: "#fff" },
  secondaryBtn: { background: "#fff", color: "#111827", border: "1px solid #e5e7eb" },

  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 14,
    marginTop: 24,
  },
  card: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 16,
    padding: 16,
    boxShadow: "0 6px 20px rgba(17,24,39,0.06)",
  },
  cardTitle: { margin: 0, fontSize: 16 },
  cardText: { margin: "8px 0 0", color: "#4b5563", fontSize: 14 },

  footer: { marginTop: 36, paddingTop: 18, borderTop: "1px solid #e5e7eb" },
  footerText: { margin: 0, color: "#4b5563" },
  footerLink: { color: "#111827", fontWeight: 700, textDecoration: "none" },
};
