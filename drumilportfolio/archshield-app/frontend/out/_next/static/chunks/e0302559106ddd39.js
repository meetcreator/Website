(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,41929,e=>{"use strict";let r=(0,e.i(75254).default)("file-code",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}]]);e.s(["FileCode",()=>r],41929)},12426,e=>{"use strict";let r=(0,e.i(75254).default)("dollar-sign",[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]]);e.s(["DollarSign",()=>r],12426)},43531,e=>{"use strict";let r=(0,e.i(75254).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["Check",()=>r],43531)},74886,e=>{"use strict";let r=(0,e.i(75254).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["Copy",()=>r],74886)},16715,e=>{"use strict";let r=(0,e.i(75254).default)("refresh-cw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);e.s(["RefreshCw",()=>r],16715)},81418,e=>{"use strict";let r=(0,e.i(75254).default)("shield-check",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);e.s(["ShieldCheck",()=>r],81418)},72520,e=>{"use strict";let r=(0,e.i(75254).default)("arrow-right",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);e.s(["ArrowRight",()=>r],72520)},83086,e=>{"use strict";let r=(0,e.i(75254).default)("sparkles",[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]]);e.s(["Sparkles",()=>r],83086)},94871,e=>{"use strict";var r=e.i(43476),t=e.i(71645);let s=(0,e.i(75254).default)("cloud-upload",[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"m8 17 4-4 4 4",key:"1quai1"}]]);var i=e.i(41929),a=e.i(81418),o=e.i(12426),n=e.i(43531),l=e.i(74886),d=e.i(83086),c=e.i(72520),m=e.i(16715),p=e.i(9165);let u=[{id:"vulnerable_aws_web_app",name:"Vulnerable AWS 3-Tier Web App",provider:"aws",description:"Classic multi-tier architecture with open SSH port 22, unencrypted S3 storage, single-AZ RDS, and wildcard IAM.",riskProfile:"High Risk",code:`# Insecure AWS 3-Tier Web Application Infrastructure
resource "aws_vpc" "app_vpc" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
}

resource "aws_security_group" "web_sg" {
  name        = "web-insecure-sg"
  description = "Allows SSH and database access from entire world"
  vpc_id      = aws_vpc.app_vpc.id

  # CRITICAL: Port 22 open to 0.0.0.0/0
  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # CRITICAL: Database port exposed publicly
  ingress {
    from_port   = 5432
    to_port     = 5432
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_s3_bucket" "customer_documents" {
  bucket = "prod-customer-sensitive-archive"
  # Missing: server-side encryption configuration (SSE-KMS)
}

resource "aws_db_instance" "prod_database" {
  allocated_storage   = 100
  engine              = "postgres"
  engine_version      = "15.3"
  instance_class      = "db.m5.large"
  publicly_accessible = true   # CRITICAL: Public DB endpoint
  multi_az            = false  # Single Point of Failure
  storage_encrypted   = false  # Unencrypted storage
  skip_final_snapshot = true
}

resource "aws_instance" "legacy_web_app" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "m5.4xlarge" # COST RISK: Over-provisioned x86 compute ($560/mo)
  vpc_security_group_ids = [aws_security_group.web_sg.id]
}

resource "aws_iam_role_policy" "admin_wildcard" {
  name = "overly_permissive_access"
  role = "app-backend-role"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action   = "*"
        Effect   = "Allow"
        Resource = "*"
      }
    ]
  })
}
`},{id:"secure_serverless_api",name:"Well-Architected Serverless Microservice",provider:"aws",description:"Modern, cost-efficient serverless backend with API Gateway, ARM Graviton Lambda, encrypted DynamoDB, and least privilege.",riskProfile:"Optimized",code:`# Secure & FinOps-Optimized AWS Serverless Architecture
resource "aws_vpc" "isolated_vpc" {
  cidr_block           = "172.16.0.0/16"
  enable_dns_hostnames = true
  tags = {
    Environment = "production"
    Owner       = "platform-team"
  }
}

resource "aws_security_group" "lambda_sg" {
  name        = "lambda-egress-only-sg"
  description = "Strict egress security group for microservice"
  vpc_id      = aws_vpc.isolated_vpc.id

  egress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["172.16.0.0/16"]
  }
}

resource "aws_dynamodb_table" "orders_table" {
  name         = "production-orders"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "order_id"

  server_side_encryption {
    enabled     = true
    kms_key_arn = "arn:aws:kms:us-east-1:123456789012:key/orders"
  }

  point_in_time_recovery {
    enabled = true
  }

  tags = {
    Environment = "production"
    Compliance  = "SOC2"
  }
}

