import { NavLink } from "react-router";
import { useNavigate } from "react-router";
import { obtenerUsuario, eliminarUsuario } from "../../utils/usuario";

export function Header() {
    const navigate = useNavigate(); // Hook de React Router para navegar entre rutas
    // Obtenemos el usuario logeado desde localStorage, si es que hay
    const usuario = obtenerUsuario();

    const cerrarSesion = () => {
        eliminarUsuario();
        navigate("/"); // Redirigimos a la página de inicio
    }
    return (
        <header>
            <div className="contenedor encabezado">
                <img src="/img/logo.png" width="150" alt="Logo NutriVida" />
                <nav aria-label="Navegación principal">
                    <ul>
                        {/* Usamos NavLink para navegar por ReactRouter */}
                        <li><NavLink to="/">Inicio</NavLink></li>
                        <li><NavLink to="/iniciar-sesion">Login</NavLink></li>
                        <li><NavLink to="/registro">Registro</NavLink></li>
                        <li><NavLink to="/contacto">Contacto</NavLink></li>
                        {
                            (usuario && usuario.rol == "ADMIN") && <li><NavLink to="/administracion">Administración</NavLink></li>
                        }

                    </ul>
                </nav>
                {
                    /* Si hay usuario en localStorage, lo mostramos aquí */
                    usuario && <p id="usuario-actual">¡Bienvenido/a {usuario.nombres}!<button class="btn-logout" aria-label="Cerrar sesión" onClick={cerrarSesion}>
                        <svg xmlns="http://www.w3.org/2000/svg"
                            width="20" height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                    </button></p>
                }

                <button id="btn-carrito" className="btn-carrito">
                    Reserva de hora (<span id="contador-carrito">0</span>)
                </button>
            </div>
        </header>
    )
}
