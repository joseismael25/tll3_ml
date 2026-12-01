 <div align="center">

# 🚀 TLL3 | Machine Learning & Data Science

### Desarrollo de soluciones inteligentes mediante Python, análisis de datos y aprendizaje automático.

[🌐 Proyecto principal](lucid-achievement-production-c1a6c8dc.up.railway.app) · [📊 API Backend](tll3ml-production.up.railway.app) · [🌳 Random Forest](tll3ml-predic.streamlit.app) · [👁️ Visión Artificial](https://tll3ml-computervision.vercel.app/)

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Machine Learning](https://img.shields.io/badge/Machine%20Learning-412991?style=for-the-badge)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?style=for-the-badge&logo=streamlit&logoColor=white)

</div>

---

## 📌 Sobre el proyecto

**TLL3 - Machine Learning** es un proyecto académico enfocado en el desarrollo e implementación de soluciones basadas en programación, análisis de datos y aprendizaje automático.

El repositorio reúne diferentes ejercicios y aplicaciones que permiten explorar el procesamiento de información, el entrenamiento de modelos predictivos y la integración de tecnologías para construir soluciones funcionales.

El proyecto está organizado en módulos independientes, cada uno con un propósito específico y sus propias herramientas de desarrollo.

### 🎯 Objetivos

- Explorar técnicas de procesamiento y análisis de datos.
- Implementar algoritmos de aprendizaje automático.
- Desarrollar modelos de regresión y clasificación.
- Construir aplicaciones que permitan interactuar con modelos predictivos.
- Consumir y procesar información desde diferentes fuentes.
- Aplicar herramientas de desarrollo y despliegue de aplicaciones.

---

## 🧩 Módulos del proyecto

### 1. 📂 Carga y procesamiento de datos

Carpeta: `data_load/`

Contiene ejercicios prácticos desarrollados mediante Jupyter Notebook para explorar diferentes formas de obtener y trabajar con información.

| Archivo | Descripción |
|---|---|
| `1.load_excel.ipynb` | Carga y manipulación de archivos Excel con Pandas. |
| `2.load_csv.ipynb` | Ejercicios de carga de archivos CSV. |
| `3.load_api.ipynb` | Prácticas de obtención de información mediante API. |
| `4.load_webscraping.ipynb` | Ejercicios de extracción de información web. |

También incluye un conjunto de datos:

`data/dataset_ventas.xlsx`

**Herramientas:** Python, Pandas, Jupyter Notebook y OpenPyXL.

---

### 2. 📈 Regresión Lineal

Carpeta: `ml_models/linear_regression/`

Este módulo implementa un modelo de Regresión Lineal para estimar precios de viviendas utilizando como variable de entrada la superficie en metros cuadrados.

Está compuesto por dos aplicaciones:

**Backend – FastAPI**

Se encarga de:
- Entrenar y almacenar el modelo.
- Recibir los datos enviados por el frontend.
- Procesar las solicitudes de predicción.
- Devolver los resultados mediante una API REST.

**Frontend – React**

Permite al usuario:
- Ingresar la superficie de una vivienda.
- Enviar los datos al backend.
- Consultar el precio estimado.
- Visualizar el resultado de la predicción.

**Tecnologías utilizadas:**

- Python
- FastAPI
- Scikit-learn
- NumPy
- Joblib
- React 18
- Vite
- Bootstrap 5
- JavaScript

#### Estructura

```text
linear_regression/
├── backend/
│   ├── model/
│   │   └── linear_model.joblib
│   ├── main.py
│   ├── train.py
│   ├── requirements.txt
│   └── Dockerfile
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── services/
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    ├── package-lock.json
    ├── index.html
    ├── server.js
    └── Dockerfile
```

#### Ejecutar localmente

**Backend**

Desde la carpeta `ml_models/linear_regression/backend`:

```bash
python -m venv venv
```

Activar el entorno virtual en Windows:

```bash
venv\Scripts\activate
```

Instalar dependencias:

```bash
pip install -r requirements.txt
```

Entrenar el modelo:

```bash
python train.py
```

Iniciar el servidor:

```bash
uvicorn main:app --reload
```

Documentación de la API:

```text
http://127.0.0.1:8000/docs
```

**Frontend**

Desde la carpeta `ml_models/linear_regression/frontend`:

```bash
npm install
```

Crear un archivo `.env` con la dirección del backend:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Iniciar la aplicación:

```bash
npm run dev
```

---

### 3. 🌳 Random Forest

Carpeta: `ml_models/random_forest/`

Este módulo implementa un algoritmo de clasificación basado en Random Forest, utilizando un conjunto de datos sintéticos relacionados con variables clínicas.

El proceso está dividido en tres etapas:

| Archivo | Función |
|---|---|
| `1.Crear_dataset.py` | Generación del conjunto de datos. |
| `2.Entrenar_modelo.py` | Entrenamiento y evaluación del modelo Random Forest. |
| `3.Predecir_enfermedad.py` | Interfaz interactiva para realizar predicciones. |

**Características principales:**

- Generación de datos sintéticos.
- Preparación de variables.
- Entrenamiento de múltiples árboles de decisión.
- Evaluación del modelo.
- Clasificación de cinco categorías: infarto, neumonía, gripe, ansiedad y gastroenteritis.
- Visualización de resultados mediante Streamlit.

**Tecnologías utilizadas:**

- Python
- Pandas
- NumPy
- Scikit-learn
- Joblib
- Streamlit
- Plotly

#### Estructura

```text
random_forest/
├── data/
│   └── dataset_medico_ampliado.csv
│
├── models/
│   └── modelo_random_forest_ampliado.pkl
│
├── 1.Crear_dataset.py
├── 2.Entrenar_modelo.py
├── 3.Predecir_enfermedad.py
└── requirements.txt
```

#### Ejecutar localmente

Desde la carpeta `ml_models/random_forest`:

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

**Paso 1. Generar los datos:**

```bash
python 1.Crear_dataset.py
```

**Paso 2. Entrenar el modelo:**

```bash
python 2.Entrenar_modelo.py
```

**Paso 3. Iniciar la aplicación:**

```bash
streamlit run 3.Predecir_enfermedad.py
```

> ⚠️ **Aviso:** Este módulo utiliza datos sintéticos y tiene fines exclusivamente académicos y demostrativos. Sus resultados no representan diagnósticos médicos reales ni sustituyen la valoración de un profesional de salud.

---

### 4. 👁️ Visión Artificial

Carpeta: `ml_models/computer_vision/vision_rostros_vercel/`

Este módulo permite detectar rostros mediante técnicas de visión por computadora.

La aplicación web utiliza OpenCV.js y un clasificador Haar Cascade para analizar imágenes y detectar rostros.

**Funcionalidades:**

- Encender la cámara del dispositivo.
- Cambiar entre cámaras disponibles.
- Apagar la cámara.
- Cargar imágenes desde el computador.
- Detectar rostros en tiempo real.
- Mostrar los rostros identificados mediante rectángulos.
- Visualizar la cantidad de rostros detectados.

**Tecnologías utilizadas:**

- HTML5
- Bootstrap 5
- JavaScript
- OpenCV.js
- Haar Cascade
- Vercel

#### Estructura

```text
computer_vision/
└── vision_rostros_vercel/
    ├── assets/
    │   ├── haarcascade_frontalface_default.xml
    │   └── rostros.webp
    │
    ├── app.js
    └── index.html
```

#### Ejecución local

Ubicarse en la carpeta:

```bash
cd ml_models/computer_vision/vision_rostros_vercel
```

Iniciar un servidor local:

```bash
python -m http.server 5500
```

Abrir en el navegador:

```text
http://localhost:5500
```

Para utilizar la cámara, se deben conceder los permisos correspondientes al navegador.

La aplicación utiliza OpenCV.js desde su CDN, por lo que necesita conexión a internet para cargar la librería.

---

### 5. 🤖 Chatbot de Telegram

Carpeta: `ml_models/chat_bot/`

Este módulo contiene un chatbot básico desarrollado en Python mediante la biblioteca `pyTelegramBotAPI`.

**Funcionalidades:**

- Respuesta al comando `/start`.
- Respuesta al comando `/help`.
- Recepción de mensajes de texto.
- Respuesta automática a los mensajes recibidos.

Archivo principal:

```text
chat_bot/
└── bot.py
```

El bot utiliza la API de Telegram para recibir y responder mensajes.

> Para ejecutar este módulo es necesario configurar un token válido de Telegram de forma segura y tener instalada la biblioteca correspondiente.

---

## 🛠️ Tecnologías y herramientas

| Categoría | Tecnologías |
|---|---|
| Lenguaje principal | Python |
| Análisis de datos | Pandas, NumPy |
| Entorno de trabajo | Jupyter Notebook |
| Machine Learning | Scikit-learn |
| Modelos predictivos | Linear Regression, Random Forest |
| Backend | FastAPI, Uvicorn |
| Frontend | React, JavaScript, Bootstrap |
| Aplicaciones interactivas | Streamlit |
| Visión artificial | OpenCV.js, Haar Cascade |
| Chatbot | Telegram Bot API, pyTelegramBotAPI |
| Visualización | Plotly |
| Contenedores | Docker |
| Control de versiones | Git y GitHub |
| Despliegue | Railway, Streamlit Community Cloud y Vercel |

---

## 📁 Estructura general del repositorio

```text
tll3_ml/
│
├── data_load/
│   ├── data/
│   │   └── dataset_ventas.xlsx
│   ├── 1.load_excel.ipynb
│   ├── 2.load_csv.ipynb
│   ├── 3.load_api.ipynb
│   └── 4.load_webscraping.ipynb
│
├── ml_models/
│   │
│   ├── chat_bot/
│   │   └── bot.py
│   │
│   ├── computer_vision/
│   │   └── vision_rostros_vercel/
│   │       ├── assets/
│   │       ├── app.js
│   │       └── index.html
│   │
│   ├── linear_regression/
│   │   ├── backend/
│   │   └── frontend/
│   │
│   └── random_forest/
│       ├── data/
│       ├── models/
│       ├── 1.Crear_dataset.py
│       ├── 2.Entrenar_modelo.py
│       ├── 3.Predecir_enfermedad.py
│       └── requirements.txt
│
├── .gitignore
├── DEPLOY.md
└── README.md
```

---

## ☁️ Despliegue de aplicaciones

El repositorio contempla diferentes plataformas para publicar los módulos del proyecto.

| Módulo | Plataforma |
|---|---|
| Backend de Regresión Lineal | Railway |
| Frontend de Regresión Lineal | Railway |
| Random Forest | Streamlit Community Cloud |
| Visión Artificial | Vercel |

### Enlaces de las aplicaciones

| Recurso | Enlace |
|---|---|
| Aplicación de Regresión Lineal | [Ver aplicación](https://REEMPLAZAR-LINK) |
| API de Regresión Lineal | [Ver API](https://REEMPLAZAR-LINK) |
| Documentación de FastAPI | [Ver documentación](https://REEMPLAZAR-LINK) |
| Aplicación Random Forest | [Ver aplicación](https://REEMPLAZAR-LINK) |
| Detector de rostros | [Ver aplicación](https://REEMPLAZAR-LINK) |
| Repositorio GitHub | [Ver código fuente](https://REEMPLAZAR-LINK) |

Para conocer los pasos de publicación y configuración de cada servicio, consulta el archivo `DEPLOY.md`.

---

## 🔐 Seguridad y buenas prácticas

- No publicar tokens, contraseñas ni claves privadas en el repositorio.
- Utilizar variables de entorno para configurar credenciales.
- Mantener separados los módulos y sus dependencias.
- Evitar subir entornos virtuales y carpetas `node_modules`.
- Mantener organizados los archivos y conjuntos de datos.
- Validar la información antes de procesarla.
- Documentar los cambios y funcionalidades del proyecto.

---

## 👨‍💻 Autor

<div align="center">

### José Ismael Díaz Vidarte

**Aprendiz de Análisis y Desarrollo de Software (ADSO)**

Proyecto académico enfocado en programación, análisis de datos, Machine Learning y desarrollo de aplicaciones.

</div>

---

<div align="center">

### 🚀 TLL3 | Machine Learning

*Aprender, desarrollar e implementar soluciones tecnológicas.*

**Python · Data Science · Machine Learning · Desarrollo Web**

</div>
