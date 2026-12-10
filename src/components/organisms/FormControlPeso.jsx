import { useState } from "react";

// Formulario para registrar un nuevo peso
// alGuardar: función que recibe los datos y los envía al backend
export function FormControlPeso({ alGuardar, guardando }) {
    const hoy = new Date().toLocaleDateString("sv-SE"); // AAAA-MM-DD
    const [fecha, setFecha] = useState(hoy);
    const [peso, setPeso] = useState("");
    const [grasa, setGrasa] = useState("");
    const [notas, setNotas] = useState("");
    const [error, setError] = useState("");

    const enviar = async (e) => {
        e.preventDefault();
        const numero = Number(peso);
        if (peso === "" || Number.isNaN(numero) || numero < 2 || numero > 400) {
            setError("Ingresa un peso válido en kilos (por ejemplo 72.5).");
            return;
        }
        setError("");
        const ok = await alGuardar({ fecha, peso, grasa_corporal: grasa, notas });
        if (ok) {
            // Limpiamos el formulario si se guardó bien
            setPeso("");
            setGrasa("");
            setNotas("");
        }
    };

    return (
        <form onSubmit={enviar} autoComplete="off" noValidate>
            <div className="row g-2">
                <div className="col-6">
                    <label htmlFor="control-fecha" className="form-label small">Fecha</label>
                    <input id="control-fecha" type="date" className="form-control" max={hoy}
                        value={fecha} onChange={(e) => setFecha(e.target.value)} />
                </div>
                <div className="col-6">
                    <label htmlFor="control-peso" className="form-label small">Peso (kg)</label>
                    <input id="control-peso" type="number" step="0.1" className="form-control"
                        placeholder="72.5" value={peso} onChange={(e) => setPeso(e.target.value)} />
                </div>
                <div className="col-12">
                    <label htmlFor="control-grasa" className="form-label small">% de grasa (opcional)</label>
                    <input id="control-grasa" type="number" step="0.1" className="form-control"
                        placeholder="28" value={grasa} onChange={(e) => setGrasa(e.target.value)} />
                </div>
                <div className="col-12">
                    <label htmlFor="control-notas" className="form-label small">Notas (opcional)</label>
                    <input id="control-notas" type="text" className="form-control" maxLength={300}
                        placeholder="¿Cómo te sentiste esta semana?" value={notas}
                        onChange={(e) => setNotas(e.target.value)} />
                </div>
            </div>
            {error && <p className="error mb-0">{error}</p>}
            <button type="submit" className="boton w-100 mt-3" disabled={guardando}>
                <i className="bi bi-plus-circle me-1"></i>{guardando ? "Guardando..." : "Registrar peso"}
            </button>
        </form>
    );
}
