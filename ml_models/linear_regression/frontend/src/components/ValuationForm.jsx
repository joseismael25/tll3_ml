
import React from 'react';

export default function ValuationForm({ area, onAreaChange, onSubmit, loading }) {
  return (
    <div className="col-12 col-md-8 col-lg-6">
      <div className="card shadow-sm border-0">
        <div className="card-body p-4">

          <h2 className="h4 text-center fw-bold mb-4">
            Datos de la vivienda
          </h2>

          <form onSubmit={onSubmit} noValidate>

            <div className="mb-3">
              <label htmlFor="area" className="form-label fw-semibold">
                Área de la vivienda (m²)
              </label>

              <div className="input-group">
                <span className="input-group-text">
                  📐
                </span>

                <input
                  id="area"
                  name="area"
                  type="number"
                  className="form-control"
                  placeholder="Ej: 85.5"
                  min="0.01"
                  max="10000"
                  step="any"
                  inputMode="decimal"
                  value={area}
                  onChange={(event) => onAreaChange(event.target.value)}
                  required
                />
              </div>

              <div className="form-text">
                Ingresa el área construida de tu vivienda en metros cuadrados.
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2"
              disabled={loading}
            >
              {loading ? 'Calculando...' : '▦ Calcular Precio'}
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}
