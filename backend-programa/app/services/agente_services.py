import numpy as np
import pandas as pd

from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings

from app.config import configuraciones_entorno as settings 


class RAGService:
    def __init__(self) -> None:
        # 🔹 LLM: Gemini
        self.llm = ChatGoogleGenerativeAI(
            model="gemini-2.5-flash-lite",
            google_api_key=settings.GOOGLE_API_KEY,
            temperature=0.2,
        )

        # 🔹 Modelo de embeddings de Gemini
        self.embeddings_model = GoogleGenerativeAIEmbeddings(
            model="models/text-embedding-004",
            google_api_key=settings.GOOGLE_API_KEY,
        )

        # DataFrame donde guardaremos los chunks + embeddings
        self.df: pd.DataFrame | None = None

        # 🔹 Prompt tipo ChatPromptTemplate (igual que tu ejemplo)
        self.prompt = ChatPromptTemplate.from_messages([
    ("system", """
Eres un asistente académico experto en análisis de información.
Usa el siguiente texto de referencia para responder de forma clara y completa.
Responde siempre en español y con un tono profesional pero accesible.
    """),
    ("human", """
Pregunta: {query}
Texto de referencia: {relevant_passage}
    """),
])


        self.output_parser = StrOutputParser()

    # 🧠 ENTRENAMIENTO: recibir textos y construir el DataFrame con embeddings
    def train(self, textos: list[str]) -> dict:
        """
        Recibe una lista de textos (documentos completos, reglamentos, noticias, etc.)
        Los parte en chunks, calcula embeddings y arma el DataFrame para RAG.
        """
        if not textos:
            return {"ok": False, "detail": "No se recibieron textos para entrenar."}

        # 1) Crear documentos LangChain
        docs = [Document(page_content=t) for t in textos]

        # 2) Split en chunks
        splitter = RecursiveCharacterTextSplitter(
            chunk_size=450,
            chunk_overlap=0,
        )
        splits = splitter.split_documents(docs)

        # 3) Construir DataFrame con textos y embeddings
        self.df = pd.DataFrame(
            {
                "Text": [s.page_content for s in splits],
                "Embeddings": [
                    self.embeddings_model.embed_query(s.page_content)
                    for s in splits
                ],
            }
        )

        return {
            "ok": True,
            "chunks_creados": len(self.df),
        }

    # 🔍 Buscar el mejor pasaje según la query
    def _find_best_passage(self, query: str) -> str:
        if self.df is None or self.df.empty:
            return ""

        query_embedding = self.embeddings_model.embed_query(query)

        dot_products = np.dot(
            np.stack(self.df["Embeddings"]),
            query_embedding,
        )

        idx = int(np.argmax(dot_products))
        return str(self.df.iloc[idx]["Text"])

    # 🤖 RAG: recuperar + llamar a Gemini vía LangChain
    def ask(self, query: str) -> str:
        if self.df is None or self.df.empty:
            # Sin entrenamiento previo → solo LLM
            chain = self.prompt | self.llm | self.output_parser
            return chain.invoke(
                {"query": query, "relevant_passage": "Sin contexto previo."}
            )

        relevant_passage = self._find_best_passage(query)
        chain = self.prompt | self.llm | self.output_parser
        respuesta = chain.invoke(
            {"query": query, "relevant_passage": relevant_passage}
        )
        return respuesta


# Instancia global reutilizable
rag_service = RAGService()
