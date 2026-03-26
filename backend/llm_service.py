import os
import json
from langchain_ollama import ChatOllama
from parser import ExecutionTrace
from prompt import trace_prompt
from dotenv import load_dotenv

load_dotenv()


class LLMService:
    def __init__(self):
        self.llm = ChatOllama(
            model="gpt-oss:120b-cloud",  # ✅ correct name
            base_url="https://ollama.com",  # ✅ cloud endpoint
            headers={
                "Authorization": f"Bearer {os.getenv('OLLAMA_API_KEY')}"
            },
            temperature=0
        )

    def analyze_code(self, code: str) -> ExecutionTrace:
        formatted_prompt = trace_prompt.format(code=code)

        content = ""

        for _ in range(3):  # retry
            try:
                response = self.llm.invoke(formatted_prompt)
                content = response.content

                # Clean markdown backticks if present
                clean_content = content.strip()
                if clean_content.startswith("```json"):
                    clean_content = clean_content[7:]
                elif clean_content.startswith("```"):
                    clean_content = clean_content[3:]
                if clean_content.endswith("```"):
                    clean_content = clean_content[:-3]
                
                clean_content = clean_content.strip()

                parsed = json.loads(clean_content)

                return ExecutionTrace(**parsed)

            except Exception as e:
                print(f"LLM Error on attempt {_}:", e)
                formatted_prompt = f"""
Fix this JSON and return ONLY valid JSON:

{content}
"""

        return ExecutionTrace(
            steps=[],
            test_cases=[],
            error="Failed to parse LLM response"
        )


llm_service = LLMService()