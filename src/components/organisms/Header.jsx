import { NavLink, Link, useNavigate } from "react-router";
import { obtenerUsuario, eliminarUsuario } from "../../utils/usuario";

export function Header() {
    const navigate = useNavigate(); // Hook de React Router para navegar entre rutas
    // Obtenemos el usuario logeado desde localStorage, si es que hay
    const usuario = obtenerUsuario();

    const cerrarSesion = () => {
        eliminarUsuario(); // Borra el usuario y el token
        navigate("/"); // Redirigimos a la página de inicio
    }

    return (
        <header className="sticky-top">
            {/* navbar-expand-lg: en pantallas grandes se ve el menú completo, en celular se colapsa */}
            <nav className="navbar navbar-expand-lg navbar-nutrivida py-2" aria-label="Navegación principal">
                <div className="container">
                    {/* Logo que lleva al inicio */}
                    <Link className="navbar-brand" to="/">
                        <img src="/img/logo.png" width="140" alt="Logo NutriVida" />
                    </Link>

                    {/* Botón de "hamburguesa" que aparece en celular */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#menuPrincipal"
                        aria-controls="menuPrincipal"
                        aria-expanded="false"
                        aria-label="Abrir menú"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="menuPrincipal">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-2">
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/" end>
                                    <i className="bi bi-house-heart me-1"></i>Inicio
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/contacto">
                                    <i className="bi bi-envelope-heart me-1"></i>Contacto
                                </NavLink>
                            </li>
                            {
                                /* Solo el administrador ve este link */
                                (usuario && usuario.rol == "ADMIN") &&
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/administracion">
                                        <i className="bi bi-speedometer2 me-1"></i>Administración
                                    </NavLink>
                                </li>
                            }
                            {
                                /* Solo el paciente ve su perfil */
                                (usuario && usuario.rol == "PACIENTE") &&
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/mi-perfil">
                                        <i className="bi bi-person-heart me-1"></i>Mi perfil
                                    </NavLink>
                                </li>
                            }
                            {
                                /* Si NO hay sesión, mostramos Login y Registro */
                                !usuario && <>
                                    <li className="nav-item">
                                        <NavLink className="nav-link" to="/iniciar-sesion">
                                            <i className="bi bi-box-arrow-in-right me-1"></i>Login
                                        </NavLink>
                                    </li>
                                    <li className="nav-item">
                                        <NavLink className="nav-link" to="/registro">
                                            <i className="bi bi-person-plus me-1"></i>Registro
                                        </NavLink>
                                    </li>
                                </>
                            }
                        </ul>

                        <div className="d-flex align-items-center gap-2">
                            {
                                /* Si hay sesión, saludamos y mostramos el botón de cerrar sesión */
                                usuario && <>
                                    <span className="saludo-usuario">
                                        <i className="bi bi-person-circle me-1"></i>
                                        ¡Hola, {usuario.nombres}!
                                    </span>
                                    <button
                                        type="button"
                                        className="btn btn-light btn-sm rounded-pill text-danger"
                                        aria-label="Cerrar sesión"
                                        onClick={cerrarSesion}
                                    >
                                        <i className="bi bi-box-arrow-right"></i>
                                    </button>
                                </>
                            }
                            <Link to="/#servicios" className="btn btn-light rounded-pill fw-semibold px-3">
                                <i className="bi bi-calendar-heart me-1"></i>Reservar hora
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}
