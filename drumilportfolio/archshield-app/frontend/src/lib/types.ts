export type Severity = "Critical" | "High" | "Medium" | "Low";
export type Category = "Security" | "Cost" | "Reliability" | "Compliance" | "General";
export type CloudProvider = "aws" | "azure" | "gcp" | "kubernetes";

export interface Recommendation {
  id: string;
  title: string;
  severity: Severity;
  category: Category;
  resource: string;
  standard?: string;
  description: string;
  impact?: string;
  remediation?: string;
}

export interface CostBreakdown {
  compute: number;
  database: number;
  storage: number;
  networking: number;
  total: number;
}

export interface ResourceItem {
  id?: string;
  type: string;
  name: string;
  category: string;
  properties?: Record<string, any>;
}

export interface AnalysisResults {
  resources: ResourceItem[];
  recommendations: Recommendation[];
  cost_breakdown?: CostBreakdown;
  resource_count?: number;
  provider?: string;
  summary: string;
  filename?: string;
}

export interface Analysis {
  id: number;
  project_id: number;
  raw_content: string;
  security_score: number;
  cost_estimate: number;
  results: AnalysisResults;
  created_at: string;
}

export interface Project {
  id: number;
  name: string;
  description?: string;
  cloud_provider: CloudProvider;
  owner_id: number;
  created_at: string;
  updated_at?: string;
}

export interface User {
  id: number;
  email: string;
  full_name?: string;
  plan_type: string;
  is_active: boolean;
}
