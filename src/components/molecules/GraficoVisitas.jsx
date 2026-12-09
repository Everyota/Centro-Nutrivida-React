// Gráfico de columnas con las visitas de los últimos 7 días (hecho solo con HTML y CSS)
// dias: [{ dia: "2026-12-09", cantidad: 12 }, ...]
const NOMBRES_DIAS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

export function GraficoVisitas({ dias }) {
    const maximo = Math.max(...dias.map((d) => d.cantidad), 1);

    return (
        <div className="panel-tarjeta h-100">
            <h3 className="panel-tarjeta-titulo">
                <i className="bi bi-bar-chart-line me-2"></i>Visitas de los últimos 7 días
            </h3>
            <div className="grafico-columnas">
                {dias.map((d) => {
                    // Agregamos la hora para que la fecha se lea en hora local
                    const nombreDia = NOMBRES_DIAS[new Date(`${d.dia}T12:00:00`).getDay()];
                    return (
                        <div key={d.dia} className="grafico-columna">
                            <span className="grafico-valor">{d.cantidad}</span>
                            <div
                                className="grafico-barra"
                                style={{ height: `${(d.cantidad / maximo) * 100}%` }}
                                title={`${d.dia}: ${d.cantidad} visitas`}
                            ></div>
                            <span className="grafico-etiqueta">{nombreDia}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
