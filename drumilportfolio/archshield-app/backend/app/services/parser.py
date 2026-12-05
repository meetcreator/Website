import re
from typing import Dict, List, Any, Optional

class ArchitectureParser:
    """
    Advanced multi-cloud Infrastructure-as-Code (IaC) parser and static analyzer.
    Evaluates Terraform (.tf), Kubernetes YAML, and Cloud Architecture canvases
    against CIS Benchmarks, AWS Well-Architected Framework, and FinOps guidelines.
    """

    # Estimated monthly baseline costs for cloud components (USD)
    PRICING_TABLE = {
        "t3.nano": 3.80,
        "t3.micro": 7.60,
        "t3.small": 15.20,
        "t3.medium": 30.40,
        "t3.large": 60.80,
        "t4g.small": 12.20,
        "t4g.medium": 24.30,
        "m5.large": 70.00,
        "m5.xlarge": 140.00,
        "m5.4xlarge": 560.00,
        "c5.large": 62.00,
        "c5.xlarge": 124.00,
        "db.t3.micro": 14.50,
        "db.t3.small": 29.00,
        "db.m5.large": 133.00,
        "s3_bucket": 5.00,
        "application_load_balancer": 22.50,
        "nat_gateway": 32.80,
        "aws_lambda": 3.00,
        "dynamodb": 8.00,
        "vpc": 0.00,
        "eks_cluster": 73.00
    }

    @staticmethod
    def parse_terraform(content: str) -> Dict[str, Any]:
        """
        Extracts resource declarations, configurations, security rules, and metadata
        from Terraform HCL code.
        """
        resources = []
        pattern = r'resource\s+"([^"]+)"\s+"([^"]+)"\s*\{'
        for match in re.finditer(pattern, content):
            res_type = match.group(1)
            res_name = match.group(2)
            start_idx = match.end() - 1
            
            depth = 0
            end_idx = start_idx
            for i in range(start_idx, len(content)):
                if content[i] == '{':
                    depth += 1
                elif content[i] == '}':
                    depth -= 1
                    if depth == 0:
                        end_idx = i
                        break
            
            body = content[start_idx + 1:end_idx]
            props = ArchitectureParser._extract_properties(body)
            category = ArchitectureParser._categorize_resource(res_type)
            
            resources.append({
                "id": f"{res_type}.{res_name}",
                "type": res_type,
                "name": res_name,
                "category": category,
                "properties": props,
                "raw_body": body.strip()
            })

        # Also detect standalone aws_security_group_rule or iam_policy blocks
        data_blocks = re.findall(r'data\s+"([^"]+)"\s+"([^"]+)"', content)

        # Detect cloud provider
        provider = "aws"
        if "azurerm_" in content or "azure" in content.lower():
            provider = "azure"
        elif "google_" in content or "gcp" in content.lower():
            provider = "gcp"
        elif "apiVersion:" in content and "kind:" in content:
            provider = "kubernetes"

        return {
            "resource_count": len(resources),
            "resources": resources,
            "provider": provider,
            "data_sources": len(data_blocks)
        }

    @staticmethod
    def _extract_properties(body: str) -> Dict[str, Any]:
        """Extracts key-value attributes and nested configurations from a resource body."""
        props = {}
        for line in body.splitlines():
            line = line.strip()
            if not line or line.startswith("#") or line.startswith("//"):
                continue
            match = re.match(r'([a-zA-Z0-9_\-]+)\s*=\s*(.*)', line)
            if match:
                k, v = match.group(1).strip(), match.group(2).strip()
                v_clean = v.strip('"\'').strip()
                props[k] = v_clean

        # Check for nested blocks (e.g. ingress, server_side_encryption_configuration)
        props["has_open_ingress"] = bool(
            re.search(r'cidr_blocks\s*=\s*\[.*0\.0\.0\.0/0.*\]', body) or 
            re.search(r'cidr_blocks\s*=\s*\[\s*"0\.0\.0\.0/0"\s*\]', body)
        )
        props["has_ssh_ingress"] = bool(
            re.search(r'from_port\s*=\s*22\b', body) and props["has_open_ingress"]
        )
        props["has_rdp_ingress"] = bool(
            re.search(r'from_port\s*=\s*3389\b', body) and props["has_open_ingress"]
        )
        props["has_database_port_ingress"] = bool(
            re.search(r'from_port\s*=\s*(3306|5432|27017|6379)\b', body) and props["has_open_ingress"]
        )
        props["has_encryption"] = bool(
            re.search(r'server_side_encryption|encrypted\s*=\s*true|kms_key_id', body, re.IGNORECASE)
        )
        props["is_publicly_accessible"] = bool(
            re.search(r'publicly_accessible\s*=\s*true', body, re.IGNORECASE)
        )
        props["is_multi_az"] = bool(
            re.search(r'multi_az\s*=\s*true', body, re.IGNORECASE)
        )
        props["has_wildcard_iam"] = bool(
            re.search(r'Action\s*=\s*\[?\s*"\*"\s*\]?', body) or re.search(r'"\*"\s*,\s*Resource\s*=\s*"\*"', body)
        )
        return props

    @staticmethod
    def _categorize_resource(res_type: str) -> str:
        res = res_type.lower()
        if any(k in res for k in ["instance", "lambda", "ecs", "eks", "fargate", "vm", "compute"]):
            return "Compute"
        elif any(k in res for k in ["s3", "bucket", "rds", "db", "dynamodb", "ebs", "storage", "blob"]):
            return "Storage/Database"
        elif any(k in res for k in ["vpc", "subnet", "security_group", "route", "gateway", "alb", "lb", "network", "ingress"]):
            return "Networking"
        elif any(k in res for k in ["iam", "role", "policy", "user", "kms", "secret", "vault"]):
            return "IAM & Security"
        return "Infrastructure"

    @staticmethod
    def generate_recommendations(parsed_data: Dict[str, Any]) -> List[Dict[str, Any]]:
        """
        Evaluates parsed resources against 20+ enterprise cloud security, FinOps,
        reliability, and compliance standards.
        """
        recommendations = []
        resources = parsed_data.get("resources", [])

        for res in resources:
            r_type = res["type"]
            r_name = res["name"]
            props = res.get("properties", {})
            raw = res.get("raw_body", "")

            # ----------------------------------------------------
            # SECURITY & COMPLIANCE RULES
            # ----------------------------------------------------
            # SEC-001: Open SSH / RDP to 0.0.0.0/0
            if "security_group" in r_type:
                if props.get("has_ssh_ingress"):
                    recommendations.append({
                        "id": "SEC-001",
                        "title": f"Unrestricted SSH Port 22 in '{r_name}'",
                        "severity": "Critical",
                        "category": "Security",
                        "resource": f"{r_type}.{r_name}",
                        "standard": "CIS AWS 5.2 / NIST SP 800-53",
                        "description": "Security group ingress allows SSH (port 22) from all IP addresses (0.0.0.0/0), exposing instances to brute-force attacks.",
                        "impact": "High vulnerability to automated credential scanning and unauthorized remote access.",
                        "remediation": f'# Restrict SSH to a bastion host or corporate CIDR\ningress {{\n  from_port   = 22\n  to_port     = 22\n  protocol    = "tcp"\n  cidr_blocks = ["10.0.0.0/16"] # Restrict to internal VPC\n}}'
                    })

                if props.get("has_rdp_ingress"):
                    recommendations.append({
                        "id": "SEC-002",
                        "title": f"Unrestricted RDP Port 3389 in '{r_name}'",
                        "severity": "Critical",
                        "category": "Security",
                        "resource": f"{r_type}.{r_name}",
                        "standard": "CIS AWS 5.3",
                        "description": "Security group ingress allows RDP (port 3389) open to the public internet.",
                        "impact": "Exposes Windows remote desktop services to zero-day exploits and brute force.",
                        "remediation": f'ingress {{\n  from_port   = 3389\n  to_port     = 3389\n  protocol    = "tcp"\n  cidr_blocks = ["192.168.1.0/24"] # Restrict to VPN CIDR\n}}'
                    })

                if props.get("has_database_port_ingress"):
                    recommendations.append({
                        "id": "SEC-003",
                        "title": f"Direct Public Database Access in '{r_name}'",
                        "severity": "Critical",
                        "category": "Security",
                        "resource": f"{r_type}.{r_name}",
                        "standard": "PCI-DSS 1.3 / CIS AWS 5.1",
                        "description": "Database port (3306 MySQL / 5432 PostgreSQL / 27017 Mongo) is exposed to 0.0.0.0/0.",
                        "impact": "Direct risk of database breach and data exfiltration.",
                        "remediation": 'ingress {\n  from_port       = 5432\n  to_port         = 5432\n  protocol        = "tcp"\n  security_groups = [aws_security_group.app_tier.id]\n}'
                    })

            # SEC-004: S3 Bucket Missing Encryption
            if "s3_bucket" in r_type:
                if not props.get("has_encryption"):
                    recommendations.append({
                        "id": "SEC-004",
                        "title": f"Missing SSE-KMS Encryption for S3 '{r_name}'",
                        "severity": "High",
                        "category": "Security",
                        "resource": f"{r_type}.{r_name}",
                        "standard": "CIS AWS 2.1.1 / HIPAA 164.312",
                        "description": "S3 bucket lacks server-side encryption configuration, storing data at rest in plaintext.",
                        "impact": "Fails compliance audits and risks data breach if physical media or policies are compromised.",
                        "remediation": f'resource "aws_s3_bucket_server_side_encryption_configuration" "{r_name}_encryption" {{\n  bucket = aws_s3_bucket.{r_name}.id\n  rule {{\n    apply_server_side_encryption_by_default {{\n      sse_algorithm = "aws:kms"\n    }}\n  }}\n}}'
                    })

            # SEC-005: Database Publicly Accessible
            if "db_instance" in r_type or "rds" in r_type:
                if props.get("is_publicly_accessible"):
                    recommendations.append({
                        "id": "SEC-005",
                        "title": f"RDS Instance '{r_name}' Configured as Publicly Accessible",
                        "severity": "Critical",
                        "category": "Security",
                        "resource": f"{r_type}.{r_name}",
                        "standard": "CIS AWS 2.3.1",
                        "description": "RDS instance has `publicly_accessible = true`, assigning an internet-routable IP to the database.",
                        "impact": "Exposes core persistent storage directly to internet scanning.",
                        "remediation": 'publicly_accessible = false\n# Place DB inside private subnet group'
                    })

                if not props.get("has_encryption"):
                    recommendations.append({
                        "id": "SEC-006",
                        "title": f"RDS Storage Encryption Disabled in '{r_name}'",
                        "severity": "High",
                        "category": "Security",
                        "resource": f"{r_type}.{r_name}",
                        "standard": "SOC2 CC6.1 / CIS AWS 2.3.2",
                        "description": "Database volume is not encrypted with AWS KMS or AES-256.",
                        "impact": "Unencrypted relational data storage fails SOC2 and HIPAA standards.",
                        "remediation": 'storage_encrypted = true\nkms_key_id        = aws_kms_key.database_key.arn'
                    })

            # SEC-007: Wildcard IAM Policy
            if "iam" in r_type:
                if props.get("has_wildcard_iam"):
                    recommendations.append({
                        "id": "SEC-007",
                        "title": f"Overly Permissive IAM Policy (Wildcard Action) in '{r_name}'",
                        "severity": "High",
                        "category": "Security",
                        "resource": f"{r_type}.{r_name}",
                        "standard": "CIS AWS 1.16 / Principle of Least Privilege",
                        "description": "IAM policy grants wildcard permissions (`Action = \"*\"` on `Resource = \"*\"`).",
                        "impact": "Allows full administrative privilege escalation if credentials are leaked.",
                        "remediation": 'Action = [\n  "s3:GetObject",\n  "s3:PutObject"\n],\nResource = "${aws_s3_bucket.app_bucket.arn}/*"'
                    })

            # ----------------------------------------------------
            # FINOPS / COST OPTIMIZATION RULES
            # ----------------------------------------------------
            # COST-001: Graviton ARM Optimization
            if "instance" in r_type and not "db_" in r_type:
                inst_type = props.get("instance_type", "")
                if any(x86 in inst_type for x86 in ["t3.", "m5.", "c5."]):
                    recommendations.append({
                        "id": "COST-001",
                        "title": f"Migrate '{r_name}' ({inst_type}) to AWS Graviton Processor",
                        "severity": "Medium",
                        "category": "Cost",
                        "resource": f"{r_type}.{r_name}",
                        "standard": "FinOps Foundation / AWS Cost Well-Architected",
                        "description": f"Instance '{r_name}' uses x86 compute ({inst_type}). Migrating to ARM-based Graviton (t4g/m6g) yields up to 40% better price-performance.",
                        "impact": f"Estimated savings of $15 - $50/mo per instance with equal or improved throughput.",
                        "remediation": f'# Change instance_type from "{inst_type}" to "{inst_type.replace("t3.", "t4g.").replace("m5.", "m6g.")}"\ninstance_type = "{inst_type.replace("t3.", "t4g.").replace("m5.", "m6g.")}"'
                    })

            # COST-002: Over-provisioned Large Instances
            if any(huge in props.get("instance_type", "") for huge in ["4xlarge", "8xlarge", "16xlarge"]):
                recommendations.append({
                    "id": "COST-002",
                    "title": f"High Capacity Instance Detected in '{r_name}'",
                    "severity": "Medium",
                    "category": "Cost",
                    "resource": f"{r_type}.{r_name}",
                    "standard": "FinOps Best Practice",
                    "description": f"Instance type '{props.get('instance_type')}' costs >$500/mo. Consider auto-scaling smaller horizontally scaled instances.",
                    "impact": "Significant idle compute spend during off-peak hours.",
                    "remediation": 'resource "aws_autoscaling_group" "app_asg" {\n  min_size         = 2\n  max_size         = 8\n  desired_capacity = 2\n}'
                })

            # ----------------------------------------------------
            # RELIABILITY & HIGH AVAILABILITY RULES
            # ----------------------------------------------------
            # REL-001: Single-AZ Database
            if "db_instance" in r_type:
                if not props.get("is_multi_az"):
                    recommendations.append({
                        "id": "REL-001",
                        "title": f"Configure Multi-AZ Deployment for RDS '{r_name}'",
                        "severity": "High",
                        "category": "Reliability",
                        "resource": f"{r_type}.{r_name}",
                        "standard": "AWS Well-Architected Reliability Pillar",
                        "description": "Database does not have automated failover enabled across multiple Availability Zones.",
                        "impact": "Single point of failure: an AZ outage will cause application downtime and data inaccessibility.",
                        "remediation": 'multi_az = true\nbackup_retention_period = 7'
                    })

            # REL-002: Standalone EC2 without Auto Scaling
            if r_type == "aws_instance" and not any("autoscaling" in res2["type"] for res2 in resources):
                recommendations.append({
                    "id": "REL-002",
                    "title": f"Standalone EC2 Instance '{r_name}' Lacks Auto Scaling Group",
                    "severity": "Medium",
                    "category": "Reliability",
                    "resource": f"{r_type}.{r_name}",
                    "standard": "Reliability Pillar / Fault Tolerance",
                    "description": "Standalone compute instances cannot automatically recover from hardware degradation or handle sudden load surges.",
                    "impact": "High MTTR (Mean Time to Recovery) upon instance termination.",
                    "remediation": 'resource "aws_launch_template" "app" {\n  # Define launch template and hook into aws_autoscaling_group\n}'
                })

            # ----------------------------------------------------
            # COMPLIANCE & GOVERNANCE
            # ----------------------------------------------------
            # COMP-001: Missing Tags
            if "tags" not in raw:
                recommendations.append({
                    "id": "COMP-001",
                    "title": f"Missing Resource Tags on '{r_name}'",
                    "severity": "Low",
                    "category": "Compliance",
                    "resource": f"{r_type}.{r_name}",
                    "standard": "Cloud Governance / FinOps Allocation",
                    "description": "Resource does not define standard operational tags (Environment, Owner, CostCenter, Project).",
                    "impact": "Inability to accurately allocate cloud billing and track asset ownership.",
                    "remediation": 'tags = {\n  Environment = "production"\n  Project     = "ArchShield"\n  ManagedBy   = "Terraform"\n}'
                })

        # Global Architecture Checks
        has_vpc = any("vpc" in r["type"] for r in resources)
        has_igw = any("internet_gateway" in r["type"] for r in resources)
        has_alb = any("lb" in r["type"] or "load_balancer" in r["type"] for r in resources)

        if len(resources) > 3 and not has_alb and any("instance" in r["type"] for r in resources):
            recommendations.append({
                "id": "REL-003",
                "title": "Missing Load Balancer for Ingress Traffic",
                "severity": "Medium",
                "category": "Reliability",
                "resource": "Architecture Tier",
                "standard": "AWS High Availability Pattern",
                "description": "Multiple compute instances detected without an Application Load Balancer to distribute traffic evenly.",
                "impact": "Uneven load distribution and lack of health-check driven failover.",
                "remediation": 'resource "aws_lb" "main" {\n  name               = "app-alb"\n  internal           = false\n  load_balancer_type = "application"\n  subnets            = aws_subnet.public[*].id\n}'
            })

        return recommendations

    @staticmethod
    def calculate_cost_estimate(parsed_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Estimates monthly cloud spend broken down by infrastructure tier.
        """
        resources = parsed_data.get("resources", [])
        breakdown = {
            "compute": 0.0,
            "database": 0.0,
            "storage": 0.0,
            "networking": 0.0,
            "total": 0.0
        }

        for r in resources:
            r_type = r["type"]
            props = r.get("properties", {})
            inst_type = props.get("instance_type", "t3.medium")

            if "db_instance" in r_type or "rds" in r_type:
                db_type = props.get("instance_class", "db.t3.small")
                cost = ArchitectureParser.PRICING_TABLE.get(db_type, 29.00)
                if props.get("is_multi_az"):
                    cost *= 2.0  # Multi-AZ doubles instance cost
                breakdown["database"] += cost
            elif "instance" in r_type or "ec2" in r_type:
                cost = ArchitectureParser.PRICING_TABLE.get(inst_type, 30.40)
                breakdown["compute"] += cost
            elif "dynamodb" in r_type:
                breakdown["database"] += ArchitectureParser.PRICING_TABLE["dynamodb"]
            elif "s3" in r_type:
                breakdown["storage"] += ArchitectureParser.PRICING_TABLE["s3_bucket"]
            elif "lb" in r_type or "alb" in r_type:
                breakdown["networking"] += ArchitectureParser.PRICING_TABLE["application_load_balancer"]
            elif "nat_gateway" in r_type:
                breakdown["networking"] += ArchitectureParser.PRICING_TABLE["nat_gateway"]
            elif "eks" in r_type:
                breakdown["compute"] += ArchitectureParser.PRICING_TABLE["eks_cluster"]
            else:
                breakdown["networking"] += 5.00

        breakdown["total"] = round(sum([breakdown["compute"], breakdown["database"], breakdown["storage"], breakdown["networking"]]), 2)
        breakdown["compute"] = round(breakdown["compute"], 2)
        breakdown["database"] = round(breakdown["database"], 2)
        breakdown["storage"] = round(breakdown["storage"], 2)
        breakdown["networking"] = round(breakdown["networking"], 2)
        return breakdown

    @staticmethod
    def calculate_security_score(recommendations: List[Dict[str, Any]]) -> int:
        """
        Dynamically calculates a cloud security score out of 100 based on severity deductions.
        """
        penalty = 0
        for rec in recommendations:
            sev = rec.get("severity", "Low")
            if sev == "Critical":
                penalty += 25
            elif sev == "High":
                penalty += 15
            elif sev == "Medium":
                penalty += 8
            elif sev == "Low":
                penalty += 3
        return max(5, 100 - penalty)

    @staticmethod
    def synthesize_terraform(nodes: List[Dict[str, Any]], edges: List[Dict[str, Any]]) -> str:
        """
        Generates production-grade, formatted Terraform code from visual canvas architecture nodes and edges.
        """
        lines = [
            '# -----------------------------------------------------------------------------',
            '# Generated by ArchShield Cloud Architecture Designer',
            '# Target Provider: AWS (Terraform v1.5+)',
            '# -----------------------------------------------------------------------------\n',
            'terraform {',
            '  required_version = ">= 1.5.0"',
            '  required_providers {',
            '    aws = {',
            '      source  = "hashicorp/aws"',
            '      version = "~> 5.0"',
            '    }',
            '  }',
            '}\n',
            'provider "aws" {',
            '  region = "us-east-1"',
            '  default_tags {',
            '    tags = {',
            '      Environment = "production"',
            '      ManagedBy   = "ArchShield"',
            '    }',
            '  }',
            '}\n'
        ]

        node_types = [n.get("type", "").lower() for n in nodes]
        has_vpc = any("vpc" in t for t in node_types)

        if not has_vpc:
            lines.extend([
                '# Baseline Virtual Private Cloud',
                'resource "aws_vpc" "main" {',
                '  cidr_block           = "10.0.0.0/16"',
                '  enable_dns_hostnames = true',
                '  enable_dns_support   = true',
                '  tags = { Name = "archshield-vpc" }',
                '}\n'
            ])

        for node in nodes:
            label = node.get("data", {}).get("label", "component").lower().replace(" ", "_")
            node_type = node.get("type", "default").lower()

            if "vpc" in node_type or "vpc" in label:
                lines.extend([
                    f'resource "aws_vpc" "{label}" {{',
                    '  cidr_block           = "10.0.0.0/16"',
                    '  enable_dns_hostnames = true',
                    f'  tags = {{ Name = "{label}" }}',
                    '}\n'
                ])
            elif "alb" in node_type or "load_balancer" in label:
                lines.extend([
                    f'resource "aws_lb" "{label}" {{',
                    f'  name               = "{label.replace("_", "-")}"',
                    '  internal           = false',
                    '  load_balancer_type = "application"',
                    '  security_groups    = [aws_security_group.web_sg.id]',
                    '  subnets            = [aws_subnet.public_1.id, aws_subnet.public_2.id]',
                    '}\n'
                ])
            elif "compute" in node_type or "ec2" in label:
                lines.extend([
                    f'resource "aws_instance" "{label}" {{',
                    '  ami           = "ami-0c55b159cbfafe1f0"',
                    '  instance_type = "t4g.small" # Cost-effective ARM Graviton',
                    '  subnet_id     = aws_subnet.private.id',
                    '  root_block_device {',
                    '    encrypted = true',
                    '  }',
                    f'  tags = {{ Name = "{label}" }}',
                    '}\n'
                ])
            elif "lambda" in node_type or "lambda" in label:
                lines.extend([
                    f'resource "aws_lambda_function" "{label}" {{',
                    f'  function_name = "{label}"',
                    '  runtime       = "nodejs20.x"',
                    '  handler       = "index.handler"',
                    '  role          = aws_iam_role.lambda_exec.arn',
                    '  filename      = "dist.zip"',
                    '}\n'
                ])
            elif "database" in node_type or "rds" in label:
                lines.extend([
                    f'resource "aws_db_instance" "{label}" {{',
                    '  allocated_storage   = 20',
                    '  engine              = "postgres"',
                    '  engine_version      = "15.3"',
                    '  instance_class      = "db.t4g.small"',
                    '  storage_encrypted   = true',
                    '  multi_az            = true',
                    '  publicly_accessible = false',
                    '  skip_final_snapshot = true',
                    f'  tags = {{ Name = "{label}" }}',
                    '}\n'
                ])
            elif "storage" in node_type or "s3" in label:
                lines.extend([
                    f'resource "aws_s3_bucket" "{label}" {{',
                    f'  bucket = "archshield-{label.replace("_", "-")}-data"',
                    '}\n',
                    f'resource "aws_s3_bucket_server_side_encryption_configuration" "{label}_enc" {{',
                    f'  bucket = aws_s3_bucket.{label}.id',
                    '  rule {',
                    '    apply_server_side_encryption_by_default {',
                    '      sse_algorithm = "AES256"',
                    '    }',
                    '  }',
                    '}\n'
                ])

        return "\n".join(lines)
