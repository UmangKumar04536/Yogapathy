import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function LiveCoaching() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraError, setCameraError] = useState("");
  const [sessionNotes, setSessionNotes] = useState("");

  useEffect(() => {
    async function startCamera() {
      try {
        // Use video only for smoother permission flow
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false,
        });

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera error:", err);
        setCameraError(
          "Unable to access camera. Allow camera permission and close other apps using the camera."
        );
      }
    }

    startCamera();

    return () => {
      // Stop tracks safely
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, []);

  function handleSaveNotes() {
    // TEMP: Later you can send this to backend/localStorage
    console.log("Session Notes:", sessionNotes);
    alert("Notes saved!");
    setSessionNotes("");
  }

  const poses = Array.from({ length: 12 }, (_, i) => ({
    name: `Pose ${i + 1}`,
    // placeholder images (replace with your own later)
    src: `https://via.placeholder.com/300x180?text=Pose+${i + 1}`,
  }));

  return (
    <div style={styles.page}>
      <header style={styles.nav}>
        <Link to="/" style={styles.brandLink}>
          <div style={styles.brand}>Yogapathy</div>
        </Link>

        <nav style={styles.navLinks}>
          <Link to="/recommendation" style={styles.link}>
            Recommendations
          </Link>
          <Link to="/feedback" style={styles.link}>
            Feedback
          </Link>
        </nav>
      </header>

      <main style={styles.main}>
        <div style={styles.topGrid}>
          {/* Video Card */}
          <section style={styles.card}>
            <div style={styles.cardHeader}>
              <h2 style={styles.h2}>Live Coaching</h2>
              <span style={styles.badge}>Camera</span>
            </div>

            <div style={styles.videoWrap}>
              {cameraError ? (
                <div style={styles.errorBox}>
                  <p style={styles.errorTitle}>Camera not available</p>
                  <p style={styles.errorText}>{cameraError}</p>
                  <ol style={styles.errorList}>
                    <li>Click the camera icon near the browser address bar → Allow</li>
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

            <div style={styles.sessionInfo}>
              <div style={styles.infoRow}>
                <span style={styles.infoKey}>Coach</span>
                <span style={styles.infoVal}>AI Assistant</span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.infoKey}>Duration</span>
                <span style={styles.infoVal}>30 min</span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.infoKey}>Focus</span>
                <span style={styles.infoVal}>Mindfulness & Form</span>
              </div>
            </div>
          </section>

          {/* Notes Card */}
          <section style={styles.card}>
            <div style={styles.cardHeader}>
              <h2 style={styles.h2}>Your Notes</h2>
              <span style={styles.badge}>Session</span>
            </div>

            <textarea
              value={sessionNotes}
              onChange={(e) => setSessionNotes(e.target.value)}
              placeholder="Write your notes here..."
              rows={10}
              style={styles.textarea}
            />

            <button
              type="button"
              onClick={handleSaveNotes}
              style={{ ...styles.button, ...styles.primaryBtn }}
              disabled={!sessionNotes.trim()}
              title={!sessionNotes.trim() ? "Write something first" : "Save notes"}
            >
              Save Notes
            </button>

            <p style={styles.smallText}>
              Tip: Later we can auto-save notes to <b>localStorage</b> or your backend.
            </p>
          </section>
        </div>

        {/* Poses */}
        <section style={{ ...styles.card, marginTop: 18 }}>
          <div style={styles.cardHeader}>
            <h2 style={styles.h2}>Poses List</h2>
            <span style={styles.badge}>{poses.length} items</span>
          </div>

          <div style={styles.poseGrid}>
            {poses.map((pose, idx) => (
              <div key={idx} style={styles.poseCard}>
                <img src={pose.src} alt={pose.name} style={styles.poseImg} />
                <div style={styles.poseName}>{pose.name}</div>
              </div>
            ))}
          </div>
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

  topGrid: {
    display: "grid",
    gridTemplateColumns: "1.5fr 1fr",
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
    fontWeight: 800,
    padding: "6px 10px",
    borderRadius: 999,
    background: "#111827",
    color: "#fff",
  },

  videoWrap: {
    borderRadius: 14,
    overflow: "hidden",
    border: "1px solid #e5e7eb",
    background: "#0b1220",
  },
  video: {
    width: "100%",
    height: 360,
    objectFit: "cover",
    display: "block",
  },

  errorBox: { padding: 14, color: "#fff" },
  errorTitle: { margin: 0, fontSize: 16, fontWeight: 900, color: "#fecaca" },
  errorText: { margin: "8px 0 10px", color: "#e5e7eb" },
  errorList: { margin: 0, paddingLeft: 18, color: "#e5e7eb", fontSize: 13 },

  sessionInfo: {
    marginTop: 12,
    borderTop: "1px solid #e5e7eb",
    paddingTop: 12,
    display: "grid",
    gap: 8,
  },
  infoRow: { display: "flex", justifyContent: "space-between", gap: 10 },
  infoKey: { color: "#6b7280", fontSize: 13, fontWeight: 700 },
  infoVal: { color: "#111827", fontSize: 13, fontWeight: 800 },

  textarea: {
    width: "100%",
    resize: "vertical",
    padding: 12,
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    outline: "none",
    fontSize: 14,
    minHeight: 180,
  },

  button: {
    marginTop: 10,
    padding: "12px 14px",
    borderRadius: 12,
    fontWeight: 900,
    border: "none",
    cursor: "pointer",
  },
  primaryBtn: { background: "#111827", color: "#fff" },

  smallText: { margin: "10px 0 0", fontSize: 12, color: "#6b7280" },

  poseGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 12,
  },
  poseCard: {
    border: "1px solid #e5e7eb",
    borderRadius: 14,
    overflow: "hidden",
    background: "#fff",
  },
  poseImg: { width: "100%", height: 120, objectFit: "cover", display: "block" },
  poseName: { padding: 10, fontWeight: 900, fontSize: 13, color: "#111827" },
};
