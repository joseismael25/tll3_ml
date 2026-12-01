'use strict';

const video = document.getElementById('video');
const previewImage = document.getElementById('previewImage');
const cameraPlaceholder = document.getElementById('cameraPlaceholder');
const sourceCanvas = document.getElementById('sourceCanvas');
const resultCanvas = document.getElementById('resultCanvas');
const sourceContext = sourceCanvas.getContext('2d');
const resultContext = resultCanvas.getContext('2d');
const imageInput = document.getElementById('imageInput');

const startBtn = document.getElementById('startBtn');
const switchBtn = document.getElementById('switchBtn');
const stopBtn = document.getElementById('stopBtn');
const sampleBtn = document.getElementById('sampleBtn');

const opencvStatus = document.getElementById('opencvStatus');
const statusTitle = document.getElementById('statusTitle');
const statusMessage = document.getElementById('statusMessage');
const resultTitle = document.getElementById('resultTitle');
const resultDescription = document.getElementById('resultDescription');
const faceCount = document.getElementById('faceCount');

const CASCADE_PATH = 'assets/haarcascade_frontalface_default.xml';
const SAMPLE_PATH = 'assets/rostros.webp';

let classifier = null;
let cvReady = false;
let cameraStream = null;
let animationId = null;
let facingMode = 'user';
let processing = false;
let selectedImage = null;

function updateStatus(title, message) {
  statusTitle.textContent = title;
  statusMessage.textContent = message;
}

function setResult(count, description) {
  resultTitle.textContent = 'Análisis completado';
  resultDescription.textContent = description;
  faceCount.textContent = String(count);
}

function showPlaceholder() {
  video.classList.add('d-none');
  previewImage.classList.add('d-none');
  cameraPlaceholder.classList.remove('d-none');
}

function clearResult() {
  resultContext.clearRect(0, 0, resultCanvas.width, resultCanvas.height);
  faceCount.textContent = '0';
}

async function loadClassifier() {
  try {
    const response = await fetch(CASCADE_PATH);
    if (!response.ok) {
      throw new Error('No se pudo descargar el archivo XML del clasificador.');
    }
    const data = new Uint8Array(await response.arrayBuffer());
    cv.FS_createDataFile('/', 'haarcascade_frontalface_default.xml', data, true, false, false);
    classifier = new cv.CascadeClassifier();

    if (!classifier.load('haarcascade_frontalface_default.xml')) {
      throw new Error('OpenCV no pudo cargar el clasificador Haar.');
    }

    cvReady = true;
    opencvStatus.className = 'badge text-bg-success';
    opencvStatus.textContent = 'OpenCV listo';
    startBtn.disabled = false;
    imageInput.disabled = false;
    sampleBtn.disabled = false;
    updateStatus('Detector listo', 'Puedes encender la cámara o cargar una imagen.');
  } catch (error) {
    console.error(error);
    opencvStatus.className = 'badge text-bg-danger';
    opencvStatus.textContent = 'Error al cargar';
    updateStatus('No se pudo iniciar el detector', error.message);
  }
}

function detectFaces(source, width, height) {
  if (!cvReady || !classifier || !width || !height) return;

  sourceCanvas.width = width;
  sourceCanvas.height = height;
  resultCanvas.width = width;
  resultCanvas.height = height;
  sourceContext.drawImage(source, 0, 0, width, height);

  let src = null;
  let gray = null;
  let faces = null;
  let faceCountFound = 0;

  try {
    src = cv.imread(sourceCanvas);
    gray = new cv.Mat();
    faces = new cv.RectVector();

    cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);
    classifier.detectMultiScale(gray, faces, 1.1, 5, 0, new cv.Size(40, 40));

    resultContext.drawImage(sourceCanvas, 0, 0, width, height);
    resultContext.lineWidth = Math.max(2, Math.round(width / 320));
    resultContext.strokeStyle = '#00b894';

    for (let i = 0; i < faces.size(); i += 1) {
      const face = faces.get(i);
      resultContext.strokeRect(face.x, face.y, face.width, face.height);
      faceCountFound += 1;
    }

    setResult(faceCountFound, faceCountFound === 1
      ? 'Se detectó 1 rostro en la imagen.'
      : `Se detectaron ${faceCountFound} rostros en la imagen.`);
  } catch (error) {
    console.error('Error durante la detección:', error);
    updateStatus('Error en el análisis', 'No fue posible procesar esta imagen.');
  } finally {
    if (src) src.delete();
    if (gray) gray.delete();
    if (faces) faces.delete();
  }
}

