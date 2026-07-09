import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function About() {
  const auth = localStorage.getItem("inotebook_tocken");
  const navigation = useNavigate();

  useEffect(() => {
    if (!auth) {
      navigation("/login");
    }
  }, [auth, navigation]);

  const features = [
    "Create and organize notes in one place",
    "Secure your ideas with account-based access",
    "Manage your notes quickly from any device",
  ];

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <p style={styles.eyebrow}>About iNoteBook</p>
        <h1 style={styles.title}>Capture ideas effortlessly.</h1>
        <p style={styles.description}>
          iNoteBook is a simple and modern notes app designed to help you keep your thoughts,
          plans, and reminders organized in a clean and secure space.
        </p>

        <div style={styles.grid}>
          <div style={styles.box}>
            <h3 style={styles.boxTitle}>Why it exists</h3>
            <p style={styles.boxText}>
              Built for fast note-taking, iNoteBook makes it easy to save important information
              without the clutter of heavier productivity tools.
            </p>
          </div>

          <div style={styles.box}>
            <h3 style={styles.boxTitle}>What you can do</h3>
            <ul style={styles.list}>
              {features.map((feature) => (
                <li key={feature} style={styles.listItem}>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "80vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    background: "linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)",
  },
  card: {
    width: "100%",
    maxWidth: "850px",
    background: "#ffffff",
    borderRadius: "16px",
    padding: "32px",
    boxShadow: "0 12px 30px rgba(15, 23, 42, 0.12)",
  },
  eyebrow: {
    margin: 0,
    fontSize: "0.85rem",
    fontWeight: 700,
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "#4f46e5",
  },
  title: {
    margin: "8px 0 12px",
    fontSize: "2rem",
    color: "#111827",
  },
  description: {
    margin: 0,
    fontSize: "1rem",
    lineHeight: 1.7,
    color: "#4b5563",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "16px",
    marginTop: "24px",
  },
  box: {
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "18px",
  },
  boxTitle: {
    marginTop: 0,
    marginBottom: "10px",
    color: "#111827",
  },
  boxText: {
    margin: 0,
    lineHeight: 1.7,
    color: "#4b5563",
  },
  list: {
    margin: 0,
    paddingLeft: "18px",
    color: "#4b5563",
  },
  listItem: {
    marginBottom: "8px",
    lineHeight: 1.5,
  },
};

export default About;
