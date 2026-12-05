"use client";

import { useState, useEffect } from "react";
import { AlertTriangle, Check, Copy, Shield, Search, Filter } from "lucide-react";
import { api } from "@/lib/api";
import { Recommendation } from "@/lib/types";

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [severityFilter, setSeverityFilter] = useState<string>("All");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const list = api.getHistory();
    const allRecs: Recommendation[] = [];
    const seen = new Set<string>();

    list.forEach((item) => {
      item.results.recommendations.forEach((r) => {
        if (!seen.has(r.id)) {
          seen.add(r.id);
          allRecs.push(r);
        }
      });
    });

    setRecommendations(allRecs);
  }, []);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filtered = recommendations.filter((r) => {
    const matchesSev = severityFilter === "All" || r.severity === severityFilter;
    const matchesCat = categoryFilter === "All" || r.category === categoryFilter;
    const matchesQuery =
      searchQuery === "" ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.resource.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSev && matchesCat && matchesQuery;
  });

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, margin: "0 0 0.35rem" }}>
          Prioritized Remediation Catalog
        </h1>
        <p style={{ color: "var(--muted)", margin: 0, fontSize: "0.95rem" }}>
          Actionable fixes mapped to CIS Benchmarks, NIST SP 800-53, and AWS Well-Architected Framework.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="card" style={{ marginBottom: "1.5rem", padding: "1rem" }}>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ flex: 1, minWidth: "240px", position: "relative" }}>
            <input
              type="text"
              placeholder="Search by ID, keyword, or resource name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: "2.2rem" }}
            />
            <Search size={16} color="var(--muted)" style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)" }} />
          </div>

          <div style={{ display: "flex", gap: "0.5rem" }}>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              style={{ width: "auto" }}
            >
              <option value="All">All Severities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ width: "auto" }}
            >
              <option value="All">All Categories</option>
              <option value="Security">Security</option>
              <option value="Cost">Cost / FinOps</option>
              <option value="Reliability">Reliability</option>
              <option value="Compliance">Compliance</option>
            </select>
          </div>
        </div>
      </div>

      {/* Findings List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {filtered.length === 0 ? (
          <div className="card" style={{ textAlign: "center", padding: "3rem 1.5rem" }}>
            <Shield size={40} color="#38bdf8" style={{ margin: "0 auto 0.75rem" }} />
            <h3 style={{ margin: "0 0 0.25rem" }}>No matching recommendations found</h3>
            <p style={{ color: "var(--muted)", margin: 0, fontSize: "0.85rem" }}>
              Try adjusting your search query or filters.
            </p>
          </div>
        ) : (
          filtered.map((rec) => (
            <div key={rec.id} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.75rem", marginBottom: "0.75rem" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.35rem" }}>
                    <span className={`badge ${rec.severity.toLowerCase()}`}>{rec.severity}</span>
                    <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--muted)" }}>{rec.id}</span>
                    {rec.standard && (
                      <span style={{ fontSize: "0.75rem", color: "#38bdf8", background: "rgba(56, 189, 248, 0.1)", padding: "0.15rem 0.45rem", borderRadius: "4px" }}>
                        {rec.standard}
                      </span>
                    )}
                  </div>
                  <h3 style={{ margin: 0, fontSize: "1.1rem" }}>{rec.title}</h3>
                </div>
                <span style={{ fontSize: "0.8rem", color: "var(--muted)", background: "rgba(15, 23, 42, 0.8)", padding: "0.3rem 0.6rem", borderRadius: "6px" }}>
                  Resource: <code style={{ color: "#38bdf8" }}>{rec.resource}</code>
                </span>
              </div>

              <p style={{ color: "var(--text)", fontSize: "0.92rem", lineHeight: 1.6, margin: "0 0 0.5rem" }}>
                {rec.description}
              </p>

              {rec.impact && (
                <div style={{ fontSize: "0.82rem", color: "#fca5a5", marginBottom: "1rem" }}>
                  <strong>Operational Risk:</strong> {rec.impact}
                </div>
              )}

              {rec.remediation && (
                <div className="code-box">
                  <div className="code-header">
                    <span>Remediation Terraform Patch</span>
                    <button
                      className="button small secondary"
                      style={{ padding: "0.2rem 0.5rem", fontSize: "0.72rem" }}
                      onClick={() => handleCopy(rec.remediation!, rec.id)}
                    >
                      {copiedId === rec.id ? <Check size={12} color="#10b981" /> : <Copy size={12} />}
                      {copiedId === rec.id ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="code-content" style={{ margin: 0, color: "#86efac" }}>
                    {rec.remediation}
                  </pre>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
