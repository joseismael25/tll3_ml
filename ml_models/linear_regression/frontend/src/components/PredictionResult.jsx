
import React from 'react';

export default function PredictionResult({ result }) {
  if (!result) return null;

  const formattedPrice = `$${result.price.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} COP`;

  return (
    <div className="col-12 col-md-8 col-lg-6 mt-4">
      <section
        className="card border-success shadow-sm"
        role="status"
        aria-live="polite"
      >
        <div className="card-body text-center p-4">

          <h2 className="h4 text-success fw-bold">
            ✓ Predicción Exitosa
          </h2>

          <p className="text-secondary">
            Una vivienda de{' '}
            <strong>
              {result.area.toLocaleString('es-CO')} m²
            </strong>{' '}
            tiene un valor estimado de:
          </p>

          <p className="fs-3 fw-bold text-success mb-0">
            {formattedPrice}
          </p>

        </div>
      </section>
    </div>
  );
}
