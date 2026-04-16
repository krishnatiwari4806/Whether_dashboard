"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#111",
        padding: "15px",
        display: "flex",
        gap: "20px",
        justifyContent: "center",
      }}
    >
      <Link href="/" style={{ color: "white" }}>Home</Link>
      <Link href="/forecast" style={{ color: "white" }}>Forecast</Link>
      <Link href="/about" style={{ color: "white" }}>About</Link>
    </nav>
  );
}