import { useState } from "react";
import { Layout } from "../templates/Layout";
import { AdminCategoriasContainer } from "../../containers/AdminCategoriasContainer";
import { AdminServiciosContainer } from "../../containers/AdminServiciosContainer";
import { AdminEstadisticasContainer } from "../../containers/AdminEstadisticasContainer";
import { obtenerUsuario } from "../../utils/usuario";

// Pestañas del panel
const pestanas = [
    { id: "resumen", texto: "Resumen", icono: "bi-speedometer2" },
    { id: "categorias", texto: "Categorías", icono: "bi-tags" },
    { id: "servicios", texto: "Servicios", icono: "bi-clipboard2-pulse" },
];

export function AdminPage() {
    // Cuando cambian las categorías, aumenta este número y el selector de servicios se actualiza
    const [versionCategorias, setVersionCategorias] = useState(0);
    // Pestaña que se está mostrando
    const [pestanaActiva, setPestanaActiva] = useState("resumen");

    // RutaProtegida (en main.jsx) ya se asegura de que solo entre un ADMIN
    const usuario = obtenerUsuario();

    // Saludo según la hora del día
    const hora = new Date().getHours();
    const saludo = hora < 12 ? "Buenos días" : hora < 20 ? "Buenas tardes" : "Buenas noches";

    return (
        <Layout>
            {/* Encabezado del panel */}
            <section className="admin-encabezado">
                <div className="container py-4">
                    <p className="mb-1 opacity-75">
                        <i className="bi bi-shield-lock me-1"></i>Panel de administración
                    </p>
                    <h1 className="h2 fw-bold mb-1">{saludo}, {usuario?.nombres} 👋</h1>
                    <p className="mb-0 opacity-75">
                        {new Date().toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                    </p>
                </div>
            </section>

            <section id="administracion" className="container py-4">
                {/* Pestañas de Bootstrap (nav-pills) */}
                <ul className="nav nav-pills admin-pestanas mb-4" role="tablist">
                    {pestanas.map((p) => (
                        <li key={p.id} className="nav-item" role="presentation">
                            <button
                                type="button"
                                role="tab"
                                aria-selected={pestanaActiva === p.id}
                                className={`nav-link ${pestanaActiva === p.id ? "active" : ""}`}
                                onClick={() => setPestanaActiva(p.id)}
                            >
                                <i className={`bi ${p.icono} me-1`}></i>{p.texto}
                            </button>
                        </li>
                    ))}
                </ul>

                {pestanaActiva === "resumen" && <AdminEstadisticasContainer />}

                {pestanaActiva === "categorias" && (
                    <AdminCategoriasContainer
                        alCambiar={() => setVersionCategorias((v) => v + 1)}
                    />
                )}

                {pestanaActiva === "servicios" && (
                    <AdminServiciosContainer versionCategorias={versionCategorias} />
                )}
            </section>
        </Layout>
    )
}
