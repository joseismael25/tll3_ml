
<!-- ================================================= -->
<!-- ENLACES DEL PROYECTO: REEMPLAZAR POR LOS ORIGINALES -->
<!-- ================================================= -->

<div align="center">

# 🏡 Sistema de Predicción de Precios de Viviendas
### Machine Learning | Análisis de Datos | Desarrollo Web

[🌐 Aplicación Web](https://lucid-achievement-production-c1a6c8dc.up.railway.app/) ·
[⚙️ API Backend](https://tll3ml-production.up.railway.app) ·
[🌳 Random Forest](https://tll3ml-predic.streamlit.app/) ·
[📂 Repositorio](https://github.com/joseismael25/tll3_ml)

</div>

---

## 📌 Descripción del proyecto

Este proyecto consiste en el desarrollo de un sistema de Machine Learning que permite realizar predicciones a partir de modelos de aprendizaje automático.

El proyecto integra diferentes tecnologías para el procesamiento de datos, entrenamiento de modelos y desarrollo de interfaces web que permiten interactuar con las predicciones.

Se encuentra dividido en dos módulos principales:

- **Regresión Lineal:** aplicación web que permite realizar predicciones de precios de viviendas mediante un modelo de regresión lineal.
- **Random Forest:** aplicación desarrollada con Streamlit que permite realizar predicciones utilizando un modelo de clasificación basado en Random Forest.

El objetivo es aplicar los conocimientos de análisis de datos, programación Python y Machine Learning en soluciones funcionales.

---

## 🚀 Tecnologías utilizadas

### Backend
- Python 3.12
- FastAPI
- Uvicorn
- Scikit-learn
- Pandas
- NumPy
- Joblib

### Frontend
- React 18
- JavaScript
- Vite
- Bootstrap 5
- Bootstrap Icons
- Node.js

### Machine Learning
- Linear Regression
- Random Forest
- Scikit-learn
- Pandas
- NumPy
- Matplotlib

### Despliegue
- Railway
- Streamlit Community Cloud
- Git
- GitHub

---

## 📁 Estructura del proyecto

```text
ml_models/
│
├── linear_regression/
│   │
│   ├── backend/
│   │   ├── main.py
│   │   ├── train.py
│   │   ├── requirements.txt
│   │   ├── Dockerfile
│   │   └── model/
│   │       └── linear_model.joblib
│   │
│   └── frontend/
│       ├── src/
│       │   ├── components/
│       │   ├── services/
│       │   ├── App.jsx
│       │   └── main.jsx
│       │
│       ├── public/
│       ├── package.json
│       ├── package-lock.json
│       ├── Dockerfile
│       ├── server.js
│       └── index.html
│
└── random_forest/
    │
    ├── data/
    ├── models/
    ├── requirements.txt
    ├── 1.Generar_dataset.py
    ├── 2.Entrenar_modelo.py
    └── 3.Predecir_enfermedad.py
```

---

# 📈 Módulo 1: Regresión Lineal

## ¿En qué consiste?

Este módulo utiliza un algoritmo de Regresión Lineal para estimar el precio de una vivienda a partir de su superficie en metros cuadrados.

El sistema está compuesto por dos partes:

**Backend – FastAPI**

Se encarga de recibir los datos enviados desde el frontend, utilizar el modelo previamente entrenado y devolver el resultado de la predicción mediante una API REST.

**Frontend – React**

Proporciona una interfaz gráfica donde el usuario puede ingresar los datos de la vivienda y consultar el precio estimado.

### 🔄 Funcionamiento

1. El usuario ingresa los datos en el formulario.
2. React recopila la información.
3. Se realiza una solicitud al backend mediante la API.
4. FastAPI recibe los datos.
5. El modelo de Regresión Lineal procesa la información.
6. El backend devuelve la predicción.
7. El frontend muestra el resultado al usuario.

### ⚙️ Ejecutar el backend localmente

Ubicarse en la carpeta:

```bash
cd ml_models/linear_regression/backend
```

Crear un entorno virtual:

```bash
python -m venv venv
```

Activar el entorno virtual en Windows:

```bash
venv\Scripts\activate
```

Instalar las dependencias:

```bash
pip install -r requirements.txt
```

Entrenar el modelo:

```bash
python train.py
```

Iniciar FastAPI:

```bash
uvicorn main:app --reload
```

Documentación de la API:

```text
http://127.0.0.1:8000/docs
```

Comprobación del servicio:

```text
http://127.0.0.1:8000/health
```

### 💻 Ejecutar el frontend localmente

Ubicarse en la carpeta:

```bash
cd ml_models/linear_regression/frontend
```

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

**Variable de entorno del frontend:**

```env
VITE_API_URL=http://127.0.0.1:8000
```

---

# 🌳 Módulo 2: Random Forest

## ¿En qué consiste?

Este módulo implementa un modelo de Machine Learning basado en Random Forest, un algoritmo de aprendizaje supervisado que utiliza múltiples árboles de decisión para realizar predicciones.

La aplicación permite trabajar con datos relacionados con variables médicas y realizar predicciones mediante el modelo entrenado.

### 📊 Componentes principales

- **Generación del dataset:** permite crear los datos utilizados para el entrenamiento.
- **Entrenamiento:** procesa los datos y genera el modelo Random Forest.
- **Predicción:** permite ingresar información y obtener resultados mediante una interfaz desarrollada con Streamlit.

### ⚙️ Ejecutar localmente

Ubicarse en la carpeta:

```bash
cd ml_models/random_forest
```

Crear un entorno virtual:

```bash
python -m venv venv
```

Activar el entorno:

```bash
venv\Scripts\activate
```

Instalar dependencias:

```bash
pip install -r requirements.txt
```

Ejecutar la aplicación:

```bash
streamlit run 3.Predecir_enfermedad.py
```

**Importante:** las predicciones de este módulo tienen fines académicos y demostrativos. No constituyen diagnósticos médicos ni sustituyen la valoración de un profesional de la salud.

---

# ☁️ Despliegue del proyecto

El proyecto utiliza diferentes plataformas para publicar sus aplicaciones.

| Componente | Plataforma |
|---|---|
| Backend FastAPI | Railway |
| Frontend React | Railway |
| Random Forest | Streamlit Community Cloud |
| Repositorio | GitHub |

### Enlaces de acceso

- 🌐 Aplicación web: REEMPLAZAR
- ⚙️ API Backend: REEMPLAZAR
- 📖 Documentación FastAPI: REEMPLAZAR
- 🌳 Aplicación Random Forest: REEMPLAZAR
- 📂 Repositorio GitHub: REEMPLAZAR

---

# 👨‍💻 Autor

**José Ismael Díaz Vidarte**

Aprendiz del programa Análisis y Desarrollo de Software (ADSO).

Proyecto académico orientado al desarrollo de aplicaciones mediante Python, análisis de datos y Machine Learning.

### 🎯 Objetivos de aprendizaje

- Aplicar algoritmos de Machine Learning.
- Procesar y preparar conjuntos de datos.
- Entrenar y utilizar modelos predictivos.
- Desarrollar servicios web con FastAPI.
- Construir interfaces con React y Bootstrap.
- Integrar aplicaciones mediante APIs REST.
- Implementar aplicaciones en plataformas de despliegue.

---

<div align="center">

**Desarrollado como proyecto de aprendizaje en Análisis y Desarrollo de Software.**

🚀 Python · Machine Learning · React · FastAPI

</div>
