// Medallas de logros. Las logradas se ven a color y las pendientes en gris.
// logros: [{ id, titulo, icono, logrado }, ...]
export function ListaLogros({ logros }) {
    const cantidad = logros.filter((l) => l.logrado).length;

    return (
        <>
            <p className="text-muted small">Has desbloqueado {cantidad} de {logros.length} logros</p>
            <div className="row g-3">
                {logros.map((l, i) => (
                    <div key={l.id} className="col-6 col-md-3">
                        <div className={`logro ${l.logrado ? "logro-desbloqueado" : ""}`}
                            style={{ animationDelay: `${i * 80}ms` }}>
                            <div className="logro-icono">
                                <i className={`bi ${l.logrado ? l.icono : "bi-lock"}`}></i>
                            </div>
                            <p className="logro-titulo mb-0">{l.titulo}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
