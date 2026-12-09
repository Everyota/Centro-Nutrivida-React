import { pedir } from "./api.js";

// Guardamos la última visita para no contarla dos veces seguidas
// (en modo desarrollo React ejecuta los efectos dos veces)
let ultimaVisita = { pagina: "", tiempo: 0 };

// Registra una visita a una página. Si falla, no hacemos nada:
// contar visitas nunca debe romper la página.
export async function registrarVisita(pagina) {
    const ahora = Date.now();
    if (ultimaVisita.pagina === pagina && ahora - ultimaVisita.tiempo < 2000) return;
    ultimaVisita = { pagina, tiempo: ahora };

    try {
        await pedir("/estadisticas/visitas", {
            method: "POST",
            body: JSON.stringify({ pagina }),
        });
    } catch {
        // Ignoramos el error a propósito
    }
}

// Pide todas las estadísticas del panel (solo funciona con token de ADMIN)
export function obtenerResumen() {
    return pedir("/estadisticas/resumen");
}
