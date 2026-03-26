from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field

class Step(BaseModel):
    step: int = Field(..., description="The step number in the execution trace, starting at 1.")
    line: str = Field(..., description="The exact code line being executed currently.")
    variables: Dict[str, Any] = Field(..., description="State of variables at this step. Values should accurately represent memory structure (e.g., lists, dicts). For nodes (like linked lists or trees), represent them as nested dictionaries if possible, or string references if needed.")
    output: str = Field("", description="Standard output produced at this step or before moving to next.")
    description: str = Field(..., description="A short explanation of what is happening in this step.")

class TestCase(BaseModel):
    input: str = Field(..., description="A sample input for the code.")
    expected_output: str = Field(..., description="The expected output for the given input.")

class ExecutionTrace(BaseModel):
    steps: List[Step] = Field(..., description="Step-by-step execution trace of the provided code.")
    test_cases: List[TestCase] = Field(..., description="Generated test cases for the code.")
    error: Optional[str] = Field(None, description="Syntax or runtime error description if the code is invalid or will fail. Null otherwise.")