async function startCamera() {
  if (!cvReady) return;

  stopCamera();
  selectedImage = null;
  previewImage.classList.add('d-none');
  cameraPlaceholder.classList.add('d-none');

  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: facingMode } },
      audio: false
    });

    video.srcObject = cameraStream;
    video.classList.remove('d-none');
    await video.play();

    startBtn.disabled = true;
    switchBtn.disabled = false;
    stopBtn.disabled = false;
    imageInput.value = '';
    updateStatus('Cámara encendida', 'Analizando el video en tiempo real.');

    const processFrame = () => {
      if (!cameraStream || video.readyState < 2 || processing) {
        animationId = requestAnimationFrame(processFrame);
        return;
      }

      processing = true;
      detectFaces(video, video.videoWidth, video.videoHeight);
      processing = false;
      animationId = requestAnimationFrame(processFrame);
    };

    animationId = requestAnimationFrame(processFrame);
  } catch (error) {
    console.error(error);
    stopCamera();
    updateStatus('No se pudo acceder a la cámara',
      'Verifica los permisos del navegador y que estés usando HTTPS o localhost.');
  }
}

function stopCamera() {
  if (animationId !== null) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }

  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }

  video.pause();
  video.srcObject = null;
  showPlaceholder();

  startBtn.disabled = !cvReady;
  switchBtn.disabled = true;
  stopBtn.disabled = true;
}

async function switchCamera() {
  facingMode = facingMode === 'user' ? 'environment' : 'user';
  await startCamera();
}

function loadImageFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    updateStatus('Archivo no válido', 'Selecciona un archivo de imagen.');
    return;
  }

  stopCamera();
  const imageUrl = URL.createObjectURL(file);
  const image = new Image();

  image.onload = () => {
    selectedImage = image;
    previewImage.src = imageUrl;
    previewImage.classList.remove('d-none');
    cameraPlaceholder.classList.add('d-none');
    detectFaces(image, image.naturalWidth, image.naturalHeight);
    updateStatus('Imagen analizada', 'La detección de rostros ha finalizado.');
  };

  image.onerror = () => {
    URL.revokeObjectURL(imageUrl);
    updateStatus('Error al abrir la imagen', 'Intenta seleccionar otro archivo.');
  };

  image.src = imageUrl;
}

function loadSampleImage() {
  stopCamera();
  const image = new Image();

  image.onload = () => {
    selectedImage = image;
    previewImage.src = SAMPLE_PATH;
    previewImage.classList.remove('d-none');
    cameraPlaceholder.classList.add('d-none');
    detectFaces(image, image.naturalWidth, image.naturalHeight);
    updateStatus('Imagen de ejemplo analizada', 'Se utilizó el archivo rostros.webp del proyecto.');
  };

  image.onerror = () => updateStatus('No se encontró la imagen', 'Comprueba que exista assets/rostros.webp.');
  image.src = SAMPLE_PATH;
}

startBtn.addEventListener('click', startCamera);
switchBtn.addEventListener('click', switchCamera);
stopBtn.addEventListener('click', () => {
  stopCamera();
  clearResult();
  updateStatus('Cámara apagada', 'Enciende la cámara o carga una imagen para comenzar.');
  resultTitle.textContent = 'Análisis pendiente';
  resultDescription.textContent = 'No hay un análisis activo.';
});
imageInput.addEventListener('change', event => loadImageFile(event.target.files[0]));
sampleBtn.addEventListener('click', loadSampleImage);

imageInput.disabled = true;
sampleBtn.disabled = true;
startBtn.disabled = true;

function waitForOpenCV() {
  if (typeof cv !== 'undefined' && cv.Mat && cv.CascadeClassifier) {
    loadClassifier();
  } else {
    window.setTimeout(waitForOpenCV, 150);
  }
}

waitForOpenCV();
