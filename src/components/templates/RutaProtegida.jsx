import { Navigate } from "react-router";
import { obtenerUsuario, obtenerToken } from "../../utils/usuario";

// Solo muestra la página si hay sesión (y el rol, si se pide)
export function RutaProtegida({ children, rol }) {
    const usuario = obtenerUsuario();
    const token = obtenerToken();

    if (!usuario || !token) {
        return <Navigate to="/iniciar-sesion" replace />;
    }
    if (rol && usuario.rol !== rol) {
        return <Navigate to="/" replace />;
    }
    return children;
}