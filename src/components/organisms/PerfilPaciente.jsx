import { useState } from "react";
import "./AdminEstadisticas.css";
import "./PerfilPaciente.css";
import { TarjetaEstadistica } from "../molecules/TarjetaEstadistica";
import { GraficoPeso } from "../molecules/GraficoPeso";
import { ListaLogros } from "../molecules/ListaLogros";
import { FormControlPeso } from "./FormControlPeso";
import { FormTratamiento } from "./FormTratamiento";

const formatearFecha = (texto) =>
    new Date(texto.length === 10 ? `${texto}T12:00:00` : texto)
        .toLocaleDateString("es-CL", { day: "numeric", month: "short", year: "numeric" });

// Dibuja todo el perfil. Los datos y las acciones vienen del PerfilContainer.
export function PerfilPaciente({ perfil, guardando, alGuardarTratamiento, alAgregarControl, alEliminarControl }) {
    const { usuario, tratamiento, resumen, controles, reservas, proximaReserva, logros } = perfil;
    const [editando, setEditando] = useState(false);

    const guardarTratamiento = async (datos) => {
        const ok = await alGuardarTratamiento(datos);
        if (ok) setEditando(false);
    };

    // Texto del cambio de peso, por ejemplo "-3.5 kg"
    const textoCambio = resumen.cambio === null ? "—" : `${resumen.cambio > 0 ? "+" : ""}${resumen.cambio} kg`;
    // Iniciales para el avatar, por ejemplo "AP"
    const iniciales = `${usuario.nombres[0] ?? ""}${usuario.apellidos[0] ?? ""}`.toUpperCase();

    return (
        <>
            {/* ===== Encabezado con avatar ===== */}
            <section className="perfil-encabezado">
                <div className="container py-4 d-flex flex-column flex-md-row align-items-center gap-3 text-center text-md-start">
                    <div className="perfil-avatar">{iniciales}</div>
                    <div className="flex-grow-1">
                        <h1 className="h2 fw-bold mb-1">¡Hola, {usuario.nombres}!</h1>
                        <p className="mb-0 opacity-75">
                            {tratamiento.objetivo || "Cuéntanos tu objetivo en \"Mi tratamiento\""}
                        </p>
                    </div>
                    <span className="badge rounded-pill bg-white text-success fs-6 px-3 py-2">
                        <i className="bi bi-shield-check me-1"></i>{usuario.prevision}
                    </span>
                </div>
            </section>

            <div className="container py-4">
                {/* ===== Tarjetas con números ===== */}
                <div className="row g-3 mb-4">
                    <div className="col-sm-6 col-xl-3">
                        <TarjetaEstadistica icono="bi-speedometer" titulo="Peso actual" color="verde"
                            valor={resumen.pesoActual ? `${resumen.pesoActual} kg` : "—"}
                            detalle={`Cambio: ${textoCambio}`} />
                    </div>
                    <div className="col-sm-6 col-xl-3">
                        <TarjetaEstadistica icono="bi-bullseye" titulo="Peso meta" color="celeste"
                            valor={resumen.pesoMeta ? `${resumen.pesoMeta} kg` : "—"}
                            detalle={resumen.pesoInicial ? `Inicial: ${resumen.pesoInicial} kg` : "Define tu meta"} />
                    </div>
                    <div className="col-sm-6 col-xl-3">
                        <TarjetaEstadistica icono="bi-calendar-heart" titulo="En tratamiento" color="durazno"
                            valor={`${resumen.diasTratamiento} días`}
                            detalle={`Desde el ${formatearFecha(tratamiento.fecha_inicio)}`} />
                    </div>
                    <div className="col-sm-6 col-xl-3">
                        <TarjetaEstadistica icono="bi-heart-pulse" titulo="IMC" color="lila"
                            valor={resumen.imc ? resumen.imc.valor : "—"}
                            detalle={resumen.imc ? resumen.imc.categoria : "Agrega tu estatura"} />
                    </div>
                </div>

                <div className="row g-4">
                    {/* ===== Columna izquierda ===== */}
                    <div className="col-lg-8 d-flex flex-column gap-4">
                        {/* Avance hacia la meta */}
                        <div className="panel-tarjeta">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <h2 className="panel-tarjeta-titulo mb-0">
                                    <i className="bi bi-flag me-2"></i>Avance hacia tu meta
                                </h2>
                                <span className="avance-numero">{resumen.avance}%</span>
                            </div>
                            <div className="progress barra-avance" role="progressbar" aria-label="Avance hacia la meta"
                                aria-valuenow={resumen.avance} aria-valuemin="0" aria-valuemax="100">
                                <div className="progress-bar progress-bar-striped progress-bar-animated"
                                    style={{ width: `${resumen.avance}%` }}></div>
                            </div>
                            <p className="text-muted small mt-2 mb-0">
                                {resumen.pesoMeta
                                    ? (resumen.avance >= 100 ? "¡Felicitaciones, llegaste a tu meta! 🎉" : "¡Vas muy bien, sigue así!")
                                    : "Completa \"Mi tratamiento\" con tu peso inicial y tu meta para ver tu avance."}
                            </p>
                        </div>

                        {/* Gráfico */}
                        <div className="panel-tarjeta">
                            <h2 className="panel-tarjeta-titulo">
                                <i className="bi bi-graph-down me-2"></i>Evolución de mi peso
                            </h2>
                            <GraficoPeso controles={controles} meta={resumen.pesoMeta} />
                        </div>

                        {/* Historial de pesos */}
                        <div className="panel-tarjeta">
                            <h2 className="panel-tarjeta-titulo">
                                <i className="bi bi-list-check me-2"></i>Historial de controles
                            </h2>
                            {controles.length === 0
                                ? <p className="text-muted mb-0">Aún no registras pesos.</p>
                                : (
                                    <div className="table-responsive">
                                        <table className="table table-hover align-middle mb-0">
                                            <thead>
                                                <tr><th>Fecha</th><th>Peso</th><th>% grasa</th><th>Notas</th><th></th></tr>
                                            </thead>
                                            <tbody>
                                                {/* slice().reverse() muestra primero el más reciente */}
                                                {controles.slice().reverse().map((c) => (
                                                    <tr key={c.id}>
                                                        <td>{formatearFecha(c.fecha)}</td>
                                                        <td><strong>{c.peso} kg</strong></td>
                                                        <td>{c.grasa_corporal ? `${c.grasa_corporal}%` : "—"}</td>
                                                        <td className="small text-muted">{c.notas || "—"}</td>
                                                        <td className="text-end">
                                                            <button type="button" className="btn btn-sm btn-outline-danger rounded-pill"
                                                                aria-label={`Eliminar control del ${c.fecha}`}
                                                                onClick={() => alEliminarControl(c)}>
                                                                <i className="bi bi-trash"></i>
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                        </div>

                        {/* Logros */}
                        <div className="panel-tarjeta">
                            <h2 className="panel-tarjeta-titulo">
                                <i className="bi bi-trophy me-2"></i>Mis logros
                            </h2>
                            <ListaLogros logros={logros} />
                        </div>
                    </div>

                    {/* ===== Columna derecha ===== */}
                    <div className="col-lg-4 d-flex flex-column gap-4">
                        {/* Registrar peso */}
                        <div className="panel-tarjeta">
                            <h2 className="panel-tarjeta-titulo">
                                <i className="bi bi-plus-circle me-2"></i>Registrar mi peso
                            </h2>
                            <FormControlPeso alGuardar={alAgregarControl} guardando={guardando} />
                        </div>

                        {/* Próxima cita */}
                        <div className="panel-tarjeta proxima-cita">
                            <h2 className="panel-tarjeta-titulo">
                                <i className="bi bi-alarm me-2"></i>Mi próxima cita
                            </h2>
                            {proximaReserva ? (
                                <>
                                    <p className="fw-semibold mb-1">{proximaReserva.nombre_servicio}</p>
                                    <p className="mb-1"><i className="bi bi-calendar-event me-1"></i>
                                        {new Date(proximaReserva.fecha_reserva).toLocaleString("es-CL", { dateStyle: "full", timeStyle: "short" })}
                                    </p>
                                    <p className="mb-0"><i className="bi bi-person-badge me-1"></i>{proximaReserva.nombre_profesional}</p>
                                </>
                            ) : (
                                <>
                                    <p className="text-muted">No tienes citas agendadas.</p>
                                    <a href="/#servicios" className="boton">Reservar hora</a>
                                </>
                            )}
                        </div>

                        {/* Datos del tratamiento */}
                        <div className="panel-tarjeta">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h2 className="panel-tarjeta-titulo mb-0">
                                    <i className="bi bi-clipboard2-pulse me-2"></i>Mi tratamiento
                                </h2>
                                {!editando && (
                                    <button type="button" className="btn btn-sm btn-outline-success rounded-pill"
                                        onClick={() => setEditando(true)}>
                                        <i className="bi bi-pencil me-1"></i>Editar
                                    </button>
                                )}
                            </div>
                            {editando ? (
                                <FormTratamiento tratamiento={tratamiento} guardando={guardando}
                                    alGuardar={guardarTratamiento} alCancelar={() => setEditando(false)} />
                            ) : (
                                <ul className="list-unstyled mb-0 datos-tratamiento">
                                    <li><span>Estatura</span><strong>{tratamiento.estatura_cm ? `${tratamiento.estatura_cm} cm` : "—"}</strong></li>
                                    <li><span>Peso inicial</span><strong>{tratamiento.peso_inicial ? `${tratamiento.peso_inicial} kg` : "—"}</strong></li>
                                    <li><span>Peso meta</span><strong>{tratamiento.peso_meta ? `${tratamiento.peso_meta} kg` : "—"}</strong></li>
                                    <li><span>Inicio</span><strong>{formatearFecha(tratamiento.fecha_inicio)}</strong></li>
                                </ul>
                            )}
                        </div>

                        {/* Mis datos personales */}
                        <div className="panel-tarjeta">
                            <h2 className="panel-tarjeta-titulo">
                                <i className="bi bi-person-vcard me-2"></i>Mis datos
                            </h2>
                            <ul className="list-unstyled mb-0 datos-tratamiento">
                                <li><span>RUT</span><strong>{usuario.rut}</strong></li>
                                <li><span>Correo</span><strong className="text-break">{usuario.correo}</strong></li>
                                <li><span>Celular</span><strong>{usuario.celular}</strong></li>
                                <li><span>Reservas</span><strong>{reservas.length}</strong></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
