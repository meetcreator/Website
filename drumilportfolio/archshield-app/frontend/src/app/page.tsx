import Link from "next/link";
import { ShieldAlert, DollarSign, Cpu, CheckCircle, ArrowRight, Compass, Terminal, Lock } from "lucide-react";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="shell hero" style={{ padding: "6rem 0 4rem", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.4rem 0.9rem", borderRadius: "999px", background: "rgba(56, 189, 248, 0.12)", border: "1px solid rgba(56, 189, 248, 0.3)", color: "#bae6fd", fontSize: "0.85rem", fontWeight: 600, marginBottom: "1.5rem" }}>
          <Lock size={14} /> Next-Gen Cloud Security & FinOps for Platform Teams
        </div>
        <h1 style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)", fontWeight: 900, lineHeight: 1.1, margin: "0 auto 1.5rem", maxWidth: "980px", letterSpacing: "-0.03em" }}>
          Static Code Analysis & Cost Optimization for <span style={{ background: "linear-gradient(135deg, #38bdf8, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Terraform & Kubernetes</span>
        </h1>
        <p className="lead" style={{ fontSize: "1.2rem", maxWidth: "780px", margin: "0 auto 2.5rem", color: "var(--muted)", lineHeight: 1.7 }}>
          Scan Infrastructure-as-Code for CIS benchmark violations, detect unencrypted storage, pinpoint public network exposure, and estimate monthly cloud spend before running <code style={{ color: "#38bdf8", background: "rgba(56, 189, 248, 0.1)", padding: "0.15rem 0.4rem", borderRadius: "4px" }}>terraform apply</code>.
        </p>
        <div className="actions" style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/dashboard/analyze" className="button" style={{ padding: "0.8rem 1.6rem", fontSize: "1rem" }}>
            <Terminal size={18} /> Launch Live Analyzer <ArrowRight size={18} />
          </Link>
          <Link href="/dashboard/designer" className="button secondary" style={{ padding: "0.8rem 1.6rem", fontSize: "1rem" }}>
            <Compass size={18} /> Open Architecture Designer
          </Link>
        </div>
      </section>

      {/* Code Scanner Preview Box */}
      <section className="shell" style={{ marginBottom: "5rem" }}>
        <div className="card code-box" style={{ padding: 0, boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)", border: "1px solid rgba(56, 189, 248, 0.25)" }}>
          <div className="code-header" style={{ display: "flex", justifyContent: "space-between", padding: "0.75rem 1.25rem", background: "rgba(15, 23, 42, 0.9)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#f43f5e", display: "inline-block" }} />
              <span style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#f59e0b", display: "inline-block" }} />
              <span style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
              <span style={{ marginLeft: "0.75rem", color: "#94a3b8", fontSize: "0.82rem", fontWeight: 600 }}>main.tf — Live Rule Engine Evaluation</span>
            </div>
            <span className="badge critical" style={{ fontSize: "0.7rem" }}>2 Critical Vulnerabilities Flagged</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", borderBottom: "1px solid var(--border)" }}>
            <div style={{ padding: "1.25rem", borderRight: "1px solid var(--border)", background: "rgba(6, 9, 16, 0.85)" }}>
              <div style={{ color: "#fca5a5", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.5rem" }}>❌ VULNERABLE TERRAFORM INPUT</div>
              <pre className="code-content" style={{ margin: 0, fontSize: "0.82rem", color: "#fca5a5" }}>
{`resource "aws_security_group" "web_sg" {
  ingress {
    from_port   = 22 # Open SSH
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"] # CRITICAL
  }
}

resource "aws_db_instance" "prod_db" {
  instance_class      = "db.m5.large"
  publicly_accessible = true   # Public DB!
  storage_encrypted   = false  # Unencrypted
}`}
              </pre>
            </div>
            <div style={{ padding: "1.25rem", background: "rgba(6, 9, 16, 0.95)" }}>
              <div style={{ color: "#86efac", fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.5rem" }}>✅ ARCHSHIELD 1-CLICK REMEDIATION</div>
              <pre className="code-content" style={{ margin: 0, fontSize: "0.82rem", color: "#86efac" }}>
{`# Remediated: CIS AWS Benchmark 5.2 & SOC2
ingress {
  from_port   = 22
  to_port     = 22
  protocol    = "tcp"
  cidr_blocks = ["10.0.0.0/16"] # Private VPC only
}

publicly_accessible = false
storage_encrypted   = true
multi_az            = true # High availability`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="shell stats" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem", marginBottom: "5rem" }}>
        <div className="card" style={{ textAlign: "center" }}>
          <strong style={{ fontSize: "2.4rem", color: "#38bdf8", display: "block" }}>25+</strong>
          <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>Enterprise Security Rules</span>
        </div>
        <div className="card" style={{ textAlign: "center" }}>
          <strong style={{ fontSize: "2.4rem", color: "#10b981", display: "block" }}>100%</strong>
          <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>HCL & YAML AST Parsing</span>
        </div>
        <div className="card" style={{ textAlign: "center" }}>
          <strong style={{ fontSize: "2.4rem", color: "#f59e0b", display: "block" }}>40%</strong>
          <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>FinOps Graviton Savings</span>
        </div>
        <div className="card" style={{ textAlign: "center" }}>
          <strong style={{ fontSize: "2.4rem", color: "#a855f7", display: "block" }}>0 ms</strong>
          <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>Deployment Friction</span>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="shell section" style={{ marginBottom: "5rem" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span className="badge medium" style={{ marginBottom: "0.75rem" }}>Engineered for Fresh SDE & Cloud Roles</span>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 800, margin: "0.5rem 0" }}>Comprehensive Infrastructure Reliability</h2>
          <p style={{ color: "var(--muted)", maxWidth: "600px", margin: "0 auto" }}>
            Designed to reflect real production DevSecOps workflows practiced at tier-1 cloud companies.
          </p>
        </div>

        <div className="grid">
          <article className="card">
            <div style={{ width: "42px", height: "42px", borderRadius: "10px", background: "rgba(244, 63, 94, 0.15)", color: "#f43f5e", display: "grid", placeItems: "center", marginBottom: "1rem" }}>
              <ShieldAlert size={22} />
            </div>
            <h3 style={{ fontSize: "1.25rem", margin: "0 0 0.5rem" }}>Static IaC Security Scanner</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.6 }}>
              Identifies open security groups, wildcard IAM policies, unencrypted volumes, and insecure S3 access blocks against CIS & NIST standards.
            </p>
          </article>

          <article className="card">
            <div style={{ width: "42px", height: "42px", borderRadius: "10px", background: "rgba(16, 185, 129, 0.15)", color: "#10b981", display: "grid", placeItems: "center", marginBottom: "1rem" }}>
              <DollarSign size={22} />
            </div>
            <h3 style={{ fontSize: "1.25rem", margin: "0 0 0.5rem" }}>FinOps Cost Estimation</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.6 }}>
              Calculates estimated monthly cloud bills broken down by compute, database, storage, and egress. Highlights 40% Graviton savings.
            </p>
          </article>

          <article className="card">
            <div style={{ width: "42px", height: "42px", borderRadius: "10px", background: "rgba(56, 189, 248, 0.15)", color: "#38bdf8", display: "grid", placeItems: "center", marginBottom: "1rem" }}>
              <Compass size={22} />
            </div>
            <h3 style={{ fontSize: "1.25rem", margin: "0 0 0.5rem" }}>Interactive Canvas Designer</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.6 }}>
              Visual drag-and-drop cloud diagramming with React Flow. Audit topologies in real-time and export production-ready Terraform HCL code.
            </p>
          </article>

          <article className="card">
            <div style={{ width: "42px", height: "42px", borderRadius: "10px", background: "rgba(168, 85, 247, 0.15)", color: "#a855f7", display: "grid", placeItems: "center", marginBottom: "1rem" }}>
              <CheckCircle size={22} />
            </div>
            <h3 style={{ fontSize: "1.25rem", margin: "0 0 0.5rem" }}>1-Click Remediation Diffs</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.6 }}>
              Provides copy-pasteable HCL code blocks for every vulnerability so developers can patch infrastructure in seconds.
            </p>
          </article>
        </div>
      </section>

      {/* Call to action footer */}
      <section className="shell" style={{ marginBottom: "5rem" }}>
        <div className="card" style={{ padding: "3.5rem 2rem", textAlign: "center", background: "linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(7, 12, 20, 0.9))", border: "1px solid rgba(56, 189, 248, 0.3)" }}>
          <h2 style={{ fontSize: "2.2rem", fontWeight: 800, margin: "0 0 1rem" }}>Test Your Cloud Architecture Now</h2>
          <p style={{ color: "var(--muted)", maxWidth: "560px", margin: "0 auto 2rem", fontSize: "1.05rem" }}>
            Paste raw Terraform code, upload a manifest file, or try one of our realistic pre-built sample architectures.
          </p>
          <Link href="/dashboard/analyze" className="button" style={{ padding: "0.85rem 1.8rem" }}>
            Start Free Security Scan <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
