
import React from 'react';

export default function Header() {
  return (
    <header className="bg-primary text-white text-center py-4 shadow-sm">
      <div className="container">
        <div className="fs-1" role="img" aria-label="Vivienda">
          ⌂
        </div>

        <h1 className="fw-bold mb-2">
          Tasador de Viviendas
        </h1>

        <p className="mb-0">
          Calcula el valor estimado de tu vivienda
        </p>
      </div>
    </header>
  );
}
