'use client'
import React, { createContext, useContext, useState } from "react";

// Create UserContext
const UserContext = createContext();

// Provider
const UserProvider = ({ children }) => {
  const [username, setUsername] = useState("Guest");
  const updateUsername = (newName) => setUsername(newName || "Guest");

  return (
    <UserContext.Provider value={{ username, updateUsername }}>
      {children}
    </UserContext.Provider>
  );
};

// Header
const Header = () => {
  const { username } = useContext(UserContext);
  return (
    <header style={styles.header}>
      <h2 style={styles.title}>Welcome, {username}</h2>
    </header>
  );
};

// Form
const Form = () => {
  const { updateUsername } = useContext(UserContext);
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUsername(input.trim());
    setInput("");
  };

  return (
    <form style={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter new username"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={styles.input}
      />
      <button type="submit" style={styles.button}>
        Update
      </button>
    </form>
  );
};

// Footer
const Footer = () => {
  const { username } = useContext(UserContext);
  return (
    <footer style={styles.footer}>
      <p>Logged in as <strong>{username}</strong></p>
    </footer>
  );
};

// Main App
export default function App() {
  return (
    <UserProvider>
      <div style={styles.container}>
        <div style={styles.card}>
          <Header />
          <Form />
          <Footer />
        </div>
      </div>
    </UserProvider>
  );
}

// Modern black theme styling
const styles = {
  container: {
    fontFamily: "Poppins, sans-serif",
    background: "linear-gradient(135deg, #000000, #434343)",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    background: "#1c1c1c",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(255,255,255,0.1)",
    padding: "40px 60px",
    width: "360px",
    textAlign: "center",
    color: "#fff",
  },
  header: {
    marginBottom: "25px",
  },
  title: {
    color: "#f1f1f1",
    letterSpacing: "0.5px",
  },
  form: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #888",
    background: "#2a2a2a",
    color: "#fff",
    outline: "none",
    width: "160px",
    transition: "0.2s",
  },
  button: {
    background: "#fff",
    color: "#000",
    border: "none",
    borderRadius: "8px",
    padding: "10px 16px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "0.3s",
  },
  footer: {
    marginTop: "15px",
    color: "#ccc",
    fontStyle: "italic",
    fontSize: "14px",
  },
};
