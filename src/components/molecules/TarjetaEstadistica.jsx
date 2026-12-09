// Tarjeta pequeña con un número importante (KPI) para el panel de administración
// color: verde, celeste, durazno o lila
export function TarjetaEstadistica({ icono, titulo, valor, detalle, color = "verde" }) {
    return (
        <div className={`tarjeta-estadistica estadistica-${color} h-100`}>
            <div className="tarjeta-estadistica-icono">
                <i className={`bi ${icono}`}></i>
            </div>
            <div>
                <p className="tarjeta-estadistica-titulo mb-1">{titulo}</p>
                <p className="tarjeta-estadistica-valor mb-0">{valor}</p>
                {detalle && <small className="text-muted">{detalle}</small>}
            </div>
        </div>
    );
}
