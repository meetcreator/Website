"use client";

import { useState } from "react";
import {
  UploadCloud,
  FileCode,
  ShieldCheck,
  AlertTriangle,
  DollarSign,
  Check,
  Copy,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Server,
  Layers,
} from "lucide-react";
import { api } from "@/lib/api";
import { SAMPLE_ARCHITECTURES, SampleArchitecture } from "@/lib/sampleArchitectures";
import { Analysis, Recommendation } from "@/lib/types";

export default function AnalyzePage() {
  const [activeTab, setActiveTab] = useState<"presets" | "editor" | "upload">("presets");
  const [selectedSample, setSelectedSample] = useState<SampleArchitecture>(SAMPLE_ARCHITECTURES[0]);
  const [customCode, setCustomCode] = useState<string>(SAMPLE_ARCHITECTURES[0].code);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanStep, setScanStep] = useState<string>("");
  const [analysisResult, setAnalysisResult] = useState<Analysis | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const runAnalysis = async (codeToScan: string, name: string) => {
    setIsScanning(true);
    setScanStep("Lexing AST & extracting declared cloud components...");
    await new Promise((r) => setTimeout(r, 400));
    setScanStep("Evaluating against CIS AWS Foundations & NIST SP 800-53...");
    await new Promise((r) => setTimeout(r, 400));
    setScanStep("Calculating monthly FinOps pricing model & Graviton savings...");
    await new Promise((r) => setTimeout(r, 400));

    try {
      const res = await api.scanRaw(codeToScan, name);
      setAnalysisResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsScanning(false);
      setScanStep("");
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredRecs = (analysisResult?.results.recommendations || []).filter((r) =>
    activeCategory === "All" ? true : r.category === activeCategory
  );

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, margin: "0 0 0.35rem" }}>
          Infrastructure-as-Code Static Analyzer
        </h1>
        <p style={{ color: "var(--muted)", margin: 0, fontSize: "0.95rem" }}>
          Scan Terraform HCL, Kubernetes YAML, and CloudFormation for security vulnerabilities, compliance gaps, and FinOps waste.
        </p>
      </div>

      {/* Input Section */}
      <div className="card" style={{ marginBottom: "2rem", padding: "1.5rem" }}>
        {/* Navigation Tabs */}
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === "presets" ? "active" : ""}`}
            onClick={() => setActiveTab("presets")}
          >
            <Sparkles size={16} style={{ display: "inline", marginRight: "6px" }} />
            Curated Benchmark Presets
          </button>
          <button
            className={`tab-btn ${activeTab === "editor" ? "active" : ""}`}
            onClick={() => setActiveTab("editor")}
          >
            <FileCode size={16} style={{ display: "inline", marginRight: "6px" }} />
            Raw Code Editor / Paste
          </button>
          <button
            className={`tab-btn ${activeTab === "upload" ? "active" : ""}`}
            onClick={() => setActiveTab("upload")}
          >
            <UploadCloud size={16} style={{ display: "inline", marginRight: "6px" }} />
            File Upload (.tf, .yaml)
          </button>
        </div>

        {/* Tab 1: Benchmark Presets */}
        {activeTab === "presets" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
              {SAMPLE_ARCHITECTURES.map((sample) => {
                const isSelected = selectedSample.id === sample.id;
                return (
                  <div
                    key={sample.id}
                    onClick={() => {
                      setSelectedSample(sample);
                      setCustomCode(sample.code);
                    }}
                    style={{
                      padding: "1rem",
                      borderRadius: "10px",
                      cursor: "pointer",
                      border: isSelected ? "2px solid #38bdf8" : "1px solid var(--border)",
                      background: isSelected ? "rgba(56, 189, 248, 0.1)" : "rgba(15, 23, 42, 0.5)",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
                      <span className="badge medium" style={{ fontSize: "0.65rem" }}>{sample.provider.toUpperCase()}</span>
                      <span className={`badge ${sample.riskProfile === "High Risk" ? "critical" : sample.riskProfile === "Optimized" ? "success" : "high"}`} style={{ fontSize: "0.65rem" }}>
                        {sample.riskProfile}
                      </span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: "0.92rem", marginBottom: "0.3rem" }}>{sample.name}</div>
                    <div style={{ fontSize: "0.78rem", color: "var(--muted)", lineHeight: 1.4 }}>{sample.description}</div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
              <div style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                Selected: <strong style={{ color: "var(--text)" }}>{selectedSample.name}</strong> ({selectedSample.code.split("\n").length} lines)
              </div>
              <button
                className="button"
                onClick={() => runAnalysis(selectedSample.code, `${selectedSample.id}.tf`)}
                disabled={isScanning}
              >
                {isScanning ? (
                  <>
                    <RefreshCw className="animate-spin" size={16} /> Scanning...
                  </>
                ) : (
                  <>
                    <ShieldCheck size={16} /> Run Full Security & Cost Audit <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Raw Code Editor */}
        {activeTab === "editor" && (
          <div>
            <textarea
              rows={12}
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value)}
              placeholder="Paste your Terraform HCL or Kubernetes YAML manifest here..."
              style={{
                fontFamily: "ui-monospace, Menlo, Monaco, Consolas, monospace",
                fontSize: "0.85rem",
                lineHeight: 1.5,
                background: "#060910",
                marginBottom: "1rem",
              }}
            />
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                className="button"
                onClick={() => runAnalysis(customCode, "custom-architecture.tf")}
                disabled={isScanning || !customCode.trim()}
              >
                {isScanning ? "Evaluating Rules..." : "Scan Architecture"}
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Upload */}
        {activeTab === "upload" && (
          <div
            style={{
              border: "2px dashed var(--border)",
              borderRadius: "12px",
              padding: "3rem 1.5rem",
              textAlign: "center",
              background: "rgba(10, 16, 28, 0.4)",
            }}
          >
            <UploadCloud size={44} color="#38bdf8" style={{ margin: "0 auto 1rem" }} />
            <h3 style={{ margin: "0 0 0.5rem", fontSize: "1.1rem" }}>Select or Drop Infrastructure Files</h3>
            <p style={{ color: "var(--muted)", fontSize: "0.85rem", margin: "0 auto 1.5rem", maxWidth: "420px" }}>
              Supported file formats: <code style={{ color: "#38bdf8" }}>.tf</code> (Terraform), <code style={{ color: "#38bdf8" }}>.yaml</code> (Kubernetes), or <code style={{ color: "#38bdf8" }}>.json</code> (CloudFormation).
            </p>
            <input
              type="file"
              accept=".tf,.yaml,.yml,.json"
              id="fileUpload"
              style={{ display: "none" }}
              onChange={async (e) => {
                if (e.target.files && e.target.files[0]) {
                  const file = e.target.files[0];
                  const text = await file.text();
                  setCustomCode(text);
                  runAnalysis(text, file.name);
                }
              }}
            />
            <label htmlFor="fileUpload" className="button secondary">
              Browse Files from Computer
            </label>
          </div>
        )}

        {/* Scan Progress Status Bar */}
        {isScanning && (
          <div style={{ marginTop: "1.25rem", padding: "1rem", borderRadius: "8px", background: "rgba(56, 189, 248, 0.1)", border: "1px solid rgba(56, 189, 248, 0.25)", display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <RefreshCw className="animate-spin" size={18} color="#38bdf8" />
            <span style={{ fontSize: "0.88rem", color: "#bae6fd", fontWeight: 600 }}>{scanStep}</span>
          </div>
        )}
      </div>

      {/* Analysis Results Display */}
      {analysisResult && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
          {/* Top Results Summary Bar */}
          <div className="card" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
            <div>
              <div style={{ fontSize: "0.78rem", color: "var(--muted)", textTransform: "uppercase", fontWeight: 700 }}>Security Score</div>
              <div style={{ fontSize: "2.4rem", fontWeight: 900, color: analysisResult.security_score >= 80 ? "#10b981" : analysisResult.security_score >= 60 ? "#f59e0b" : "#f43f5e" }}>
                {analysisResult.security_score}<span style={{ fontSize: "1rem", color: "var(--muted)" }}>/100</span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: "0.78rem", color: "var(--muted)", textTransform: "uppercase", fontWeight: 700 }}>Monthly Cloud Run-Rate</div>
              <div style={{ fontSize: "2.4rem", fontWeight: 900, color: "#f8fafc" }}>
                ${analysisResult.cost_estimate.toFixed(2)}<span style={{ fontSize: "1rem", color: "var(--muted)" }}>/mo</span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: "0.78rem", color: "var(--muted)", textTransform: "uppercase", fontWeight: 700 }}>Parsed Cloud Components</div>
              <div style={{ fontSize: "2.4rem", fontWeight: 900, color: "#38bdf8" }}>
                {analysisResult.results.resource_count || analysisResult.results.resources.length}
              </div>
            </div>

            <div>
              <div style={{ fontSize: "0.78rem", color: "var(--muted)", textTransform: "uppercase", fontWeight: 700 }}>Actionable Findings</div>
              <div style={{ fontSize: "2.4rem", fontWeight: 900, color: "#f59e0b" }}>
                {analysisResult.results.recommendations.length}
              </div>
            </div>
          </div>

          {/* FinOps Cost Breakdown Table */}
          {analysisResult.results.cost_breakdown && (
            <div className="card">
              <h3 style={{ margin: "0 0 1rem", fontSize: "1.1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <DollarSign size={18} color="#10b981" /> FinOps Estimated Monthly Infrastructure Cost Breakdown
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem" }}>
                <div style={{ padding: "0.85rem", background: "rgba(15, 23, 42, 0.6)", borderRadius: "8px", border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Compute (EC2/Lambda/EKS)</div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "#f8fafc" }}>${analysisResult.results.cost_breakdown.compute.toFixed(2)}</div>
                </div>
                <div style={{ padding: "0.85rem", background: "rgba(15, 23, 42, 0.6)", borderRadius: "8px", border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Databases (RDS/Dynamo)</div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "#f8fafc" }}>${analysisResult.results.cost_breakdown.database.toFixed(2)}</div>
                </div>
                <div style={{ padding: "0.85rem", background: "rgba(15, 23, 42, 0.6)", borderRadius: "8px", border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Storage (S3/EBS)</div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "#f8fafc" }}>${analysisResult.results.cost_breakdown.storage.toFixed(2)}</div>
                </div>
                <div style={{ padding: "0.85rem", background: "rgba(15, 23, 42, 0.6)", borderRadius: "8px", border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Networking & ALBs</div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "#f8fafc" }}>${analysisResult.results.cost_breakdown.networking.toFixed(2)}</div>
                </div>
              </div>
            </div>
          )}

          {/* Findings Filter Bar */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap", gap: "0.75rem" }}>
              <h3 style={{ margin: 0, fontSize: "1.25rem" }}>
                Identified Vulnerabilities & Remediations ({filteredRecs.length})
              </h3>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                {["All", "Security", "Cost", "Reliability", "Compliance"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className="button small"
                    style={{
                      background: activeCategory === cat ? "#38bdf8" : "rgba(30, 41, 59, 0.6)",
                      color: activeCategory === cat ? "#030712" : "var(--muted)",
                      border: "1px solid var(--border)",
                      boxShadow: "none",
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* List of Detailed Findings */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {filteredRecs.map((rec) => (
                <div key={rec.id} className="card" style={{ padding: "1.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.75rem", marginBottom: "0.75rem" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.35rem" }}>
                        <span className={`badge ${rec.severity.toLowerCase()}`}>{rec.severity}</span>
                        <span style={{ fontSize: "0.78rem", color: "var(--muted)", fontWeight: 600 }}>{rec.id}</span>
                        {rec.standard && (
                          <span style={{ fontSize: "0.78rem", color: "#38bdf8", background: "rgba(56, 189, 248, 0.1)", padding: "0.15rem 0.5rem", borderRadius: "4px" }}>
                            {rec.standard}
                          </span>
                        )}
                      </div>
                      <h4 style={{ margin: 0, fontSize: "1.1rem" }}>{rec.title}</h4>
                    </div>
                    <span style={{ fontSize: "0.82rem", color: "var(--muted)", background: "rgba(15, 23, 42, 0.8)", padding: "0.3rem 0.6rem", borderRadius: "6px" }}>
                      Target: <code style={{ color: "#38bdf8" }}>{rec.resource}</code>
                    </span>
                  </div>

                  <p style={{ color: "var(--text)", fontSize: "0.92rem", lineHeight: 1.6, margin: "0 0 0.5rem" }}>
                    {rec.description}
                  </p>

                  {rec.impact && (
                    <div style={{ fontSize: "0.84rem", color: "#fca5a5", marginBottom: "1rem" }}>
                      <strong>Impact:</strong> {rec.impact}
                    </div>
                  )}

                  {/* 1-Click Code Remediation Box */}
                  {rec.remediation && (
                    <div className="code-box">
                      <div className="code-header">
                        <span>Automated Infrastructure Fix (Terraform HCL)</span>
                        <button
                          className="button small secondary"
                          style={{ padding: "0.25rem 0.6rem", fontSize: "0.75rem" }}
                          onClick={() => handleCopy(rec.remediation!, rec.id)}
                        >
                          {copiedId === rec.id ? (
                            <>
                              <Check size={13} color="#10b981" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy size={13} /> Copy HCL Fix
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="code-content" style={{ margin: 0, color: "#86efac" }}>
                        {rec.remediation}
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
