
import React from 'react';
import { useState } from 'react';
import Header from './components/Header.jsx';
import ValuationForm from './components/ValuationForm.jsx';
import PredictionResult from './components/PredictionResult.jsx';
import Footer from './components/Footer.jsx';
import { estimateHomePrice } from './services/valuationApi.js';

export default function App() {
  const [area, setArea] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const numericArea = Number(area);

    if (!area.trim() || !Number.isFinite(numericArea) || numericArea <= 0 || numericArea > 10000) {
      setError('Ingresa un área válida, mayor que 0 y no superior a 10.000 m².');
      setResult(null);
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const prediction = await estimateHomePrice(numericArea);
      setResult(prediction);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Ocurrió un error inesperado.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-vh-100 d-flex flex-column bg-light">
      <Header />

      <section className="container py-5 flex-grow-1">
        <div className="row justify-content-center">

          <ValuationForm
            area={area}
            onAreaChange={(value) => {
              setArea(value);
              setError('');
            }}
            onSubmit={handleSubmit}
            loading={loading}
          />

          {error && (
            <div className="col-12 col-md-8 col-lg-6 mt-3">
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            </div>
          )}

          <PredictionResult result={result} />

        </div>
      </section>

      <Footer />
    </main>
  );
}