resource "aws_lambda_function" "order_processor" {
  function_name = "order-processor-fn"
  runtime       = "nodejs20.x"
  architectures = ["arm64"] # Graviton2 40% cost reduction
  memory_size   = 512
  timeout       = 15

  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.orders_table.name
    }
  }

  tags = {
    Environment = "production"
  }
}
`},{id:"insecure_k8s_deployment",name:"Kubernetes Production Manifest (Misconfigured)",provider:"kubernetes",description:"Cloud-native Kubernetes deployment with root container execution, missing CPU/RAM limits, and privileged capabilities.",riskProfile:"Critical Compliance Gaps",code:`# Insecure Kubernetes Deployment Manifest
apiVersion: apps/v1
kind: Deployment
metadata:
  name: payment-gateway-backend
  namespace: default
  labels:
    app: payment-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: payment-api
  template:
    metadata:
      labels:
        app: payment-api
    spec:
      hostNetwork: true # HIGH: Bypasses container network isolation
      containers:
      - name: payment-core
        image: payment-core:v1.2.0
        securityContext:
          privileged: true           # CRITICAL: Root host level access
          runAsNonRoot: false        # Runs as UID 0 (root)
          readOnlyRootFilesystem: false
        # Missing: resources.limits and resources.requests (FinOps & OOM Risk)
        ports:
        - containerPort: 8080
`},{id:"fintech_production_vpc",name:"High-Availability FinTech AWS Cloud",provider:"aws",description:"Enterprise banking grade setup with Multi-AZ ALB, KMS-encrypted Aurora PostgreSQL, and private compute tiers.",riskProfile:"Optimized",code:`# Enterprise High-Availability Banking Architecture
resource "aws_vpc" "enterprise_vpc" {
  cidr_block           = "10.100.0.0/16"
  enable_dns_hostnames = true
  enable_dns_support   = true
  tags = {
    Environment = "production"
    CostCenter  = "CoreBanking-04"
  }
}

resource "aws_lb" "external_alb" {
  name               = "banking-ingress-alb"
  internal           = false
  load_balancer_type = "application"
  subnets            = ["subnet-pub1", "subnet-pub2"]
  enable_deletion_protection = true

  tags = {
    Environment = "production"
  }
}

resource "aws_db_instance" "aurora_postgres" {
  allocated_storage   = 250
  engine              = "postgres"
  engine_version      = "15.4"
  instance_class      = "db.t4g.medium" # Graviton compute
  multi_az            = true           # Automated failover
  storage_encrypted   = true           # KMS at-rest encryption
  publicly_accessible = false          # Isolated private DB
  backup_retention_period = 30
  tags = {
    Environment = "production"
    Compliance  = "PCI-DSS-4.0"
  }
}

