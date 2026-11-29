import os
import joblib
from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Predicción de precios de viviendas API")

# Permitir que React la llame (si no pones esto, te da error CORS)
frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")
origins = [url.strip().rstrip("/") for url in frontend_url.split(",") if url.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Accept"],
)

# Cargar el modelo
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "model" / "linear_model.joblib"
model = joblib.load(MODEL_PATH)

# Lo que va a recibir la API
class Vivienda(BaseModel):
    superficie: float = Field(gt=0)  # en m2

@app.get("/")
def inicio():
    return {"mensaje": "API funcionando, usa POST /predict"}

@app.get("/health")
def health():
    return {"estado": "ok"}

@app.post("/predict")
def predecir(vivienda: Vivienda):
    # El modelo espera [[m2]]
    prediccion = model.predict([[vivienda.superficie]])
    precio = float(prediccion[0])

    return {
        "superficie_m2": vivienda.superficie,
        "prediccion de precio": round(precio, 2),
        "precio_serializado": f"${precio:,.0f} COP"
    }
