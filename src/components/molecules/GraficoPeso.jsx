// Gráfico de línea con la evolución del peso, dibujado con SVG.
// controles: [{ id, fecha: "2026-11-01", peso: 77 }, ...]
// meta: peso meta (puede ser null)
const ANCHO = 600;
const ALTO = 240;
const MARGEN = 40;

export function GraficoPeso({ controles, meta }) {
    if (controles.length < 2) {
        return (
            <div className="grafico-vacio">
                <i className="bi bi-graph-up"></i>
                <p className="mb-0">Registra al menos 2 pesos para ver tu gráfico de avance.</p>
            </div>
        );
    }

    // Calculamos el peso mínimo y máximo para ajustar la escala
    const pesos = controles.map((c) => c.peso);
    if (meta) pesos.push(meta);
    const minimo = Math.floor(Math.min(...pesos) - 1);
    const maximo = Math.ceil(Math.max(...pesos) + 1);

    // Convierte cada control en una posición (x, y) dentro del dibujo
    const x = (i) => MARGEN + (i * (ANCHO - MARGEN * 2)) / (controles.length - 1);
    const y = (peso) => ALTO - MARGEN - ((peso - minimo) * (ALTO - MARGEN * 2)) / (maximo - minimo);

    const puntos = controles.map((c, i) => `${x(i)},${y(c.peso)}`).join(" ");
    // Área de color bajo la línea
    const area = `${x(0)},${ALTO - MARGEN} ${puntos} ${x(controles.length - 1)},${ALTO - MARGEN}`;

    return (
        <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} className="grafico-peso" role="img"
            aria-label={`Evolución del peso: de ${controles[0].peso} kg a ${controles.at(-1).peso} kg`}>
            <defs>
                <linearGradient id="degradadoPeso" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#73c08f" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#7eb4c9" stopOpacity="0.05" />
                </linearGradient>
            </defs>

            {/* Línea punteada del peso meta */}
            {meta && (
                <g>
                    <line x1={MARGEN} x2={ANCHO - MARGEN} y1={y(meta)} y2={y(meta)} className="linea-meta" />
                    <text x={ANCHO - MARGEN} y={y(meta) - 6} textAnchor="end" className="texto-meta">
                        Meta {meta} kg
                    </text>
                </g>
            )}

            <polygon points={area} fill="url(#degradadoPeso)" />
            <polyline points={puntos} className="linea-peso" />

            {controles.map((c, i) => (
                <g key={c.id}>
                    <circle cx={x(i)} cy={y(c.peso)} r="6" className="punto-peso">
                        <title>{`${c.fecha}: ${c.peso} kg`}</title>
                    </circle>
                    <text x={x(i)} y={y(c.peso) - 12} textAnchor="middle" className="texto-peso">{c.peso}</text>
                    <text x={x(i)} y={ALTO - 12} textAnchor="middle" className="texto-fecha">
                        {c.fecha.slice(8, 10)}/{c.fecha.slice(5, 7)}
                    </text>
                </g>
            ))}
        </svg>
    );
}
