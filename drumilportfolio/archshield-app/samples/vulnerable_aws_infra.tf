# Vulnerable AWS Architecture for ArchShield Testing
resource "aws_vpc" "main_vpc" {
  cidr_block = "10.0.0.0/16"
}

resource "aws_security_group" "web_insecure" {
  name        = "web-insecure"
  description = "Public security group with exposed SSH"
  vpc_id      = aws_vpc.main_vpc.id

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"] # CRITICAL: Port 22 open to entire internet
  }

  ingress {
    from_port   = 5432
    to_port     = 5432
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"] # CRITICAL: Postgres port exposed
  }
}

resource "aws_s3_bucket" "unencrypted_bucket" {
  bucket = "company-user-data-lake"
  # Missing: Server-side KMS encryption
}

resource "aws_db_instance" "single_az_database" {
  allocated_storage   = 100
  engine              = "postgres"
  instance_class      = "db.m5.large"
  publicly_accessible = true   # CRITICAL: Public DB endpoint
  multi_az            = false  # Reliability flaw: Single AZ
  storage_encrypted   = false  # Unencrypted database storage
}

resource "aws_instance" "overprovisioned_ec2" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "m5.4xlarge" # FinOps flaw: $560/mo compute without auto-scaling
}
