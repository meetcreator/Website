"use client";

import { HelpCircle, BookOpen, Terminal, CheckCircle2, ShieldCheck, Cpu } from "lucide-react";

export default function HelpPage() {
  return (
    <div style={{ maxWidth: "900px" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, margin: "0 0 0.35rem" }}>
          Documentation & Best Practices
        </h1>
        <p style={{ color: "var(--muted)", margin: 0, fontSize: "0.95rem" }}>
          Cloud Architecture Security, FinOps guidelines, and CI/CD integration guide.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        {/* Core Pillars */}
        <div className="card">
          <h3 style={{ margin: "0 0 1rem", fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <ShieldCheck size={20} color="#38bdf8" /> ArchShield Static Analysis Methodology
          </h3>
          <p style={{ color: "var(--text)", lineHeight: 1.6, fontSize: "0.92rem", margin: "0 0 1rem" }}>
            ArchShield evaluates Infrastructure-as-Code (Terraform HCL, Kubernetes YAML) prior to deployment to prevent security misconfigurations and compute cost drift from entering production cloud environments.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
            <div style={{ padding: "0.85rem", background: "rgba(15, 23, 42, 0.6)", borderRadius: "8px", border: "1px solid var(--border)" }}>
              <strong style={{ color: "#f43f5e", display: "block", marginBottom: "0.25rem" }}>1. Zero Public Exposure</strong>
              <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>SSH (22), RDP (3389), and DB ports must never bind to 0.0.0.0/0.</span>
            </div>
            <div style={{ padding: "0.85rem", background: "rgba(15, 23, 42, 0.6)", borderRadius: "8px", border: "1px solid var(--border)" }}>
              <strong style={{ color: "#38bdf8", display: "block", marginBottom: "0.25rem" }}>2. Encryption at Rest & Transit</strong>
              <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>All S3 buckets, RDS databases, and EBS storage must have KMS encryption.</span>
            </div>
            <div style={{ padding: "0.85rem", background: "rgba(15, 23, 42, 0.6)", borderRadius: "8px", border: "1px solid var(--border)" }}>
              <strong style={{ color: "#10b981", display: "block", marginBottom: "0.25rem" }}>3. FinOps Right-Sizing</strong>
              <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>Identify underutilized x86 instances and switch to 40% cheaper ARM Graviton.</span>
            </div>
          </div>
        </div>

        {/* CI/CD Integration */}
        <div className="card">
          <h3 style={{ margin: "0 0 1rem", fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Terminal size={20} color="#10b981" /> Automated CI/CD Pipeline Integration (GitHub Actions)
          </h3>
          <p style={{ color: "var(--muted)", fontSize: "0.88rem", lineHeight: 1.6, margin: "0 0 1rem" }}>
            Embed ArchShield static scans into your pull-request workflows to block vulnerable Terraform code before merge:
          </p>
          <div className="code-box">
            <div className="code-header">
              <span>.github/workflows/archshield-scan.yml</span>
            </div>
            <pre className="code-content" style={{ color: "#e2e8f0" }}>
{`name: ArchShield IaC Security Audit
on: [push, pull_request]

jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run ArchShield Rule Engine
        run: |
          curl -X POST https://api.archshield.io/api/v1/analysis/scan-raw \\
            -H "Content-Type: application/json" \\
            -d "{\\"content\\": \\"$(cat main.tf)\\"}" \\
            --fail`}
            </pre>
          </div>
        </div>

        {/* REST API Endpoints */}
        <div className="card">
          <h3 style={{ margin: "0 0 1rem", fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <BookOpen size={20} color="#f59e0b" /> Core Backend REST API Endpoints
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", fontSize: "0.85rem" }}>
            <div style={{ padding: "0.75rem", background: "rgba(15, 23, 42, 0.6)", borderRadius: "8px", border: "1px solid var(--border)" }}>
              <span style={{ color: "#38bdf8", fontWeight: 700 }}>POST /api/v1/analysis/scan-raw</span> — Static scan of raw IaC text with CIS rule evaluation and FinOps breakdown.
            </div>
            <div style={{ padding: "0.75rem", background: "rgba(15, 23, 42, 0.6)", borderRadius: "8px", border: "1px solid var(--border)" }}>
              <span style={{ color: "#10b981", fontWeight: 700 }}>POST /api/v1/analysis/synthesize</span> — Transforms visual React Flow canvas nodes into valid Terraform HCL code.
            </div>
            <div style={{ padding: "0.75rem", background: "rgba(15, 23, 42, 0.6)", borderRadius: "8px", border: "1px solid var(--border)" }}>
              <span style={{ color: "#a855f7", fontWeight: 700 }}>POST /api/v1/login/access-token</span> — OAuth2 compatible JWT bearer token authentication.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
