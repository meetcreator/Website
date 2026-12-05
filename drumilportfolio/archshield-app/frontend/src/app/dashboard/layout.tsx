"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Terminal,
  Compass,
  AlertTriangle,
  History,
  Settings,
  HelpCircle,
  FolderGit2,
  LogOut,
  UserCheck,
} from "lucide-react";
import { api } from "@/lib/api";
import { Project, User } from "@/lib/types";

const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "IaC Analyzer", href: "/dashboard/analyze", icon: Terminal },
  { label: "Visual Designer", href: "/dashboard/designer", icon: Compass },
  { label: "Remediations", href: "/dashboard/recommendations", icon: AlertTriangle },
  { label: "Scan History", href: "/dashboard/history", icon: History },
  { label: "Cloud Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Help & Standards", href: "/dashboard/help", icon: HelpCircle },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUser(api.getCurrentUser());
    api.getProjects().then((projs) => {
      setProjects(projs);
      if (projs.length > 0) setSelectedProject(projs[0]);
    });
  }, []);

  const handleLogout = () => {
    api.logout();
    router.push("/login");
  };

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div>
          {/* Project Selector */}
          <div style={{ marginBottom: "1.5rem", padding: "0.75rem", borderRadius: "10px", background: "rgba(15, 23, 42, 0.75)", border: "1px solid var(--border)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--muted)", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.4rem" }}>
              <FolderGit2 size={13} /> Active Workspace
            </div>
            <select
              style={{ fontSize: "0.85rem", padding: "0.4rem 0.6rem", background: "rgba(30, 41, 59, 0.7)" }}
              value={selectedProject?.id || ""}
              onChange={(e) => {
                const p = projects.find((x) => x.id === Number(e.target.value));
                if (p) setSelectedProject(p);
              }}
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.cloud_provider.toUpperCase()})
                </option>
              ))}
            </select>
          </div>

          {/* Navigation Links */}
          <nav className="sidebar-nav">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  href={item.href}
                  key={item.href}
                  className={`sidebar-link ${isActive ? "active" : ""}`}
                >
                  <Icon size={17} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Profile Footer */}
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <div style={{ width: "30px", height: "30px", borderRadius: "50%", background: "rgba(56, 189, 248, 0.2)", color: "#38bdf8", display: "grid", placeItems: "center" }}>
                <UserCheck size={16} />
              </div>
              <div style={{ lineHeight: 1.2 }}>
                <div style={{ fontSize: "0.82rem", fontWeight: 600 }}>{user?.full_name || "Cloud Engineer"}</div>
                <div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>{user?.plan_type?.toUpperCase() || "DEMO"} TIER</div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              style={{ background: "transparent", border: "none", color: "var(--muted)", padding: "0.25rem", cursor: "pointer", boxShadow: "none" }}
              title="Sign Out"
            >
              <LogOut size={16} />
            </button>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.72rem", color: "#6ee7b7" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
            <span>Rule Engine Online</span>
          </div>
        </div>
      </aside>

      <section className="content-pane">{children}</section>
    </div>
  );
}
