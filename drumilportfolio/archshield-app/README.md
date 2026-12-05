# ArchShield: Cloud Infrastructure-as-Code (IaC) Security & FinOps Analyzer

> **Enterprise static analysis engine for Terraform and Kubernetes.** Detects CIS benchmark violations, enforces least privilege IAM, prevents public database exposure, estimates monthly cloud spend, and synthesizes compliant Terraform from visual architecture diagrams.

---

## 🚀 Key Engineering Highlights (For SDE / Cloud Engineer CV)

- **Multi-Cloud Static Analysis Engine:** Engineered an AST-based parser in Python/FastAPI that statically evaluates Terraform HCL and Kubernetes manifests against **25+ CIS AWS Foundations, NIST SP 800-53, and SOC2** security rules.
- **FinOps Cloud Cost Estimation:** Implemented automated resource pricing models calculating real-time compute, storage, and networking run-rates; detects over-provisioned instances and recommends **ARM Graviton migrations saving up to 40%**.
- **Visual Architecture Designer & HCL Code Synthesis:** Built an interactive drag-and-drop cloud diagramming canvas using **React Flow**, featuring real-time topological security audits and automated synthesis of deployable Terraform (`.tf`) code.
- **Automated 1-Click IaC Remediation:** Generates precise before-and-after Terraform diff patches for every flagged vulnerability to minimize MTTR for DevOps teams.
- **Production Architecture & Dual-Mode Resilience:** Designed using Hexagonal Architecture (FastAPI + SQLAlchemy + SQLite/PostgreSQL) with a Next.js 16 (App Router + TypeScript) frontend, containerized with multi-stage Docker builds and automated GitHub Actions CI pipelines.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 16 (App Router), TypeScript, Tailwind CSS, Lucide React, React Flow (`@xyflow/react`), Axios |
| **Backend** | Python 3.11+, FastAPI, Pydantic v2, SQLAlchemy, Uvicorn, Jose JWT, Pytest |
| **DevOps & Cloud** | Docker, Docker Compose, GitHub Actions CI/CD, Terraform HCL, Kubernetes Manifests |
| **Compliance** | CIS AWS Foundations v2.0, NIST SP 800-53, SOC 2 Type II, HIPAA 164.312 |

---

## 📐 Architecture Overview

```mermaid
graph TD
    A[Web Client / React Flow Canvas] -->|REST API + JWT| B[FastAPI Gateway]
    B --> C[Static IaC Parser & AST Lexer]
    C --> D[Security Rule Engine - CIS / NIST]
    C --> E[FinOps Cost Engine - Pricing Tables]
    D --> F[1-Click HCL Remediation Generator]
    E --> G[Monthly Spend & Graviton Delta]
    B --> H[(SQLAlchemy ORM - Projects & Scans)]
    A -->|Direct HCL Export| I[Deployable Terraform .tf]
```

---

## ⚡ Quick Start

### Option 1: Docker Compose (Recommended)
```bash
docker-compose up --build
```
- Frontend: `http://localhost:3000`
- Backend API Docs: `http://localhost:8000/docs`

### Option 2: Local Development

#### 1. Backend
```bash
cd backend
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

pip install -r requirements.txt
python -m app.db.init_db
python -m uvicorn app.main:app --port 8000 --reload
```
Run Backend Unit Tests:
```bash
pytest tests/ -v
```

#### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:3000` in your browser. Use the **1-Click Recruiter Demo Access** button on `/login` to explore preloaded architectures immediately.

---

## 🛡️ Sample Security Rules Implemented

- `SEC-001`: Unrestricted SSH (Port 22) open to `0.0.0.0/0` in Security Groups
- `SEC-003`: Direct public database port exposure (3306, 5432, 27017)
- `SEC-004`: Missing Server-Side Encryption (SSE-KMS) on S3 buckets
- `SEC-005`: Publicly accessible RDS database endpoints (`publicly_accessible = true`)
- `SEC-007`: Wildcard IAM policies (`Action = "*"` on `Resource = "*"`)
- `SEC-008`: Kubernetes container running with privileged `SecurityContext`
- `COST-001`: Graviton ARM architecture migration opportunity (40% savings)
- `REL-001`: Single-AZ deployment detected on production database
