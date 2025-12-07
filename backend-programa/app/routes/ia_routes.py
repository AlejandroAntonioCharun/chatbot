from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

from app.services.agente_services import rag_service

router = APIRouter(prefix="/ia", tags=["IA - RAG"])


class TrainBody(BaseModel):
    textos: List[str]


class AskBody(BaseModel):
    prompt: str


@router.post("/train")
async def train_rag(body: TrainBody):
    """
    Entrena el agente con una lista de textos.
    """
    result = rag_service.train(body.textos)
    return result


@router.post("/ask")
async def ask_rag(body: AskBody):
    """
    Pregunta al agente. LangChain hace RAG y Gemini responde.
    """
    respuesta = rag_service.ask(body.prompt)
    return {"response": respuesta}
