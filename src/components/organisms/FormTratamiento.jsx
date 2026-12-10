import { useState } from "react";

// Formulario para los datos del tratamiento: estatura, peso inicial, meta, fecha de inicio y objetivo
// tratamiento: datos actuales que vienen del backend
export function FormTratamiento({ tratamiento, alGuardar, alCancelar, guardando }) {
    // "?? ''" evita que los inputs reciban null
    const [datos, setDatos] = useState({
        estatura_cm: tratamiento.estatura_cm ?? "",
        peso_inicial: tratamiento.peso_inicial ?? "",
        peso_meta: tratamiento.peso_meta ?? "",
        fecha_inicio: tratamiento.fecha_inicio ?? "",
        objetivo: tratamiento.objetivo ?? "",
    });

    // Una sola función para todos los inputs: usa el atributo "name"
    const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

    const enviar = (e) => {
        e.preventDefault();
        alGuardar(datos);
    };

    return (
        <form onSubmit={enviar} autoComplete="off">
            <div className="row g-2">
                <div className="col-6">
                    <label htmlFor="estatura" className="form-label small">Estatura (cm)</label>
                    <input id="estatura" name="estatura_cm" type="number" className="form-control"
                        placeholder="165" value={datos.estatura_cm} onChange={cambiar} />
                </div>
                <div className="col-6">
                    <label htmlFor="fecha-inicio" className="form-label small">Inicio del tratamiento</label>
                    <input id="fecha-inicio" name="fecha_inicio" type="date" className="form-control"
                        value={datos.fecha_inicio} onChange={cambiar} />
                </div>
                <div className="col-6">
                    <label htmlFor="peso-inicial" className="form-label small">Peso inicial (kg)</label>
                    <input id="peso-inicial" name="peso_inicial" type="number" step="0.1" className="form-control"
                        placeholder="80" value={datos.peso_inicial} onChange={cambiar} />
                </div>
                <div className="col-6">
                    <label htmlFor="peso-meta" className="form-label small">Peso meta (kg)</label>
                    <input id="peso-meta" name="peso_meta" type="number" step="0.1" className="form-control"
                        placeholder="70" value={datos.peso_meta} onChange={cambiar} />
                </div>
                <div className="col-12">
                    <label htmlFor="objetivo" className="form-label small">Mi objetivo</label>
                    <textarea id="objetivo" name="objetivo" className="form-control" rows="2" maxLength={300}
                        placeholder="Ej: bajar de peso y tener más energía" value={datos.objetivo} onChange={cambiar} />
                </div>
            </div>
            <div className="d-flex gap-2 mt-3">
                <button type="submit" className="boton" disabled={guardando}>
                    <i className="bi bi-check2 me-1"></i>{guardando ? "Guardando..." : "Guardar"}
                </button>
                <button type="button" className="btn btn-outline-secondary rounded-pill" onClick={alCancelar}>
                    Cancelar
                </button>
            </div>
        </form>
    );
}
