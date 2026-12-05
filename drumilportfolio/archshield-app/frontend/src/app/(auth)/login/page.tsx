"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { api } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("lead.engineer@archshield.io");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await api.login(email, password);
    setLoading(false);
    router.push("/dashboard");
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    await api.login("recruiter.demo@archshield.io", "demo123");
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
          <h1 style={{ fontSize: "1.75rem", margin: "0 0 0.5rem" }}>Sign in to ArchShield</h1>
          <p style={{ color: "var(--muted)", margin: 0, fontSize: "0.92rem" }}>
            Audit Terraform & Kubernetes configurations for CIS, NIST, and FinOps violations.
          </p>
        </div>

        {/* 1-Click Demo Login for recruiters */}
        <div style={{ marginBottom: "1.5rem", padding: "0.85rem", borderRadius: "10px", background: "rgba(16, 185, 129, 0.1)", border: "1px solid rgba(16, 185, 129, 0.25)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#6ee7b7", fontWeight: 600, fontSize: "0.85rem", marginBottom: "0.35rem" }}>
            <Sparkles size={16} /> Evaluating for SDE / Cloud Engineer Role?
          </div>
          <p style={{ fontSize: "0.8rem", color: "var(--muted)", margin: "0 0 0.65rem" }}>
            Skip registration and enter instant demo mode with preloaded multi-tier architectures.
          </p>
          <button
            type="button"
            onClick={handleDemoLogin}
            className="button"
            style={{ width: "100%", background: "linear-gradient(135deg, #10b981, #06b6d4)", color: "#022c22" }}
            disabled={loading}
          >
            <CheckCircle2 size={16} /> 1-Click Instant Recruiter Access
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem", margin: "1.25rem 0", color: "var(--subtle)", fontSize: "0.8rem" }}>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          <span>OR SIGN IN WITH EMAIL</span>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
        </div>

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "0.4rem", color: "var(--muted)" }}>
              Corporate Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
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
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="button" style={{ marginTop: "0.5rem" }} disabled={loading}>
            {loading ? "Authenticating..." : "Continue to Dashboard"} <ArrowRight size={16} />
          </button>
        </form>

        <p style={{ textAlign: "center", fontSize: "0.85rem", color: "var(--muted)", marginTop: "1.5rem", marginBottom: 0 }}>
          Don&apos;t have an account?{" "}
          <Link href="/signup" style={{ color: "var(--blue)", fontWeight: 600 }}>
            Create one free
          </Link>
        </p>
      </div>
    </main>
  );
}
