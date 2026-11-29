import pandas as pd
import joblib
import streamlit as st # pip install streamlit
from pathlib import Path
import plotly.graph_objects as go   # pip install plotly

st.set_page_config(page_title="Diagnóstico Clínico IA", page_icon="🩺", layout="wide")

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "models" / "modelo_random_forest_ampliado.pkl"

@st.cache_resource
def load_model():
    return joblib.load(MODEL_PATH)

try:
    model = load_model()
except FileNotFoundError:
    st.error(f"No se encontró el modelo: {MODEL_PATH}")
    st.stop()

features = model.feature_names_in_  # Lista de 34 columnas

st.title("🩺 Sistema de Diagnóstico Clínico Avanzado")
st.markdown("### Evaluación multidimensional (34 variables clínicas)")
st.warning("Esta aplicación utiliza un modelo entrenado con datos sintéticos. Sus resultados son únicamente demostrativos y no constituyen un diagnóstico médico ni reemplazan la valoración de un profesional de salud.")

# ================= TABLA DE AYUDA =================
with st.expander("📚 **Tabla de ayuda: Síntomas típicos por enfermedad**"):
    st.markdown("""
    Selecciona los siguientes síntomas para simular cada condición:

    | Enfermedad | Síntomas / Hallazgos clave |
    |------------|----------------------------|
    | 💔 **Infarto** | Edad >45, hipertensión, diabetes, colesterol alto, fumador. Dolor torácico **opresivo** con irradiación a brazo/mandíbula, **sudoración fría**, palpitaciones, disnea. FC >100, SatO₂ <95%. |
    | 🫁 **Neumonía** | Fiebre >38°C, **escalofríos**, **tos productiva** (posible esputo hemoptoico), disnea, dolor torácico pleurítico. SatO₂ <94%. |
    | 🤧 **Gripe** | Fiebre, escalofríos, tos seca, fatiga, mareos, náuseas. Ausencia de disnea severa o dolor opresivo. |
    | 🧠 **Ansiedad** | Palpitaciones, sudoración fría, disnea (sin hipoxia), mareos, **ansiedad subjetiva** (moderada/severa), ataques de pánico, insomnio. Sin fiebre ni tos. |
    | 🤢 **Gastroenteritis** | Náuseas, vómitos, diarrea, dolor abdominal, fiebre posible (baja), fatiga. Sin síntomas respiratorios ni cardíacos. |
    """)
    st.caption("💡 Usa esta guía para probar el modelo. Los valores numéricos (edad, constantes) también influyen.")

# ================= RECOLECCIÓN DE DATOS =================
tab1, tab2, tab3, tab4 = st.tabs(["📊 Signos Vitales", "❤️ Factores Riesgo", "🫀 Síntomas Cardiorrespiratorios", "🧠 Otros Síntomas"])

with tab1:
    c1, c2 = st.columns(2)
    with c1:
        edad = st.number_input("Edad (años)", 0, 120, 45)
        sexo = st.radio("Sexo", ["Mujer", "Hombre"], horizontal=True)
        frecuencia_cardiaca = st.number_input("Frecuencia cardíaca (lpm)", 30, 200, 75)
        presion_sistolica = st.number_input("Presión sistólica (mmHg)", 70, 250, 120)
    with c2:
        presion_diastolica = st.number_input("Presión diastólica (mmHg)", 40, 150, 80)
        saturacion_oxigeno = st.number_input("SatO₂ (%)", 70, 100, 98)
        temperatura = st.number_input("Temperatura (°C)", 35.0, 42.0, 36.5, step=0.1)

with tab2:
    c1, c2, c3 = st.columns(3)
    with c1:
        hipertension = st.selectbox("Hipertensión", ["No", "Sí"])
        diabetes = st.selectbox("Diabetes", ["No", "Sí"])
    with c2:
        colesterol_alto = st.selectbox("Colesterol alto", ["No", "Sí"])
        fumador = st.selectbox("Fumador activo", ["No", "Sí"])
    with c3:
        obesidad = st.selectbox("Obesidad (IMC>30)", ["No", "Sí"])
        antecedente_cardiaco = st.selectbox("Antecedente cardíaco familiar", ["No", "Sí"])

with tab3:
    c1, c2 = st.columns(2)
    with c1:
        dolor_pecho = st.selectbox("Dolor torácico", ["No", "Sí"])
        if dolor_pecho == "Sí":
            dolor_opresivo = st.selectbox("Dolor opresivo", ["No", "Sí"])
            dolor_irradiado = st.selectbox("Irradiación a brazo/mandíbula", ["No", "Sí"])
        else:
            dolor_opresivo = "No"
            dolor_irradiado = "No"
        palpitaciones = st.selectbox("Palpitaciones", ["No", "Sí"])
    with c2:
        disnea = st.selectbox("Disnea (dificultad respirar)", ["No", "Sí"])
        sudoracion_fria = st.selectbox("Sudoración fría", ["No", "Sí"])
        tos = st.selectbox("Tos", ["No", "Sí"])
        if tos == "Sí":
            tos_productiva = st.selectbox("Tos productiva", ["No", "Sí"])
            if tos_productiva == "Sí":
                esputo_hemoptoico = st.selectbox("Esputo con sangre", ["No", "Sí"])
            else:
                esputo_hemoptoico = "No"
        else:
            tos_productiva = "No"
            esputo_hemoptoico = "No"

