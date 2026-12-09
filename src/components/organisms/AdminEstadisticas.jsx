import "../../styles/AdminEstadisticas.css";
import { TarjetaEstadistica } from "../molecules/TarjetaEstadistica";
import { BarrasHorizontales } from "../molecules/BarrasHorizontales";
import { GraficoVisitas } from "../molecules/GraficoVisitas";

// Muestra todas las estadísticas que vienen del backend (GET /estadisticas/resumen)
export function AdminEstadisticas({ resumen }) {
    const { visitas, pacientes, reservas } = resumen;

    // Cambiamos el nombre "pagina" por "nombre" para reutilizar BarrasHorizontales
    const paginas = visitas.paginas.map((p) => ({ nombre: p.pagina, cantidad: p.cantidad }));

    return (
        <div>
            {/* Fila 1: números importantes */}
            <div className="row g-3 mb-4">
                <div className="col-sm-6 col-xl-3">
                    <TarjetaEstadistica icono="bi-eye" titulo="Visitas totales"
                        valor={visitas.total.toLocaleString("es-CL")} detalle={`${visitas.hoy} hoy`} color="verde" />
                </div>
                <div className="col-sm-6 col-xl-3">
                    <TarjetaEstadistica icono="bi-people" titulo="Pacientes registrados"
                        valor={pacientes.total} detalle={`${pacientes.nuevos30Dias} nuevos este mes`} color="celeste" />
                </div>
                <div className="col-sm-6 col-xl-3">
                    <TarjetaEstadistica icono="bi-calendar-check" titulo="Reservas"
                        valor={reservas.total} detalle={`${reservas.proximas} próximas`} color="durazno" />
                </div>
                <div className="col-sm-6 col-xl-3">
                    <TarjetaEstadistica icono="bi-cash-coin" titulo="Ingresos estimados"
                        valor={`$${reservas.ingresosEstimados.toLocaleString("es-CL")}`} detalle="según reservas" color="lila" />
                </div>
            </div>

            {/* Fila 2: gráfico de visitas y páginas más vistas */}
            <div className="row g-3 mb-4">
                <div className="col-lg-8">
                    <GraficoVisitas dias={visitas.porDia} />
                </div>
                <div className="col-lg-4">
                    <BarrasHorizontales titulo="Páginas más visitadas" icono="bi-window" datos={paginas} />
                </div>
            </div>

            {/* Fila 3: reservas por servicio, profesional y previsión */}
            <div className="row g-3 mb-4">
                <div className="col-lg-4">
                    <BarrasHorizontales titulo="Servicios más reservados" icono="bi-star" datos={reservas.porServicio} />
                </div>
                <div className="col-lg-4">
                    <BarrasHorizontales titulo="Reservas por profesional" icono="bi-person-badge" datos={reservas.porProfesional} />
                </div>
                <div className="col-lg-4">
                    <BarrasHorizontales titulo="Reservas por previsión" icono="bi-shield-plus" datos={reservas.porPrevision} />
                </div>
            </div>

            {/* Fila 4: tabla con las próximas reservas */}
            <div className="panel-tarjeta">
                <h3 className="panel-tarjeta-titulo">
                    <i className="bi bi-clock-history me-2"></i>Próximas reservas
                </h3>
                {reservas.listaProximas.length === 0
                    ? <p className="text-muted mb-0">No hay reservas próximas.</p>
                    : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead>
                                    <tr>
                                        <th>Paciente</th>
                                        <th>Servicio</th>
                                        <th>Profesional</th>
                                        <th>Fecha</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {reservas.listaProximas.map((r) => (
                                        <tr key={r.id}>
                                            <td>{r.nombres} {r.apellidos}</td>
                                            <td>{r.nombre_servicio}</td>
                                            <td>{r.nombre_profesional}</td>
                                            <td>
                                                <span className="badge rounded-pill text-bg-light">
                                                    {new Date(r.fecha_reserva).toLocaleString("es-CL", { dateStyle: "medium", timeStyle: "short" })}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
            </div>
        </div>
    );
}
