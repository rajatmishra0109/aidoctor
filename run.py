from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
from langchain.chains import RetrievalQA
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEndpoint
from sentence_transformers import SentenceTransformer
import os

# Set Hugging Face API token before using any Hugging Face endpoints
os.environ["HUGGINGFACEHUB_API_TOKEN"] = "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"

# Initialize FastAPI app
app = FastAPI(title="RAG for Medical Treatment Planning", version="1.0")

# Define data models
class PatientInput(BaseModel):
    patient_data: str
    clinical_history: str

class DocumentInput(BaseModel):
    text: str
    source: str
    doc_type: str

# Initialize embeddings and model
embedding_model = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
model = SentenceTransformer("all-MiniLM-L6-v2")

# Load vector database (guidelines, case studies, etc.)
if os.path.exists("medical_faiss_index"):
    vector_db = FAISS.load_local("medical_faiss_index", embedding_model, allow_dangerous_deserialization=True)
else:
    vector_db = None

# Initialize language model using HuggingFaceEndpoint (recommended)
llm = HuggingFaceEndpoint(
    repo_id="tiiuae/falcon-7b-instruct",
    model_kwargs={"temperature": 0.2, "max_new_tokens": 512}
)

@app.get("/")
def home():
    return {"message": "Medical Treatment Planning API (RAG-based) is running."}

@app.post("/generate_plan")
def generate_treatment_plan(patient: PatientInput):
    global vector_db, llm

    if vector_db is None:
        raise HTTPException(status_code=500, detail="Knowledge base not loaded.")

    query = (
        f"Patient Data: {patient.patient_data}\n"
        f"Clinical History: {patient.clinical_history}\n"
        "Generate evidence-based treatment plan and follow-up schedule."
    )

    try:
        qa_chain = RetrievalQA.from_chain_type(
            llm=llm,
            retriever=vector_db.as_retriever(search_kwargs={"k": 3}),
            return_source_documents=True
        )
        response = qa_chain(query)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating plan: {str(e)}")

    return {
        "treatment_plan": response.get('result', ''),
        "references": [doc.metadata.get('source', 'N/A') for doc in response.get('source_documents', [])]
    }

# Endpoint to update or add new documents
type_to_desc = {
    "guideline": "Clinical guideline",
    "case_study": "Medical case study",
    "research": "Research paper",
}

@app.post("/add_document")
def add_document(doc: DocumentInput):
    global vector_db

    if vector_db is None:
        vector_db = FAISS.from_texts(
            [doc.text],
            embedding_model,
            metadatas=[{"source": doc.source, "type": doc.doc_type}]
        )
    else:
        vector_db.add_texts(
            [doc.text],
            metadatas=[{"source": doc.source, "type": doc.doc_type}]
        )

    vector_db.save_local("medical_faiss_index")

    return {"message": f"{type_to_desc.get(doc.doc_type, 'Document')} added successfully."}