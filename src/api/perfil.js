import { pedir } from "./api.js";

// Todas estas peticiones llevan el token automáticamente (lo agrega pedir)

export function obtenerPerfil() {
    return pedir("/perfil");
}

export function guardarTratamiento(datos) {
    return pedir("/perfil/tratamiento", {
        method: "PUT",
        body: JSON.stringify(datos),
    });
}

export function agregarControl(datos) {
    return pedir("/perfil/controles", {
        method: "POST",
        body: JSON.stringify(datos),
    });
}

export function eliminarControl(id) {
    return pedir(`/perfil/controles/${id}`, { method: "DELETE" });
}