with tab4:
    c1, c2 = st.columns(2)
    with c1:
        fiebre = st.selectbox("Fiebre (>38°C)", ["No", "Sí"])
        escalofrios = st.selectbox("Escalofríos", ["No", "Sí"])
        mareos = st.selectbox("Mareos", ["No", "Sí"])
        ansiedad = st.selectbox("Ansiedad subjetiva", ["No", "Leve", "Moderada", "Severa"])
        ataques_panico = st.selectbox("Ataques de pánico", ["No", "Sí"])
        insomnio = st.selectbox("Insomnio reciente", ["No", "Sí"])
    with c2:
        nauseas = st.selectbox("Náuseas", ["No", "Sí"])
        vomitos = st.selectbox("Vómitos", ["No", "Sí"])
        diarrea = st.selectbox("Diarrea", ["No", "Sí"])
        dolor_abdominal = st.selectbox("Dolor abdominal", ["No", "Sí"])
        fatiga = st.selectbox("Fatiga general", ["No", "Sí"])
        perdida_apetito = st.selectbox("Pérdida de apetito", ["No", "Sí"])

# ================= CONVERTIR A VALORES NUMÉRICOS =================
def s2b(x): return 1 if x == "Sí" else 0
def ans2int(x):
    return {"No":0, "Leve":1, "Moderada":1, "Severa":2}.get(x, 0)

input_dict = {
    "edad": edad,
    "sexo": 1 if sexo == "Hombre" else 0,
    "frecuencia_cardiaca": frecuencia_cardiaca,
    "presion_sistolica": presion_sistolica,
    "presion_diastolica": presion_diastolica,
    "saturacion_oxigeno": saturacion_oxigeno,
    "temperatura": temperatura,
    "hipertension": s2b(hipertension),
    "diabetes": s2b(diabetes),
    "colesterol_alto": s2b(colesterol_alto),
    "fumador": s2b(fumador),
    "obesidad": s2b(obesidad),
    "antecedente_cardiaco": s2b(antecedente_cardiaco),
    "dolor_pecho": s2b(dolor_pecho),
    "dolor_opresivo": s2b(dolor_opresivo),
    "dolor_irradiado": s2b(dolor_irradiado),
    "palpitaciones": s2b(palpitaciones),
    "disnea": s2b(disnea),
    "sudoracion_fria": s2b(sudoracion_fria),
    "tos": s2b(tos),
    "tos_productiva": s2b(tos_productiva),
    "esputo_hemoptoico": s2b(esputo_hemoptoico),
    "fiebre": s2b(fiebre),
    "escalofrios": s2b(escalofrios),
    "mareos": s2b(mareos),
    "ansiedad": ans2int(ansiedad),
    "ataques_panico": s2b(ataques_panico),
    "insomnio": s2b(insomnio),
    "nauseas": s2b(nauseas),
    "vomitos": s2b(vomitos),
    "diarrea": s2b(diarrea),
    "dolor_abdominal": s2b(dolor_abdominal),
    "fatiga": s2b(fatiga),
    "perdida_apetito": s2b(perdida_apetito),
}

# Reordenar según el orden original de features (importante)
input_df = pd.DataFrame([{col: input_dict[col] for col in features}])

# ================= PREDICCIÓN =================
if st.button("🔍 Realizar Diagnóstico Integral", use_container_width=True):
    pred = model.predict(input_df)[0]
    probas = model.predict_proba(input_df)[0]
    resultados = pd.DataFrame({
        "Enfermedad": model.classes_,
        "Probabilidad": (probas * 100).round(2)
    }).sort_values("Probabilidad", ascending=False)

    # Mapeo de resultados
    info_map = {
        "infarto": ("Infarto Agudo", "💔", "ALTA"),
        "neumonia": ("Neumonía", "🫁", "MEDIA-ALTA"),
        "gripe": ("Gripe Estacional", "🤧", "BAJA"),
        "ansiedad": ("Trastorno Ansiedad", "🧠", "MEDIA"),
        "gastroenteritis": ("Gastroenteritis", "🤢", "MEDIA")
    }
    nombre, icono, urgencia = info_map.get(pred, (pred.upper(), "🩺", "MEDIA"))

    st.markdown("---")
    st.subheader(f"{icono} Resultado estimado: {nombre}")
    st.write(f"Código: {pred.upper()}")
    col1, col2 = st.columns(2)
    with col1:
        st.metric("Nivel de urgencia asignado por el modelo", urgencia)
    with col2:
        prob_main = resultados.loc[resultados["Enfermedad"]==pred, "Probabilidad"].values[0]
        st.metric("Confianza estimada", f"{prob_main:.1f}%")

    # Gráfico
    fig = go.Figure(go.Bar(
        x=resultados["Probabilidad"], y=resultados["Enfermedad"], orientation='h',
        text=resultados["Probabilidad"].apply(lambda x: f"{x:.1f}%"), textposition='outside'
    ))
    fig.update_layout(height=400, xaxis_title="Probabilidad (%)", xaxis_range=[0,105])
    st.plotly_chart(fig, use_container_width=True)

    st.warning("Este resultado no confirma ninguna enfermedad. Si presenta dolor de pecho, dificultad intensa para respirar, desmayo u otros síntomas graves, busque atención médica urgente.")
    st.caption("⚠️ Herramienta demostrativa de aprendizaje. No utilizar para tomar decisiones médicas.")
