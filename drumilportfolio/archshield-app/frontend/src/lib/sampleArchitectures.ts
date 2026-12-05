export interface SampleArchitecture {
  id: string;
  name: string;
  provider: "aws" | "azure" | "gcp" | "kubernetes";
  description: string;
  riskProfile: "High Risk" | "Optimized" | "Critical Compliance Gaps";
  code: string;
}

export const SAMPLE_ARCHITECTURES: SampleArchitecture[] = [
  {
    id: "vulnerable_aws_web_app",
    name: "Vulnerable AWS 3-Tier Web App",
    provider: "aws",
    description: "Classic multi-tier architecture with open SSH port 22, unencrypted S3 storage, single-AZ RDS, and wildcard IAM.",
    riskProfile: "High Risk",
    code: `# Insecure AWS 3-Tier Web Application Infrastructure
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
`
  },
  {
    id: "secure_serverless_api",
    name: "Well-Architected Serverless Microservice",
    provider: "aws",
    description: "Modern, cost-efficient serverless backend with API Gateway, ARM Graviton Lambda, encrypted DynamoDB, and least privilege.",
    riskProfile: "Optimized",
    code: `# Secure & FinOps-Optimized AWS Serverless Architecture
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
`
  },
  {
    id: "insecure_k8s_deployment",
    name: "Kubernetes Production Manifest (Misconfigured)",
    provider: "kubernetes",
    description: "Cloud-native Kubernetes deployment with root container execution, missing CPU/RAM limits, and privileged capabilities.",
    riskProfile: "Critical Compliance Gaps",
    code: `# Insecure Kubernetes Deployment Manifest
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
`
  },
  {
    id: "fintech_production_vpc",
    name: "High-Availability FinTech AWS Cloud",
    provider: "aws",
    description: "Enterprise banking grade setup with Multi-AZ ALB, KMS-encrypted Aurora PostgreSQL, and private compute tiers.",
    riskProfile: "Optimized",
    code: `# Enterprise High-Availability Banking Architecture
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
`
  }
];
