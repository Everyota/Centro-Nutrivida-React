// Lista de barras horizontales hechas con la "progress bar" de Bootstrap.
// datos: [{ nombre: "Fonasa", cantidad: 5 }, ...]
export function BarrasHorizontales({ titulo, icono, datos }) {
    // La barra más larga corresponde al valor más alto
    const maximo = Math.max(...datos.map((d) => d.cantidad), 1);

    return (
        <div className="panel-tarjeta h-100">
            <h3 className="panel-tarjeta-titulo">
                <i className={`bi ${icono} me-2`}></i>{titulo}
            </h3>
            {datos.length === 0 && <p className="text-muted mb-0">Aún no hay datos.</p>}
            {datos.map((d) => (
                <div key={d.nombre} className="mb-3">
                    <div className="d-flex justify-content-between small mb-1">
                        <span className="text-truncate me-2">{d.nombre}</span>
                        <strong>{d.cantidad}</strong>
                    </div>
                    <div className="progress barra-nutrivida" role="progressbar"
                        aria-label={d.nombre} aria-valuenow={d.cantidad} aria-valuemin="0" aria-valuemax={maximo}>
                        <div className="progress-bar" style={{ width: `${(d.cantidad / maximo) * 100}%` }}></div>
                    </div>
                </div>
            ))}
        </div>
    );
}
