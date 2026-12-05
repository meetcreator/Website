"use client";

import { useState, useCallback } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  Server,
  Database,
  Cloud,
  Network,
  ShieldCheck,
  Code2,
  Copy,
  Check,
  Plus,
  RefreshCw,
  HardDrive,
  Cpu,
} from "lucide-react";
import { api } from "@/lib/api";
import { Analysis } from "@/lib/types";

const INITIAL_NODES: Node[] = [
  {
    id: "vpc-1",
    type: "default",
    data: { label: "🌐 Production VPC (10.0.0.0/16)" },
    position: { x: 50, y: 50 },
    style: {
      background: "rgba(15, 23, 42, 0.9)",
      color: "#38bdf8",
      border: "1px dashed #38bdf8",
      borderRadius: "10px",
      padding: "10px",
      fontWeight: 600,
    },
  },
  {
    id: "alb-1",
    type: "default",
    data: { label: "⚖️ Ingress Application Load Balancer" },
    position: { x: 280, y: 120 },
    style: {
      background: "rgba(15, 23, 42, 0.9)",
      color: "#f8fafc",
      border: "1px solid rgba(56, 189, 248, 0.4)",
      borderRadius: "8px",
      padding: "12px",
    },
  },
  {
    id: "compute-1",
    type: "default",
    data: { label: "⚡ API Worker Cluster (EC2 AutoScaling)" },
    position: { x: 280, y: 240 },
    style: {
      background: "rgba(15, 23, 42, 0.9)",
      color: "#f8fafc",
      border: "1px solid rgba(16, 185, 129, 0.4)",
      borderRadius: "8px",
      padding: "12px",
    },
  },
  {
    id: "db-1",
    type: "default",
    data: { label: "🗄️ Primary Aurora Postgres (Multi-AZ)" },
    position: { x: 280, y: 360 },
    style: {
      background: "rgba(15, 23, 42, 0.9)",
      color: "#f8fafc",
      border: "1px solid rgba(168, 85, 247, 0.4)",
      borderRadius: "8px",
      padding: "12px",
    },
  },
  {
    id: "s3-1",
    type: "default",
    data: { label: "🪣 Immutable S3 Storage (KMS Encrypted)" },
    position: { x: 550, y: 240 },
    style: {
      background: "rgba(15, 23, 42, 0.9)",
      color: "#f8fafc",
      border: "1px solid rgba(245, 158, 11, 0.4)",
      borderRadius: "8px",
      padding: "12px",
    },
  },
];

const INITIAL_EDGES: Edge[] = [
  { id: "e1", source: "alb-1", target: "compute-1", animated: true, style: { stroke: "#38bdf8" } },
  { id: "e2", source: "compute-1", target: "db-1", animated: true, style: { stroke: "#a855f7" } },
  { id: "e3", source: "compute-1", target: "s3-1", animated: true, style: { stroke: "#f59e0b" } },
];

