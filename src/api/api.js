import { obtenerToken, eliminarUsuario } from "../utils/usuario.js";

const API = import.meta.env.VITE_API_URL;

export async function pedir(ruta, opciones = {}) {
    const headers = {
        "Content-Type": "application/json",
        ...opciones.headers,
    };

    // Si hay sesión iniciada, agregamos el token JWT
    const token = obtenerToken();
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    let res;
    try {
        res = await fetch(`${API}${ruta}`, { ...opciones, headers });
    } catch {
        throw new Error("No se pudo conectar con la API. ¿Está corriendo el backend?");
    }
        // Si había token y el backend responde 401, venció: cerramos sesión
        if (res.status === 401 && ruta !== "/auth/login") {
        eliminarUsuario();
        window.location.href = "/iniciar-sesion";
        throw new Error("Su sesión expiró. Inicie sesión nuevamente.");
    }
    if (!res.ok) {
        const cuerpo = await res.json().catch(() => ({}));
        throw new Error(cuerpo.mensaje || `HTTP ${res.status}`);
    }
    if (res.status === 204) return null;
    return res.json();
}