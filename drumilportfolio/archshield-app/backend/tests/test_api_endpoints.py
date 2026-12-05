import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}

def test_root():
    response = client.get("/")
    assert response.status_code == 200
    assert "version" in response.json()

def test_scan_raw_endpoint():
    payload = {
        "content": 'resource "aws_security_group" "sg" { ingress { from_port = 22 to_port = 22 protocol = "tcp" cidr_blocks = ["0.0.0.0/0"] } }',
        "filename": "test.tf",
        "cloud_provider": "aws"
    }
    response = client.post("/api/v1/analysis/scan-raw", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "security_score" in data
    assert "cost_estimate" in data
    assert "results" in data
    recs = data["results"]["recommendations"]
    assert any(r["id"] == "SEC-001" for r in recs)

def test_synthesize_endpoint():
    payload = {
        "nodes": [
            {"id": "1", "type": "vpc", "data": {"label": "Main VPC"}},
            {"id": "2", "type": "database", "data": {"label": "Postgres DB"}}
        ],
        "edges": []
    }
    response = client.post("/api/v1/analysis/synthesize", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "terraform_code" in data
    assert 'resource "aws_vpc"' in data["terraform_code"]
    assert 'resource "aws_db_instance"' in data["terraform_code"]

def test_user_signup_and_login():
    import random
    rand_email = f"user_{random.randint(10000, 99999)}@archshield.io"
    signup_payload = {
        "email": rand_email,
        "password": "strongpassword123",
        "full_name": "Test Engineer"
    }
    signup_res = client.post("/api/v1/signup", json=signup_payload)
    assert signup_res.status_code in [200, 400]
    
    # Login
    login_res = client.post(
        "/api/v1/login/access-token",
        data={"username": rand_email, "password": "strongpassword123"}
    )
    assert login_res.status_code == 200
    token = login_res.json()["access_token"]
    assert token is not None

    # Test authenticated projects endpoint
    headers = {"Authorization": f"Bearer {token}"}
    proj_res = client.get("/api/v1/projects/", headers=headers)
    assert proj_res.status_code == 200
    assert isinstance(proj_res.json(), list)