export default function DesignerPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState(INITIAL_EDGES);
  const [analysisResult, setAnalysisResult] = useState<Analysis | null>(null);
  const [isAuditing, setIsAuditing] = useState<boolean>(false);
  const [generatedTerraform, setGeneratedTerraform] = useState<string | null>(null);
  const [copiedTf, setCopiedTf] = useState<boolean>(false);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, animated: true, style: { stroke: "#38bdf8" } }, eds)),
    [setEdges]
  );

  const addComponent = (type: string, label: string) => {
    const id = `node-${Date.now()}`;
    const newNode: Node = {
      id,
      type: "default",
      data: { label },
      position: { x: 100 + Math.random() * 200, y: 100 + Math.random() * 200 },
      style: {
        background: "rgba(15, 23, 42, 0.9)",
        color: "#f8fafc",
        border: "1px solid rgba(56, 189, 248, 0.4)",
        borderRadius: "8px",
        padding: "12px",
      },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const handleAudit = async () => {
    setIsAuditing(true);
    try {
      const res = await api.analyzeDesign(nodes, edges);
      setAnalysisResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAuditing(false);
    }
  };

  const handleSynthesize = async () => {
    const code = await api.synthesizeTerraform(nodes, edges);
    setGeneratedTerraform(code);
  };

  const copyTerraform = () => {
    if (generatedTerraform) {
      navigator.clipboard.writeText(generatedTerraform);
      setCopiedTf(true);
      setTimeout(() => setCopiedTf(false), 2000);
    }
  };

  return (
    <div>
      {/* Header & Canvas Controls */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: 800, margin: "0 0 0.35rem" }}>
            Visual Cloud Architecture Designer
          </h1>
          <p style={{ color: "var(--muted)", margin: 0, fontSize: "0.95rem" }}>
            Draft microservices and topologies on canvas. Audit security rules and export deployable Terraform HCL.
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button className="button secondary small" onClick={handleSynthesize}>
            <Code2 size={16} /> Synthesize Terraform (.tf)
          </button>
          <button className="button small" onClick={handleAudit} disabled={isAuditing}>
            {isAuditing ? <RefreshCw className="animate-spin" size={16} /> : <ShieldCheck size={16} />}
            Run Live Topology Audit
          </button>
        </div>
      </div>

      {/* Main Designer Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "220px minmax(0, 1fr)", gap: "1.25rem", height: "620px" }}>
        {/* Component Palette Sidebar */}
        <div className="card" style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <div style={{ fontSize: "0.78rem", color: "var(--muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Add Components
          </div>

          <button
            className="button secondary small"
            style={{ justifyContent: "flex-start" }}
            onClick={() => addComponent("alb", "⚖️ Application Load Balancer")}
          >
            <Plus size={14} /> ALB Ingress
          </button>

          <button
            className="button secondary small"
            style={{ justifyContent: "flex-start" }}
            onClick={() => addComponent("compute", "⚡ EC2 AutoScaling Tier")}
          >
            <Cpu size={14} /> EC2 Instance
          </button>

          <button
            className="button secondary small"
            style={{ justifyContent: "flex-start" }}
            onClick={() => addComponent("lambda", "λ Serverless Function")}
          >
            <Server size={14} /> AWS Lambda
          </button>

          <button
            className="button secondary small"
            style={{ justifyContent: "flex-start" }}
            onClick={() => addComponent("database", "🗄️ Aurora Postgres DB")}
          >
            <Database size={14} /> RDS Database
          </button>

          <button
            className="button secondary small"
            style={{ justifyContent: "flex-start" }}
            onClick={() => addComponent("storage", "🪣 S3 Storage Bucket")}
          >
            <HardDrive size={14} /> S3 Bucket
          </button>

          <button
            className="button secondary small"
            style={{ justifyContent: "flex-start" }}
            onClick={() => addComponent("vpc", "🌐 Isolated Subnet")}
          >
            <Network size={14} /> Private Subnet
          </button>

          <div style={{ marginTop: "auto", padding: "0.75rem", background: "rgba(15, 23, 42, 0.8)", borderRadius: "8px", border: "1px solid var(--border)", fontSize: "0.75rem", color: "var(--muted)" }}>
            💡 Connect dots to model ingress/egress network flows.
          </div>
        </div>

        {/* Canvas Area */}
        <div className="card" style={{ padding: 0, overflow: "hidden", position: "relative" }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
          >
            <Background color="#1e293b" gap={18} />
            <Controls />
            <MiniMap style={{ background: "#060910" }} />
          </ReactFlow>
        </div>
      </div>

      {/* Synthesis Modal / Drawer */}
      {generatedTerraform && (
        <div style={{ marginTop: "2rem" }} className="card code-box">
          <div className="code-header">
            <span>Synthesized Infrastructure (main.tf)</span>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button className="button small secondary" onClick={copyTerraform}>
                {copiedTf ? <Check size={14} color="#10b981" /> : <Copy size={14} />} {copiedTf ? "Copied" : "Copy Terraform"}
              </button>
              <button className="button small secondary" onClick={() => setGeneratedTerraform(null)}>
                Close
              </button>
            </div>
          </div>
          <pre className="code-content" style={{ maxHeight: "300px", color: "#86efac" }}>
            {generatedTerraform}
          </pre>
        </div>
      )}

      {/* Live Topology Findings Overlay */}
      {analysisResult && (
        <div style={{ marginTop: "2rem" }}>
          <div className="card">
            <h3 style={{ margin: "0 0 1rem", fontSize: "1.15rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <ShieldCheck size={18} color="#38bdf8" /> Topology Audit Findings ({analysisResult.results.recommendations.length})
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem" }}>
              {analysisResult.results.recommendations.map((rec, i) => (
                <div key={i} style={{ padding: "1rem", borderRadius: "8px", background: "rgba(15, 23, 42, 0.6)", border: "1px solid var(--border)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
                    <span className={`badge ${rec.severity.toLowerCase()}`}>{rec.severity}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{rec.category}</span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: "0.25rem" }}>{rec.title}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{rec.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
