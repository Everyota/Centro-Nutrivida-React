import { useEffect, useState } from "react";
import { obtenerResumen } from "../api/estadisticas";
import { AdminEstadisticas } from "../components/organisms/AdminEstadisticas";

// Pide las estadísticas al backend y se las pasa al organismo que las dibuja
export function AdminEstadisticasContainer() {
    const [resumen, setResumen] = useState(null);
    const [error, setError] = useState("");
    const [recargar, setRecargar] = useState(0);

    useEffect(() => {
        async function cargar() {
            try {
                setError("");
                setResumen(await obtenerResumen());
            } catch (err) {
                setError(`No se pudieron cargar las estadísticas. ${err.message}`);
            }
        }
        cargar();
    }, [recargar]);

    if (error) return <p className="error" role="alert">{error}</p>;

    if (!resumen) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-success" role="status"></div>
                <p className="mt-2">Cargando estadísticas...</p>
            </div>
        );
    }

    return (
        <>
            <div className="text-end mb-3">
                <button type="button" className="btn btn-outline-success btn-sm rounded-pill"
                    onClick={() => setRecargar((n) => n + 1)}>
                    <i className="bi bi-arrow-clockwise me-1"></i>Actualizar
                </button>
            </div>
            <AdminEstadisticas resumen={resumen} />
        </>
    );
}
