# Despliegue del proyecto

## 1. Railway: backend de regresión lineal

1. Sube el proyecto completo a GitHub.
2. En Railway crea un proyecto y agrega un servicio conectado al mismo repositorio.
3. En **Settings → Source → Root Directory**, configura:
   `/tll3_ml/ml_models/linear_regression/backend`
4. Railway encontrará el `Dockerfile` de esa carpeta. No cambies el comando de inicio.
5. Despliega el servicio.
6. En **Settings → Networking**, genera un dominio público y copia la URL HTTPS del backend.
7. En **Variables**, agrega `FRONTEND_URL` con la URL pública del frontend cuando ya la tengas. Mientras tanto, puedes dejar `http://localhost:5173` para pruebas.
8. Comprueba `https://TU-DOMINIO-BACKEND/health`. Debe responder `{"estado":"ok"}`.

El contenedor ejecuta `train.py` durante la construcción y crea `model/linear_model.joblib`. Railway proporciona `PORT`; Uvicorn lo utiliza automáticamente.

## 2. Railway: frontend React + Vite

1. En el mismo proyecto Railway agrega un segundo servicio conectado al mismo repositorio.
2. En **Settings → Source → Root Directory**, configura:
   `/tll3_ml/ml_models/linear_regression/frontend`
3. En **Variables**, agrega `VITE_API_URL` con la URL HTTPS pública del backend, sin `/` al final. Ejemplo: `https://backend-production.up.railway.app`.
4. El Dockerfile usa esa variable durante `npm run build` y sirve `dist` con `server.js` en el puerto `PORT` de Railway.
5. Despliega el frontend y genera su dominio público.
6. Regresa al servicio backend y configura `FRONTEND_URL` con la URL HTTPS pública del frontend, sin `/` al final.
7. Redepliega el backend para aplicar CORS.
8. Abre el frontend y prueba una predicción.

Si cambias el dominio de cualquiera de los servicios, actualiza la variable correspondiente y redepliega el servicio afectado.

## 3. Streamlit Community Cloud: Random Forest

1. Confirma que el repositorio de GitHub contiene `tll3_ml/ml_models/random_forest/` con `3.Predecir_enfermedad.py`, `requirements.txt`, `models/` y `data/`.
2. Entra a https://share.streamlit.io/ y selecciona **Create app**.
3. Selecciona el repositorio y la rama que contiene los cambios.
4. En **Main file path**, escribe exactamente:
   `tll3_ml/ml_models/random_forest/3.Predecir_enfermedad.py`
5. En **Advanced settings**, selecciona Python **3.12**. Es necesario porque las versiones fijadas de scikit-learn y NumPy requieren Python 3.12 o superior.
6. Despliega la aplicación. Streamlit encuentra el `requirements.txt` que está junto al archivo principal.
7. Si falla la instalación, revisa los logs de construcción y confirma que se seleccionó Python 3.12.

El modelo y los datos se buscan con rutas basadas en `__file__`, por lo que no dependen de la carpeta actual desde la que Streamlit inicia el proceso.

## Nota sobre el modelo médico

El Random Forest se entrenó con registros sintéticos generados por el proyecto. La aplicación es demostrativa y educativa: sus probabilidades y etiquetas no son diagnósticos médicos ni deben usarse para decidir tratamientos.
