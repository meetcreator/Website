import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Terminal, Compass, LayoutDashboard, Github } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "ArchShield | AI Cloud Architecture Security & FinOps Analyzer",
  description: "Enterprise multi-cloud static analysis for Terraform and Kubernetes. Automated vulnerability remediation, CIS benchmarks, and FinOps cost drift detection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav className="nav">
          <div className="shell nav-inner">
            <Link href="/" className="brand">
              <span className="mark">
                <ShieldCheck size={20} />
              </span>
              <span>Arch<span style={{ color: "#38bdf8" }}>Shield</span></span>
              <span className="badge medium" style={{ fontSize: "0.65rem", padding: "0.15rem 0.45rem" }}>
                v1.5 Enterprise
              </span>
            </Link>

            <div className="nav-links">
              <Link href="/#features" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                <Terminal size={15} /> Features
              </Link>
              <Link href="/dashboard/designer" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                <Compass size={15} /> Visual Designer
              </Link>
              <Link href="/dashboard" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                <LayoutDashboard size={15} /> Dashboard
              </Link>
              <a
                href="https://github.com/Drumil/archshield"
                target="_blank"
                rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
              >
                <Github size={15} /> GitHub
              </a>
              <Link href="/dashboard/analyze" className="button small">
                Launch Analyzer
              </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
