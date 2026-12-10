import { useEffect, useState } from "react";
import { obtenerPerfil, guardarTratamiento, agregarControl, eliminarControl } from "../api/perfil";
import { PerfilPaciente } from "../components/organisms/PerfilPaciente";

// Pide el perfil al backend y maneja las acciones (guardar, agregar y borrar)
export function PerfilContainer() {
    const [perfil, setPerfil] = useState(null);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [guardando, setGuardando] = useState(false);

    useEffect(() => {
        obtenerPerfil()
            .then(setPerfil)
            .catch((err) => setError(`No se pudo cargar tu perfil. ${err.message}`));
    }, []);

    // Ejecuta una acción, muestra un mensaje y actualiza el perfil con la respuesta del backend.
    // Devuelve true si salió bien (los formularios lo usan para limpiarse o cerrarse).
    const ejecutar = async (accion, textoExito) => {
        setGuardando(true);
        setError("");
        setMensaje("");
        try {
            const nuevoPerfil = await accion();
            setPerfil(nuevoPerfil);
            setMensaje(textoExito);
            return true;
        } catch (err) {
            setError(err.message);
            return false;
        } finally {
            setGuardando(false);
        }
    };

    const alEliminarControl = (control) => {
        if (!window.confirm(`¿Eliminar el peso del ${control.fecha}?`)) return;
        ejecutar(() => eliminarControl(control.id), "Control eliminado.");
    };

    if (!perfil) {
        return error
            ? <p className="error container py-5" role="alert">{error}</p>
            : (
                <div className="text-center py-5">
                    <div className="spinner-border text-success" role="status"></div>
                    <p className="mt-2">Cargando tu perfil...</p>
                </div>
            );
    }

    return (
        <>
            {/* Avisos flotantes (toasts de Bootstrap) */}
            <div className="toast-container position-fixed bottom-0 end-0 p-3">
                {(mensaje || error) && (
                    <div className={`toast show align-items-center text-white border-0 ${error ? "bg-danger" : "bg-success"}`}
                        role="status">
                        <div className="d-flex">
                            <div className="toast-body">{error || mensaje}</div>
                            <button type="button" className="btn-close btn-close-white me-2 m-auto" aria-label="Cerrar"
                                onClick={() => { setMensaje(""); setError(""); }}></button>
                        </div>
                    </div>
                )}
            </div>

            <PerfilPaciente
                perfil={perfil}
                guardando={guardando}
                alGuardarTratamiento={(datos) => ejecutar(() => guardarTratamiento(datos), "¡Datos del tratamiento guardados!")}
                alAgregarControl={(datos) => ejecutar(() => agregarControl(datos), "¡Peso registrado! 💪")}
                alEliminarControl={alEliminarControl}
            />
        </>
    );
}
