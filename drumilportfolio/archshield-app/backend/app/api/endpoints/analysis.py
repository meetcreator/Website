from typing import Any, List, Optional, Dict
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from app.api import deps
from app.models import models
from app.schemas import schemas
from app.services.parser import ArchitectureParser

router = APIRouter()

@router.post("/scan-raw", response_model=schemas.Analysis)
def scan_raw_architecture(
    *,
    db: Session = Depends(deps.get_db),
    scan_req: schemas.ScanRawRequest,
    current_user: Optional[models.User] = Depends(deps.get_current_user_optional),
) -> Any:
    """
    Directly scans raw Terraform HCL or Kubernetes YAML code without needing file uploads.
    Supports both logged-in users and portfolio guest evaluators.
    """
    content = scan_req.content
    if not content or not content.strip():
        raise HTTPException(status_code=400, detail="Code content cannot be empty")

    parsed_data = ArchitectureParser.parse_terraform(content)
    recommendations = ArchitectureParser.generate_recommendations(parsed_data)
    cost_data = ArchitectureParser.calculate_cost_estimate(parsed_data)
    security_score = ArchitectureParser.calculate_security_score(recommendations)

    results = {
        "resources": parsed_data["resources"],
        "recommendations": recommendations,
        "cost_breakdown": cost_data,
        "resource_count": parsed_data["resource_count"],
        "provider": parsed_data["provider"],
        "summary": f"Detected {parsed_data['resource_count']} resources across {parsed_data['provider'].upper()}."
    }

    project_id = scan_req.project_id
    if project_id and current_user:
        project = db.query(models.Project).filter(models.Project.id == project_id).first()
        if project and project.owner_id == current_user.id:
            analysis_obj = models.Analysis(
                project_id=project_id,
                raw_content=content[:1500],
                security_score=security_score,
                cost_estimate=cost_data["total"],
                results=results
            )
            db.add(analysis_obj)
            db.commit()
            db.refresh(analysis_obj)
            return analysis_obj

    # Guest / evaluation response
    return {
        "id": 999,
        "project_id": project_id or 1,
        "raw_content": content[:1500],
        "security_score": security_score,
        "cost_estimate": cost_data["total"],
        "results": results,
        "created_at": datetime.now(timezone.utc)
    }

@router.post("/upload/{project_id}", response_model=schemas.Analysis)
async def upload_architecture(
    *,
    db: Session = Depends(deps.get_db),
    project_id: int,
    file: UploadFile = File(...),
    current_user: models.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Upload an architecture file (.tf, .json, .yaml) and trigger automated rule engine scan.
    """
    project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    if project.owner_id != current_user.id:
        raise HTTPException(status_code=400, detail="Not enough permissions")
    
    content = await file.read()
    content_str = content.decode("utf-8")
    
    parsed_data = ArchitectureParser.parse_terraform(content_str)
    recommendations = ArchitectureParser.generate_recommendations(parsed_data)
    cost_data = ArchitectureParser.calculate_cost_estimate(parsed_data)
    security_score = ArchitectureParser.calculate_security_score(recommendations)
    
    analysis_obj = models.Analysis(
        project_id=project_id,
        raw_content=content_str[:1500],
        security_score=security_score,
        cost_estimate=cost_data["total"],
        results={
            "resources": parsed_data["resources"],
            "recommendations": recommendations,
            "cost_breakdown": cost_data,
            "resource_count": parsed_data["resource_count"],
            "provider": parsed_data["provider"],
            "filename": file.filename,
            "summary": f"Analyzed {file.filename}: found {len(recommendations)} recommendations across {parsed_data['resource_count']} resources."
        }
    )
    
    db.add(analysis_obj)
    db.commit()
    db.refresh(analysis_obj)
    return analysis_obj

@router.get("/{project_id}/latest", response_model=schemas.Analysis)
def get_latest_analysis(
    *,
    db: Session = Depends(deps.get_db),
    project_id: int,
    current_user: models.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Get the latest analysis for a project.
    """
    project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not project or project.owner_id != current_user.id:
        raise HTTPException(status_code=404, detail="Project not found")
        
    analysis = db.query(models.Analysis).filter(models.Analysis.project_id == project_id).order_by(models.Analysis.created_at.desc()).first()
    if not analysis:
        raise HTTPException(status_code=404, detail="No analysis found for this project")
    return analysis

@router.get("/history/{project_id}", response_model=List[schemas.Analysis])
def get_analysis_history(
    *,
    db: Session = Depends(deps.get_db),
    project_id: int,
    current_user: models.User = Depends(deps.get_current_active_user),
) -> Any:
    """
    Get all historical analyses for a given project.
    """
    project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not project or project.owner_id != current_user.id:
        raise HTTPException(status_code=404, detail="Project not found")

    return db.query(models.Analysis).filter(models.Analysis.project_id == project_id).order_by(models.Analysis.created_at.desc()).all()

@router.post("/design", response_model=schemas.Analysis)
def analyze_design(
    *,
    db: Session = Depends(deps.get_db),
    design_data: schemas.DesignAnalysisCreate,
    current_user: Optional[models.User] = Depends(deps.get_current_user_optional),
) -> Any:
    """
    Analyze architecture design from the React Flow visual canvas.
    """
    project_id = design_data.project_id
    
    resources = []
    for node in design_data.nodes:
        label = node.get("data", {}).get("label", "Component")
        node_type = node.get("type", "default")
        resources.append({
            "id": node.get("id"),
            "type": f"aws_{node_type}",
            "name": label.lower().replace(" ", "_"),
            "category": ArchitectureParser._categorize_resource(node_type),
            "properties": {
                "instance_type": "t3.medium" if "compute" in node_type else None,
                "is_multi_az": False,
                "has_encryption": False
            }
        })

    parsed_data = {
        "resource_count": len(resources),
        "resources": resources,
        "provider": "aws"
    }

    recommendations = ArchitectureParser.generate_recommendations(parsed_data)
    cost_data = ArchitectureParser.calculate_cost_estimate(parsed_data)
    security_score = ArchitectureParser.calculate_security_score(recommendations)

    results = {
        "resources": resources,
        "recommendations": recommendations,
        "cost_breakdown": cost_data,
        "summary": f"Analyzed {len(resources)} visual components ({len(design_data.edges)} connections)."
    }
    raw_content = f"Design Canvas: {len(resources)} nodes, {len(design_data.edges)} edges."

    if project_id and current_user:
        project = db.query(models.Project).filter(models.Project.id == project_id).first()
        if project and project.owner_id == current_user.id:
            analysis_obj = models.Analysis(
                project_id=project_id,
                raw_content=raw_content,
                security_score=security_score,
                cost_estimate=cost_data["total"],
                results=results
            )
            db.add(analysis_obj)
            db.commit()
            db.refresh(analysis_obj)
            return analysis_obj

    return {
        "id": 999,
        "project_id": project_id or 1,
        "raw_content": raw_content,
        "security_score": security_score,
        "cost_estimate": cost_data["total"],
        "results": results,
        "created_at": datetime.now(timezone.utc)
    }

@router.post("/synthesize", response_model=schemas.SynthesizeResponse)
def synthesize_terraform_from_canvas(
    *,
    req: schemas.SynthesizeRequest
) -> Any:
    """
    Transforms visual React Flow canvas nodes and edges into clean, standard Terraform HCL code.
    """
    code = ArchitectureParser.synthesize_terraform(req.nodes, req.edges)
    return {
        "terraform_code": code,
        "node_count": len(req.nodes),
        "edge_count": len(req.edges)
    }
