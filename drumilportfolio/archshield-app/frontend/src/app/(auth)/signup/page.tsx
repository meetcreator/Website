"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { api } from "@/lib/api";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await api.login(email || "architect@archshield.io", password);
    setLoading(false);
    router.push("/dashboard");
  };

  return (
    <main style={{ minHeight: "calc(100vh - 68px)", display: "grid", placeItems: "center", padding: "2rem" }}>
      <div className="card" style={{ width: "min(460px, 100%)", padding: "2.25rem" }}>
        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
          <div style={{ display: "inline-flex", padding: "0.75rem", borderRadius: "12px", background: "rgba(56, 189, 248, 0.1)", color: "#38bdf8", marginBottom: "0.75rem" }}>
            <ShieldCheck size={36} />
          </div>
          <h1 style={{ fontSize: "1.75rem", margin: "0 0 0.5rem" }}>Create ArchShield Account</h1>
          <p style={{ color: "var(--muted)", margin: 0, fontSize: "0.92rem" }}>
            Start automating Terraform security audits and FinOps cost estimation.
          </p>
        </div>

        <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "0.4rem", color: "var(--muted)" }}>
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex Chen"
              required
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "0.4rem", color: "var(--muted)" }}>
              Work Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@company.com"
              required
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "0.4rem", color: "var(--muted)" }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              required
            />
          </div>

          <button type="submit" className="button" style={{ marginTop: "0.5rem" }} disabled={loading}>
            {loading ? "Creating..." : "Create Free Account"} <ArrowRight size={16} />
          </button>
        </form>

        <p style={{ textAlign: "center", fontSize: "0.85rem", color: "var(--muted)", marginTop: "1.5rem", marginBottom: 0 }}>
          Already have an account?{" "}
          <Link href="/login" style={{ color: "var(--blue)", fontWeight: 600 }}>
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
