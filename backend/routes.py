from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from llm_service import llm_service
from parser import ExecutionTrace

router = APIRouter()

class CodeRequest(BaseModel):
    code: str

@router.post("/analyze", response_model=ExecutionTrace)
async def analyze_endpoint(request: CodeRequest):
    if not request.code or not request.code.strip():
        raise HTTPException(status_code=400, detail="Code cannot be empty.")
        
    try:
        response = llm_service.analyze_code(request.code)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