resource "aws_s3_bucket" "audit_trail" {
  bucket = "fintech-immutable-audit-records"
  tags = {
    Environment = "production"
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "audit_encryption" {
  bucket = aws_s3_bucket.audit_trail.id
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "aws:kms"
    }
  }
}
`}];function g(){let[e,g]=(0,t.useState)("presets"),[h,y]=(0,t.useState)(u[0]),[f,b]=(0,t.useState)(u[0].code),[x,v]=(0,t.useState)(!1),[_,j]=(0,t.useState)(""),[k,S]=(0,t.useState)(null),[w,C]=(0,t.useState)(null),[z,A]=(0,t.useState)("All"),R=async(e,r)=>{v(!0),j("Lexing AST & extracting declared cloud components..."),await new Promise(e=>setTimeout(e,400)),j("Evaluating against CIS AWS Foundations & NIST SP 800-53..."),await new Promise(e=>setTimeout(e,400)),j("Calculating monthly FinOps pricing model & Graviton savings..."),await new Promise(e=>setTimeout(e,400));try{let t=await p.api.scanRaw(e,r);S(t)}catch(e){console.error(e)}finally{v(!1),j("")}},M=(k?.results.recommendations||[]).filter(e=>"All"===z||e.category===z);return(0,r.jsxs)("div",{children:[(0,r.jsxs)("div",{style:{marginBottom:"2rem"},children:[(0,r.jsx)("h1",{style:{fontSize:"2rem",fontWeight:800,margin:"0 0 0.35rem"},children:"Infrastructure-as-Code Static Analyzer"}),(0,r.jsx)("p",{style:{color:"var(--muted)",margin:0,fontSize:"0.95rem"},children:"Scan Terraform HCL, Kubernetes YAML, and CloudFormation for security vulnerabilities, compliance gaps, and FinOps waste."})]}),(0,r.jsxs)("div",{className:"card",style:{marginBottom:"2rem",padding:"1.5rem"},children:[(0,r.jsxs)("div",{className:"tabs",children:[(0,r.jsxs)("button",{className:`tab-btn ${"presets"===e?"active":""}`,onClick:()=>g("presets"),children:[(0,r.jsx)(d.Sparkles,{size:16,style:{display:"inline",marginRight:"6px"}}),"Curated Benchmark Presets"]}),(0,r.jsxs)("button",{className:`tab-btn ${"editor"===e?"active":""}`,onClick:()=>g("editor"),children:[(0,r.jsx)(i.FileCode,{size:16,style:{display:"inline",marginRight:"6px"}}),"Raw Code Editor / Paste"]}),(0,r.jsxs)("button",{className:`tab-btn ${"upload"===e?"active":""}`,onClick:()=>g("upload"),children:[(0,r.jsx)(s,{size:16,style:{display:"inline",marginRight:"6px"}}),"File Upload (.tf, .yaml)"]})]}),"presets"===e&&(0,r.jsxs)("div",{children:[(0,r.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:"1rem",marginBottom:"1.5rem"},children:u.map(e=>{let t=h.id===e.id;return(0,r.jsxs)("div",{onClick:()=>{y(e),b(e.code)},style:{padding:"1rem",borderRadius:"10px",cursor:"pointer",border:t?"2px solid #38bdf8":"1px solid var(--border)",background:t?"rgba(56, 189, 248, 0.1)":"rgba(15, 23, 42, 0.5)",transition:"all 0.2s ease"},children:[(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.4rem"},children:[(0,r.jsx)("span",{className:"badge medium",style:{fontSize:"0.65rem"},children:e.provider.toUpperCase()}),(0,r.jsx)("span",{className:`badge ${"High Risk"===e.riskProfile?"critical":"Optimized"===e.riskProfile?"success":"high"}`,style:{fontSize:"0.65rem"},children:e.riskProfile})]}),(0,r.jsx)("div",{style:{fontWeight:700,fontSize:"0.92rem",marginBottom:"0.3rem"},children:e.name}),(0,r.jsx)("div",{style:{fontSize:"0.78rem",color:"var(--muted)",lineHeight:1.4},children:e.description})]},e.id)})}),(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem"},children:[(0,r.jsxs)("div",{style:{fontSize:"0.85rem",color:"var(--muted)"},children:["Selected: ",(0,r.jsx)("strong",{style:{color:"var(--text)"},children:h.name})," (",h.code.split("\n").length," lines)"]}),(0,r.jsx)("button",{className:"button",onClick:()=>R(h.code,`${h.id}.tf`),disabled:x,children:x?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(m.RefreshCw,{className:"animate-spin",size:16})," Scanning..."]}):(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(a.ShieldCheck,{size:16})," Run Full Security & Cost Audit ",(0,r.jsx)(c.ArrowRight,{size:16})]})})]})]}),"editor"===e&&(0,r.jsxs)("div",{children:[(0,r.jsx)("textarea",{rows:12,value:f,onChange:e=>b(e.target.value),placeholder:"Paste your Terraform HCL or Kubernetes YAML manifest here...",style:{fontFamily:"ui-monospace, Menlo, Monaco, Consolas, monospace",fontSize:"0.85rem",lineHeight:1.5,background:"#060910",marginBottom:"1rem"}}),(0,r.jsx)("div",{style:{display:"flex",justifyContent:"flex-end"},children:(0,r.jsx)("button",{className:"button",onClick:()=>R(f,"custom-architecture.tf"),disabled:x||!f.trim(),children:x?"Evaluating Rules...":"Scan Architecture"})})]}),"upload"===e&&(0,r.jsxs)("div",{style:{border:"2px dashed var(--border)",borderRadius:"12px",padding:"3rem 1.5rem",textAlign:"center",background:"rgba(10, 16, 28, 0.4)"},children:[(0,r.jsx)(s,{size:44,color:"#38bdf8",style:{margin:"0 auto 1rem"}}),(0,r.jsx)("h3",{style:{margin:"0 0 0.5rem",fontSize:"1.1rem"},children:"Select or Drop Infrastructure Files"}),(0,r.jsxs)("p",{style:{color:"var(--muted)",fontSize:"0.85rem",margin:"0 auto 1.5rem",maxWidth:"420px"},children:["Supported file formats: ",(0,r.jsx)("code",{style:{color:"#38bdf8"},children:".tf"})," (Terraform), ",(0,r.jsx)("code",{style:{color:"#38bdf8"},children:".yaml"})," (Kubernetes), or ",(0,r.jsx)("code",{style:{color:"#38bdf8"},children:".json"})," (CloudFormation)."]}),(0,r.jsx)("input",{type:"file",accept:".tf,.yaml,.yml,.json",id:"fileUpload",style:{display:"none"},onChange:async e=>{if(e.target.files&&e.target.files[0]){let r=e.target.files[0],t=await r.text();b(t),R(t,r.name)}}}),(0,r.jsx)("label",{htmlFor:"fileUpload",className:"button secondary",children:"Browse Files from Computer"})]}),x&&(0,r.jsxs)("div",{style:{marginTop:"1.25rem",padding:"1rem",borderRadius:"8px",background:"rgba(56, 189, 248, 0.1)",border:"1px solid rgba(56, 189, 248, 0.25)",display:"flex",alignItems:"center",gap:"0.75rem"},children:[(0,r.jsx)(m.RefreshCw,{className:"animate-spin",size:18,color:"#38bdf8"}),(0,r.jsx)("span",{style:{fontSize:"0.88rem",color:"#bae6fd",fontWeight:600},children:_})]})]}),k&&(0,r.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"1.75rem"},children:[(0,r.jsxs)("div",{className:"card",style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:"1.5rem"},children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("div",{style:{fontSize:"0.78rem",color:"var(--muted)",textTransform:"uppercase",fontWeight:700},children:"Security Score"}),(0,r.jsxs)("div",{style:{fontSize:"2.4rem",fontWeight:900,color:k.security_score>=80?"#10b981":k.security_score>=60?"#f59e0b":"#f43f5e"},children:[k.security_score,(0,r.jsx)("span",{style:{fontSize:"1rem",color:"var(--muted)"},children:"/100"})]})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("div",{style:{fontSize:"0.78rem",color:"var(--muted)",textTransform:"uppercase",fontWeight:700},children:"Monthly Cloud Run-Rate"}),(0,r.jsxs)("div",{style:{fontSize:"2.4rem",fontWeight:900,color:"#f8fafc"},children:["$",k.cost_estimate.toFixed(2),(0,r.jsx)("span",{style:{fontSize:"1rem",color:"var(--muted)"},children:"/mo"})]})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("div",{style:{fontSize:"0.78rem",color:"var(--muted)",textTransform:"uppercase",fontWeight:700},children:"Parsed Cloud Components"}),(0,r.jsx)("div",{style:{fontSize:"2.4rem",fontWeight:900,color:"#38bdf8"},children:k.results.resource_count||k.results.resources.length})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("div",{style:{fontSize:"0.78rem",color:"var(--muted)",textTransform:"uppercase",fontWeight:700},children:"Actionable Findings"}),(0,r.jsx)("div",{style:{fontSize:"2.4rem",fontWeight:900,color:"#f59e0b"},children:k.results.recommendations.length})]})]}),k.results.cost_breakdown&&(0,r.jsxs)("div",{className:"card",children:[(0,r.jsxs)("h3",{style:{margin:"0 0 1rem",fontSize:"1.1rem",display:"flex",alignItems:"center",gap:"0.5rem"},children:[(0,r.jsx)(o.DollarSign,{size:18,color:"#10b981"})," FinOps Estimated Monthly Infrastructure Cost Breakdown"]}),(0,r.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(160px, 1fr))",gap:"1rem"},children:[(0,r.jsxs)("div",{style:{padding:"0.85rem",background:"rgba(15, 23, 42, 0.6)",borderRadius:"8px",border:"1px solid var(--border)"},children:[(0,r.jsx)("div",{style:{fontSize:"0.75rem",color:"var(--muted)"},children:"Compute (EC2/Lambda/EKS)"}),(0,r.jsxs)("div",{style:{fontSize:"1.3rem",fontWeight:700,color:"#f8fafc"},children:["$",k.results.cost_breakdown.compute.toFixed(2)]})]}),(0,r.jsxs)("div",{style:{padding:"0.85rem",background:"rgba(15, 23, 42, 0.6)",borderRadius:"8px",border:"1px solid var(--border)"},children:[(0,r.jsx)("div",{style:{fontSize:"0.75rem",color:"var(--muted)"},children:"Databases (RDS/Dynamo)"}),(0,r.jsxs)("div",{style:{fontSize:"1.3rem",fontWeight:700,color:"#f8fafc"},children:["$",k.results.cost_breakdown.database.toFixed(2)]})]}),(0,r.jsxs)("div",{style:{padding:"0.85rem",background:"rgba(15, 23, 42, 0.6)",borderRadius:"8px",border:"1px solid var(--border)"},children:[(0,r.jsx)("div",{style:{fontSize:"0.75rem",color:"var(--muted)"},children:"Storage (S3/EBS)"}),(0,r.jsxs)("div",{style:{fontSize:"1.3rem",fontWeight:700,color:"#f8fafc"},children:["$",k.results.cost_breakdown.storage.toFixed(2)]})]}),(0,r.jsxs)("div",{style:{padding:"0.85rem",background:"rgba(15, 23, 42, 0.6)",borderRadius:"8px",border:"1px solid var(--border)"},children:[(0,r.jsx)("div",{style:{fontSize:"0.75rem",color:"var(--muted)"},children:"Networking & ALBs"}),(0,r.jsxs)("div",{style:{fontSize:"1.3rem",fontWeight:700,color:"#f8fafc"},children:["$",k.results.cost_breakdown.networking.toFixed(2)]})]})]})]}),(0,r.jsxs)("div",{children:[(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1rem",flexWrap:"wrap",gap:"0.75rem"},children:[(0,r.jsxs)("h3",{style:{margin:0,fontSize:"1.25rem"},children:["Identified Vulnerabilities & Remediations (",M.length,")"]}),(0,r.jsx)("div",{style:{display:"flex",gap:"0.5rem"},children:["All","Security","Cost","Reliability","Compliance"].map(e=>(0,r.jsx)("button",{onClick:()=>A(e),className:"button small",style:{background:z===e?"#38bdf8":"rgba(30, 41, 59, 0.6)",color:z===e?"#030712":"var(--muted)",border:"1px solid var(--border)",boxShadow:"none"},children:e},e))})]}),(0,r.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"1.25rem"},children:M.map(e=>(0,r.jsxs)("div",{className:"card",style:{padding:"1.5rem"},children:[(0,r.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"0.75rem",marginBottom:"0.75rem"},children:[(0,r.jsxs)("div",{children:[(0,r.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"0.6rem",marginBottom:"0.35rem"},children:[(0,r.jsx)("span",{className:`badge ${e.severity.toLowerCase()}`,children:e.severity}),(0,r.jsx)("span",{style:{fontSize:"0.78rem",color:"var(--muted)",fontWeight:600},children:e.id}),e.standard&&(0,r.jsx)("span",{style:{fontSize:"0.78rem",color:"#38bdf8",background:"rgba(56, 189, 248, 0.1)",padding:"0.15rem 0.5rem",borderRadius:"4px"},children:e.standard})]}),(0,r.jsx)("h4",{style:{margin:0,fontSize:"1.1rem"},children:e.title})]}),(0,r.jsxs)("span",{style:{fontSize:"0.82rem",color:"var(--muted)",background:"rgba(15, 23, 42, 0.8)",padding:"0.3rem 0.6rem",borderRadius:"6px"},children:["Target: ",(0,r.jsx)("code",{style:{color:"#38bdf8"},children:e.resource})]})]}),(0,r.jsx)("p",{style:{color:"var(--text)",fontSize:"0.92rem",lineHeight:1.6,margin:"0 0 0.5rem"},children:e.description}),e.impact&&(0,r.jsxs)("div",{style:{fontSize:"0.84rem",color:"#fca5a5",marginBottom:"1rem"},children:[(0,r.jsx)("strong",{children:"Impact:"})," ",e.impact]}),e.remediation&&(0,r.jsxs)("div",{className:"code-box",children:[(0,r.jsxs)("div",{className:"code-header",children:[(0,r.jsx)("span",{children:"Automated Infrastructure Fix (Terraform HCL)"}),(0,r.jsx)("button",{className:"button small secondary",style:{padding:"0.25rem 0.6rem",fontSize:"0.75rem"},onClick:()=>{var r,t;return r=e.remediation,t=e.id,void(navigator.clipboard.writeText(r),C(t),setTimeout(()=>C(null),2e3))},children:w===e.id?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(n.Check,{size:13,color:"#10b981"})," Copied"]}):(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(l.Copy,{size:13})," Copy HCL Fix"]})})]}),(0,r.jsx)("pre",{className:"code-content",style:{margin:0,color:"#86efac"},children:e.remediation})]})]},e.id))})]})]})]})}e.s(["default",()=>g],94871)}]);