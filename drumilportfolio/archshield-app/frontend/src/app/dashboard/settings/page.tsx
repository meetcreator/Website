"use client";

import { useState } from "react";
import { Settings, Shield, Cloud, Bell, Check, Save } from "lucide-react";

export default function SettingsPage() {
  const [awsRoleArn, setAwsRoleArn] = useState("arn:aws:iam::123456789012:role/ArchShieldAuditRole");
  const [awsRegion, setAwsRegion] = useState("us-east-1");
  const [webhookUrl, setWebhookUrl] = useState("https://hooks.slack.com/services/T00/B00/XXXXX");
  const [cisEnabled, setCisEnabled] = useState(true);
  const [soc2Enabled, setSoc2Enabled] = useState(true);
  const [hipaaEnabled, setHipaaEnabled] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, margin: "0 0 0.35rem" }}>
          Workspace & Compliance Settings
        </h1>
        <p style={{ color: "var(--muted)", margin: 0, fontSize: "0.95rem" }}>
          Configure cloud provider credentials, compliance standard targets, and CI/CD alert hooks.
        </p>
      </div>

      <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: "800px" }}>
        {/* Cloud Credentials */}
        <div className="card">
          <h3 style={{ margin: "0 0 1rem", fontSize: "1.15rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Cloud size={18} color="#38bdf8" /> Cloud Provider Role Integration
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "0.4rem", color: "var(--muted)" }}>
                AWS IAM Cross-Account Role ARN (Read-Only)
              </label>
              <input
                type="text"
                value={awsRoleArn}
                onChange={(e) => setAwsRoleArn(e.target.value)}
                placeholder="arn:aws:iam::account-id:role/role-name"
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "0.4rem", color: "var(--muted)" }}>
                Default Target Region
              </label>
              <select value={awsRegion} onChange={(e) => setAwsRegion(e.target.value)}>
                <option value="us-east-1">US East (N. Virginia) us-east-1</option>
                <option value="us-west-2">US West (Oregon) us-west-2</option>
                <option value="eu-west-1">Europe (Ireland) eu-west-1</option>
                <option value="ap-southeast-1">Asia Pacific (Singapore) ap-southeast-1</option>
              </select>
            </div>
          </div>
        </div>

        {/* Compliance Targets */}
        <div className="card">
          <h3 style={{ margin: "0 0 1rem", fontSize: "1.15rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Shield size={18} color="#10b981" /> Compliance Framework Targets
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}>
              <input type="checkbox" checked={cisEnabled} onChange={(e) => setCisEnabled(e.target.checked)} style={{ width: "auto" }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>CIS AWS Foundations Benchmark v2.0</div>
                <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>Enforces IAM, logging, monitoring, and network hardening rules.</div>
              </div>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}>
              <input type="checkbox" checked={soc2Enabled} onChange={(e) => setSoc2Enabled(e.target.checked)} style={{ width: "auto" }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>SOC 2 Type II Security Criteria</div>
                <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>Verifies at-rest KMS encryption and multi-factor access isolation.</div>
              </div>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}>
              <input type="checkbox" checked={hipaaEnabled} onChange={(e) => setHipaaEnabled(e.target.checked)} style={{ width: "auto" }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>HIPAA Security Rule (45 CFR § 164.312)</div>
                <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>Restricts transmission security and audit control access for health data.</div>
              </div>
            </label>
          </div>
        </div>

        {/* Notifications */}
        <div className="card">
          <h3 style={{ margin: "0 0 1rem", fontSize: "1.15rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Bell size={18} color="#f59e0b" /> Alert Webhooks
          </h3>
          <div>
            <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, marginBottom: "0.4rem", color: "var(--muted)" }}>
              Slack / Discord Incoming Webhook URL
            </label>
            <input
              type="url"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              placeholder="https://hooks.slack.com/services/..."
            />
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <button type="submit" className="button">
            <Save size={16} /> Save Configuration
          </button>
          {saved && (
            <span style={{ color: "#6ee7b7", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
              <Check size={16} /> Workspace settings updated successfully!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
