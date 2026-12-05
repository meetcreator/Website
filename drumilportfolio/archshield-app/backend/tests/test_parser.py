import pytest
from app.services.parser import ArchitectureParser

SAMPLE_VULNERABLE_TF = """
resource "aws_security_group" "web_sg" {
  name        = "web-sg"
  description = "Public security group"
  vpc_id      = "vpc-12345"

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 5432
    to_port     = 5432
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_s3_bucket" "data_lake" {
  bucket = "company-sensitive-data"
}

resource "aws_db_instance" "prod_db" {
  allocated_storage   = 100
  engine              = "postgres"
  instance_class      = "db.m5.large"
  publicly_accessible = true
  multi_az            = false
}

resource "aws_instance" "app_server" {
  ami           = "ami-12345678"
  instance_type = "m5.large"
}
"""

def test_parse_terraform_resources():
    parsed = ArchitectureParser.parse_terraform(SAMPLE_VULNERABLE_TF)
    assert parsed["resource_count"] == 4
    assert parsed["provider"] == "aws"
    
    types = [r["type"] for r in parsed["resources"]]
    assert "aws_security_group" in types
    assert "aws_s3_bucket" in types
    assert "aws_db_instance" in types
    assert "aws_instance" in types

def test_security_vulnerabilities_detection():
    parsed = ArchitectureParser.parse_terraform(SAMPLE_VULNERABLE_TF)
    recommendations = ArchitectureParser.generate_recommendations(parsed)
    
    rec_ids = [r["id"] for r in recommendations]
    # Check that open SSH was flagged
    assert "SEC-001" in rec_ids
    # Check that open DB port was flagged
    assert "SEC-003" in rec_ids
    # Check that unencrypted S3 was flagged
    assert "SEC-004" in rec_ids
    # Check that publicly accessible RDS was flagged
    assert "SEC-005" in rec_ids
    # Check that Single-AZ was flagged
    assert "REL-001" in rec_ids
    # Check that Graviton migration was suggested
    assert "COST-001" in rec_ids

def test_cost_calculation():
    parsed = ArchitectureParser.parse_terraform(SAMPLE_VULNERABLE_TF)
    cost = ArchitectureParser.calculate_cost_estimate(parsed)
    assert cost["compute"] > 0
    assert cost["database"] > 0
    assert cost["storage"] > 0
    assert cost["total"] > 100

def test_security_score():
    parsed = ArchitectureParser.parse_terraform(SAMPLE_VULNERABLE_TF)
    recommendations = ArchitectureParser.generate_recommendations(parsed)
    score = ArchitectureParser.calculate_security_score(recommendations)
    # Severe vulnerabilities should drop the score significantly
    assert score < 60

def test_terraform_synthesis():
    nodes = [
        {"id": "1", "type": "vpc", "data": {"label": "Production VPC"}},
        {"id": "2", "type": "alb", "data": {"label": "Public ALB"}},
        {"id": "3", "type": "compute", "data": {"label": "API Service"}},
        {"id": "4", "type": "database", "data": {"label": "Primary Aurora DB"}}
    ]
    edges = [{"id": "e1-2", "source": "1", "target": "2"}]
    tf_code = ArchitectureParser.synthesize_terraform(nodes, edges)
    assert 'resource "aws_vpc"' in tf_code
    assert 'resource "aws_lb"' in tf_code
    assert 'resource "aws_instance"' in tf_code
    assert 'resource "aws_db_instance"' in tf_code
