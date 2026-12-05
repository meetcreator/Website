"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { History, Download, Trash2, ExternalLink, ShieldCheck, DollarSign } from "lucide-react";
import { api } from "@/lib/api";
import { Analysis } from "@/lib/types";

export default function HistoryPage() {
  const [history, setHistory] = useState<Analysis[]>([]);

  useEffect(() => {
    setHistory(api.getHistory());
  }, []);

  const downloadReport = (analysis: Analysis) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(analysis, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `archshield-report-${analysis.id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: 800, margin: "0 0 0.35rem" }}>Architecture Audit History</h1>
          <p style={{ color: "var(--muted)", margin: 0, fontSize: "0.95rem" }}>
            Track compliance drift, score progression, and historical scan artifacts over time.
          </p>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.88rem" }}>
            <thead>
              <tr style={{ background: "rgba(15, 23, 42, 0.8)", borderBottom: "1px solid var(--border)", color: "var(--muted)" }}>
                <th style={{ padding: "1rem" }}>File / Architecture</th>
                <th style={{ padding: "1rem" }}>Provider</th>
                <th style={{ padding: "1rem" }}>Timestamp</th>
                <th style={{ padding: "1rem" }}>Security Score</th>
                <th style={{ padding: "1rem" }}>Monthly Run-Rate</th>
                <th style={{ padding: "1rem" }}>Violations</th>
                <th style={{ padding: "1rem", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item) => (
                <tr key={item.id} style={{ borderBottom: "1px solid var(--border)", transition: "background 0.15s ease" }}>
                  <td style={{ padding: "1rem", fontWeight: 600 }}>
                    {item.results.filename || "architecture.tf"}
                  </td>
                  <td style={{ padding: "1rem" }}>
                    <span className="badge medium" style={{ fontSize: "0.7rem" }}>
                      {(item.results.provider || "AWS").toUpperCase()}
                    </span>
                  </td>
                  <td style={{ padding: "1rem", color: "var(--muted)" }}>
                    {new Date(item.created_at).toLocaleString()}
                  </td>
                  <td style={{ padding: "1rem" }}>
                    <span style={{ fontWeight: 800, color: item.security_score >= 80 ? "#10b981" : "#f59e0b" }}>
                      {item.security_score}/100
                    </span>
                  </td>
                  <td style={{ padding: "1rem", color: "#f8fafc" }}>
                    ${item.cost_estimate.toFixed(2)}/mo
                  </td>
                  <td style={{ padding: "1rem" }}>
                    <span className="badge high" style={{ fontSize: "0.7rem" }}>
                      {item.results.recommendations.length} Findings
                    </span>
                  </td>
                  <td style={{ padding: "1rem", textAlign: "right" }}>
                    <button
                      className="button secondary small"
                      style={{ padding: "0.3rem 0.6rem" }}
                      onClick={() => downloadReport(item)}
                      title="Export JSON Report"
                    >
                      <Download size={14} /> Export
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
