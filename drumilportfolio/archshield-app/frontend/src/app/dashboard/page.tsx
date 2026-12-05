"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  DollarSign,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  TrendingDown,
  Terminal,
  Compass,
  FileCode,
} from "lucide-react";
import { api } from "@/lib/api";
import { Analysis } from "@/lib/types";

export default function DashboardOverviewPage() {
  const [history, setHistory] = useState<Analysis[]>([]);
  const [latest, setLatest] = useState<Analysis | null>(null);

  useEffect(() => {
    const list = api.getHistory();
    setHistory(list);
    if (list.length > 0) {
      setLatest(list[0]);
    }
  }, []);

  const score = latest?.security_score ?? 85;
  const scoreColor = score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#f43f5e";
  const cost = latest?.cost_estimate ?? 142.5;
  const criticalCount = latest?.results.recommendations.filter((r) => r.severity === "Critical").length ?? 1;
  const highCount = latest?.results.recommendations.filter((r) => r.severity === "High").length ?? 2;
  const totalFindings = latest?.results.recommendations.length ?? 3;

  return (
    <div>
      {/* Top Banner */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: 800, margin: "0 0 0.35rem" }}>Cloud Security & FinOps Posture</h1>
          <p style={{ color: "var(--muted)", margin: 0, fontSize: "0.95rem" }}>
            Real-time compliance monitoring across AWS, Azure, GCP, and Kubernetes infrastructure.
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <Link href="/dashboard/analyze" className="button small">
            <Terminal size={15} /> Run New Scan
          </Link>
          <Link href="/dashboard/designer" className="button secondary small">
            <Compass size={15} /> Open Designer
          </Link>
        </div>
      </div>

      {/* KPI Metrics Grid */}
      <div className="grid" style={{ marginBottom: "2rem" }}>
        {/* Security Score */}
        <div className="card" style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          <div style={{ position: "relative", width: "90px", height: "90px", display: "grid", placeItems: "center" }}>
            <svg viewBox="0 0 36 36" style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }}>
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="3.5"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke={scoreColor}
                strokeDasharray={`${score}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
            <div style={{ position: "absolute", textAlign: "center" }}>
              <div style={{ fontSize: "1.4rem", fontWeight: 800, color: scoreColor }}>{score}</div>
              <div style={{ fontSize: "0.6rem", color: "var(--muted)", textTransform: "uppercase" }}>/ 100</div>
            </div>
          </div>
          <div>
            <div style={{ fontSize: "0.82rem", color: "var(--muted)", fontWeight: 600, textTransform: "uppercase" }}>Security Score</div>
            <h3 style={{ margin: "0.2rem 0", fontSize: "1.3rem" }}>{score >= 80 ? "Well-Architected" : score >= 60 ? "Requires Review" : "Critical Exposure"}</h3>
            <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--muted)" }}>CIS & NIST SP 800-53 benchmark grade</p>
          </div>
        </div>

        {/* Monthly Run Rate */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
            <span style={{ fontSize: "0.82rem", color: "var(--muted)", fontWeight: 600, textTransform: "uppercase" }}>Monthly Run-Rate</span>
            <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(16, 185, 129, 0.15)", color: "#10b981", display: "grid", placeItems: "center" }}>
              <DollarSign size={17} />
            </div>
          </div>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#f8fafc" }}>${cost.toFixed(2)}<span style={{ fontSize: "0.9rem", color: "var(--muted)" }}>/mo</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "#6ee7b7", fontSize: "0.82rem", marginTop: "0.4rem" }}>
            <TrendingDown size={14} /> $48.50/mo potential FinOps savings detected
          </div>
        </div>

        {/* Critical Findings */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
            <span style={{ fontSize: "0.82rem", color: "var(--muted)", fontWeight: 600, textTransform: "uppercase" }}>Active Violations</span>
            <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(244, 63, 94, 0.15)", color: "#f43f5e", display: "grid", placeItems: "center" }}>
              <ShieldAlert size={17} />
            </div>
          </div>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#f8fafc" }}>{totalFindings}</div>
          <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.4rem" }}>
            <span className="badge critical" style={{ fontSize: "0.68rem" }}>{criticalCount} Critical</span>
            <span className="badge high" style={{ fontSize: "0.68rem" }}>{highCount} High</span>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Recent Findings & Scan History */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "1.5rem" }}>
        {/* Prioritized Action Items */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
            <h3 style={{ margin: 0, fontSize: "1.15rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <AlertTriangle size={18} color="#f59e0b" /> Prioritized Remediations
            </h3>
            <Link href="/dashboard/recommendations" style={{ color: "var(--blue)", fontSize: "0.85rem", fontWeight: 600 }}>
              View All →
            </Link>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {(latest?.results.recommendations || []).slice(0, 3).map((rec, idx) => (
              <div
                key={idx}
                style={{
                  padding: "0.85rem",
                  borderRadius: "8px",
                  background: "rgba(15, 23, 42, 0.6)",
                  border: "1px solid var(--border)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.35rem",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className={`badge ${rec.severity.toLowerCase()}`}>{rec.severity}</span>
                  <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{rec.category}</span>
                </div>
                <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{rec.title}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.4 }}>{rec.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Scans */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
            <h3 style={{ margin: 0, fontSize: "1.15rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <FileCode size={18} color="#38bdf8" /> Recent Architecture Audits
            </h3>
            <Link href="/dashboard/history" style={{ color: "var(--blue)", fontSize: "0.85rem", fontWeight: 600 }}>
              Full History →
            </Link>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {history.slice(0, 4).map((item) => (
              <div
                key={item.id}
                style={{
                  padding: "0.85rem",
                  borderRadius: "8px",
                  background: "rgba(15, 23, 42, 0.6)",
                  border: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.88rem" }}>
                    {item.results.filename || "architecture.tf"}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                    {new Date(item.created_at).toLocaleDateString()} • {item.results.resources?.length || 5} components
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ fontWeight: 700, fontSize: "0.95rem", color: item.security_score >= 80 ? "#10b981" : "#f59e0b" }}>
                    {item.security_score}/100
                  </span>
                  <Link href="/dashboard/recommendations" className="button secondary small" style={{ padding: "0.3rem 0.6rem" }}>
                    Review
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
